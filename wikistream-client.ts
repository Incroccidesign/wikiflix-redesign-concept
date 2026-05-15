import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type {
  WikiStreamApiResponse,
  WikiStreamCandidateItem,
  WikiStreamEntry,
  WikiStreamMainPageData,
  WikiStreamSectionEntry,
  WikiStreamSectionSummary
} from "@/lib/wikistream-types";

const DEFAULT_WIKISTREAM_BASE_URL = "https://wikiflix.toolforge.org";
const HOMEPAGE_REVALIDATE_SECONDS = 3600;
const FILM_DETAIL_REVALIDATE_SECONDS = 3600;
const WIKISTREAM_FETCH_TIMEOUT_MS = (() => {
  const parsed = Number.parseInt(process.env.WIKISTREAM_FETCH_TIMEOUT_MS ?? "4500", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 4500;
})();
const WIKISTREAM_CACHE_DIR = path.join(process.cwd(), ".cache", "wikistream");
const WIKISTREAM_MAIN_PAGE_CACHE_PATH = path.join(WIKISTREAM_CACHE_DIR, "config.json");
const WIKISTREAM_ALL_DATA_CACHE_PATH = path.join(WIKISTREAM_CACHE_DIR, "all.json");

type MemoryCacheEntry<T> = {
  value?: T;
  expiresAt: number;
  promise?: Promise<T>;
};

const wikiStreamAllDataMemoryCache: MemoryCacheEntry<WikiStreamMainPageData> = {
  expiresAt: 0
};

const wikiStreamMainPageMemoryCache: MemoryCacheEntry<WikiStreamMainPageData> = {
  expiresAt: 0
};

function withTimeout(timeoutMs: number) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  return {
    signal: controller.signal,
    clear: () => clearTimeout(timeout)
  };
}

function isAbortLikeError(error: unknown) {
  return error instanceof Error && error.name === "AbortError";
}

async function ensureWikiStreamCacheDir() {
  await mkdir(WIKISTREAM_CACHE_DIR, { recursive: true });
}

async function readCachedJson<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function writeCachedJson(filePath: string, value: unknown) {
  try {
    await ensureWikiStreamCacheDir();
    await writeFile(filePath, JSON.stringify(value), "utf8");
  } catch (error) {
    console.error(`Failed to persist WikiStream cache at ${filePath}.`, error);
  }
}

type WikiStreamFetchOptions = {
  revalidate?: number;
};

function getWikiStreamBaseUrl() {
  return (process.env.WIKISTREAM_BASE_URL ?? DEFAULT_WIKISTREAM_BASE_URL).replace(/\/+$/, "");
}

function buildApiUrl(action: string, params: Record<string, string | number | undefined> = {}) {
  const url = new URL(`${getWikiStreamBaseUrl()}/api.php`);
  url.searchParams.set("action", action);

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) {
      continue;
    }

    url.searchParams.set(key, String(value));
  }

  return url.toString();
}

async function fetchWikiStreamApi<Data>(
  action: string,
  params?: Record<string, string | number | undefined>,
  options?: WikiStreamFetchOptions
) {
  const timeout = withTimeout(WIKISTREAM_FETCH_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(buildApiUrl(action, params), {
      ...(typeof options?.revalidate === "number" ? { next: { revalidate: options.revalidate } } : { cache: "no-store" }),
      signal: timeout.signal,
      headers: {
        Accept: "application/json"
      }
    });
  } finally {
    timeout.clear();
  }

  if (!response.ok) {
    throw new Error(`WikiStream API ${action} failed with ${response.status}`);
  }

  const json = (await response.json()) as WikiStreamApiResponse<Data>;
  if (json.status !== "OK") {
    throw new Error(`WikiStream API ${action} returned status ${json.status}`);
  }

  return json;
}

export async function getWikiStreamMainPageData() {
  const now = Date.now();
  if (wikiStreamMainPageMemoryCache.value && wikiStreamMainPageMemoryCache.expiresAt > now) {
    return wikiStreamMainPageMemoryCache.value;
  }

  if (!wikiStreamMainPageMemoryCache.value) {
    const persisted = await readCachedJson<WikiStreamMainPageData>(WIKISTREAM_MAIN_PAGE_CACHE_PATH);
    if (persisted) {
      wikiStreamMainPageMemoryCache.value = persisted;
      wikiStreamMainPageMemoryCache.expiresAt = Date.now() + HOMEPAGE_REVALIDATE_SECONDS * 1000;
    }
  }

  if (wikiStreamMainPageMemoryCache.value && !wikiStreamMainPageMemoryCache.promise) {
    wikiStreamMainPageMemoryCache.promise = (async () => {
      const timeout = withTimeout(WIKISTREAM_FETCH_TIMEOUT_MS);
      try {
        const response = await fetch(`${getWikiStreamBaseUrl()}/config.js`, {
          next: { revalidate: HOMEPAGE_REVALIDATE_SECONDS },
          signal: timeout.signal,
          headers: {
            Accept: "text/javascript"
          }
        });

        if (!response.ok) {
          throw new Error(`WikiStream config.js failed with ${response.status}`);
        }

        const raw = await response.text();
        const cleaned = raw.trim().replace(/^var\s+config\s*=\s*/, "").replace(/;\s*$/, "");
        const value = JSON.parse(cleaned) as WikiStreamMainPageData;
        wikiStreamMainPageMemoryCache.value = value;
        wikiStreamMainPageMemoryCache.expiresAt = Date.now() + HOMEPAGE_REVALIDATE_SECONDS * 1000;
        await writeCachedJson(WIKISTREAM_MAIN_PAGE_CACHE_PATH, value);
        return value;
      } finally {
        timeout.clear();
      }
    })()
      .catch((error) => {
        if (!isAbortLikeError(error)) {
          console.error("WikiStream config.js background refresh failed, continuing with stale data.", error);
        }
        return wikiStreamMainPageMemoryCache.value as WikiStreamMainPageData;
      })
      .finally(() => {
        wikiStreamMainPageMemoryCache.promise = undefined;
      });

    return wikiStreamMainPageMemoryCache.value;
  }

  if (wikiStreamMainPageMemoryCache.promise) {
    return wikiStreamMainPageMemoryCache.promise;
  }

  const timeout = withTimeout(WIKISTREAM_FETCH_TIMEOUT_MS);
  wikiStreamMainPageMemoryCache.promise = (async () => {
    try {
      const response = await fetch(`${getWikiStreamBaseUrl()}/config.js`, {
        next: { revalidate: HOMEPAGE_REVALIDATE_SECONDS },
        signal: timeout.signal,
        headers: {
          Accept: "text/javascript"
        }
      });

      if (!response.ok) {
        throw new Error(`WikiStream config.js failed with ${response.status}`);
      }

      const raw = await response.text();
      const cleaned = raw.trim().replace(/^var\s+config\s*=\s*/, "").replace(/;\s*$/, "");
      const value = JSON.parse(cleaned) as WikiStreamMainPageData;
      wikiStreamMainPageMemoryCache.value = value;
      wikiStreamMainPageMemoryCache.expiresAt = Date.now() + HOMEPAGE_REVALIDATE_SECONDS * 1000;
      await writeCachedJson(WIKISTREAM_MAIN_PAGE_CACHE_PATH, value);
      return value;
    } finally {
      timeout.clear();
    }
  })();

  try {
    return await wikiStreamMainPageMemoryCache.promise;
  } finally {
    wikiStreamMainPageMemoryCache.promise = undefined;
  }
}

export async function getWikiStreamAllData() {
  const now = Date.now();
  if (wikiStreamAllDataMemoryCache.value && wikiStreamAllDataMemoryCache.expiresAt > now) {
    return wikiStreamAllDataMemoryCache.value;
  }

  if (!wikiStreamAllDataMemoryCache.value) {
    const persisted = await readCachedJson<WikiStreamMainPageData>(WIKISTREAM_ALL_DATA_CACHE_PATH);
    if (persisted) {
      wikiStreamAllDataMemoryCache.value = persisted;
      wikiStreamAllDataMemoryCache.expiresAt = Date.now() + HOMEPAGE_REVALIDATE_SECONDS * 1000;
    }
  }

  if (wikiStreamAllDataMemoryCache.value && !wikiStreamAllDataMemoryCache.promise) {
    wikiStreamAllDataMemoryCache.promise = (async () => {
      const timeout = withTimeout(WIKISTREAM_FETCH_TIMEOUT_MS);
      try {
        const response = await fetch(`${getWikiStreamBaseUrl()}/all.json`, {
          cache: "no-store",
          signal: timeout.signal,
          headers: {
            Accept: "application/json"
          }
        });

        if (!response.ok) {
          throw new Error(`WikiStream all.json failed with ${response.status}`);
        }

        const value = (await response.json()) as WikiStreamMainPageData;
        wikiStreamAllDataMemoryCache.value = value;
        wikiStreamAllDataMemoryCache.expiresAt = Date.now() + HOMEPAGE_REVALIDATE_SECONDS * 1000;
        await writeCachedJson(WIKISTREAM_ALL_DATA_CACHE_PATH, value);
        return value;
      } finally {
        timeout.clear();
      }
    })()
      .catch((error) => {
        console.error("WikiStream all.json background refresh failed, continuing with stale data.", error);
        return wikiStreamAllDataMemoryCache.value as WikiStreamMainPageData;
      })
      .finally(() => {
        wikiStreamAllDataMemoryCache.promise = undefined;
      });

    return wikiStreamAllDataMemoryCache.value;
  }

  if (wikiStreamAllDataMemoryCache.promise) {
    return wikiStreamAllDataMemoryCache.promise;
  }

  wikiStreamAllDataMemoryCache.promise = (async () => {
    const timeout = withTimeout(WIKISTREAM_FETCH_TIMEOUT_MS);
    try {
      const response = await fetch(`${getWikiStreamBaseUrl()}/all.json`, {
        cache: "no-store",
        signal: timeout.signal,
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`WikiStream all.json failed with ${response.status}`);
      }

      const value = (await response.json()) as WikiStreamMainPageData;
      wikiStreamAllDataMemoryCache.value = value;
      wikiStreamAllDataMemoryCache.expiresAt = Date.now() + HOMEPAGE_REVALIDATE_SECONDS * 1000;
      await writeCachedJson(WIKISTREAM_ALL_DATA_CACHE_PATH, value);
      return value;
    } finally {
      timeout.clear();
    }
  })();

  try {
    return await wikiStreamAllDataMemoryCache.promise;
  } finally {
    wikiStreamAllDataMemoryCache.promise = undefined;
  }
}

function extractCatalogueYears(mainPageData: WikiStreamMainPageData) {
  const years = new Set<number>();

  for (const bucket of Object.values(mainPageData.years ?? {})) {
    for (const entry of bucket ?? []) {
      if (typeof entry.year === "number" && Number.isFinite(entry.year)) {
        years.add(entry.year);
      }
    }
  }

  return Array.from(years).sort((a, b) => a - b);
}

export async function getWikiStreamEntry(q: number) {
  const response = await fetchWikiStreamApi<WikiStreamEntry | null>("get_entry", { q }, { revalidate: FILM_DETAIL_REVALIDATE_SECONDS });
  return response.data;
}

export async function getWikiStreamSections() {
  const response = await fetchWikiStreamApi<WikiStreamSectionSummary[]>(
    "get_all_sections",
    undefined,
    { revalidate: HOMEPAGE_REVALIDATE_SECONDS }
  );
  return response.data;
}

export async function getWikiStreamSection(sectionQ: number, prop?: number, options?: WikiStreamFetchOptions) {
  const response = await fetchWikiStreamApi<WikiStreamSectionEntry>("get_section", {
    q: sectionQ,
    prop
  }, options);
  return response.data;
}

export async function getWikiStreamMetadataSections(properties: number[]) {
  const summaries = await fetchWikiStreamApi<WikiStreamSectionSummary[]>(
    "get_all_sections",
    undefined,
    { revalidate: HOMEPAGE_REVALIDATE_SECONDS }
  );

  const matchingSections = summaries.data.filter((summary) => properties.includes(Number(summary.property)));
  const sectionResponses = await Promise.allSettled(
    matchingSections.map((summary) =>
      getWikiStreamSection(summary.section_q, summary.property, {
        revalidate: HOMEPAGE_REVALIDATE_SECONDS
      })
    )
  );

  return sectionResponses
    .filter((result): result is PromiseFulfilledResult<WikiStreamSectionEntry> => result.status === "fulfilled")
    .map((result) => result.value)
    .filter((section) => section.entries.length > 0);
}

export async function getWikiStreamFilterMetadataSections() {
  const summaries = await fetchWikiStreamApi<WikiStreamSectionSummary[]>(
    "get_all_sections",
    undefined,
    { revalidate: HOMEPAGE_REVALIDATE_SECONDS }
  );

  const relevantInstanceLabelPattern =
    /(documentary|short film|feature film|serial|animated|animation|experimental|avant-garde|surreal|city symphony)/i;

  const matchingSections = summaries.data.filter((summary) => {
    const property = Number(summary.property);

    if ([136, 495, 364].includes(property)) {
      return true;
    }

    return property === 31 && relevantInstanceLabelPattern.test(summary.label ?? "");
  });

  const sectionResponses = await Promise.allSettled(
    matchingSections.map((summary) =>
      getWikiStreamSection(summary.section_q, summary.property, {
        revalidate: HOMEPAGE_REVALIDATE_SECONDS
      })
    )
  );

  return sectionResponses
    .filter((result): result is PromiseFulfilledResult<WikiStreamSectionEntry> => result.status === "fulfilled")
    .map((result) => result.value)
    .filter((section) => section.entries.length > 0);
}

export async function getWikiStreamItemsByYear(year: number, options?: WikiStreamFetchOptions) {
  const response = await fetchWikiStreamApi<WikiStreamEntry[]>("get_items_by_year", { year }, options);
  return response.data;
}

export async function getWikiStreamCatalogueEntriesByYearIndex() {
  const mainPageData = await getWikiStreamMainPageData();
  const years = extractCatalogueYears(mainPageData);

  const responses = await Promise.allSettled(
    years.map((year) =>
      getWikiStreamItemsByYear(year, {
        revalidate: HOMEPAGE_REVALIDATE_SECONDS
      })
    )
  );

  const entriesByQid = new Map<number, WikiStreamEntry>();

  for (const response of responses) {
    if (response.status !== "fulfilled") {
      continue;
    }

    for (const entry of response.value) {
      if (!entriesByQid.has(entry.q)) {
        entriesByQid.set(entry.q, entry);
      }
    }
  }

  return Array.from(entriesByQid.values());
}

export async function getWikiStreamCandidateItems(limit = 50, offset = 0) {
  const response = await fetchWikiStreamApi<WikiStreamCandidateItem[]>("get_candidate_items", { limit, offset });
  return {
    items: response.data,
    total: response.total_candidates ?? response.data.length
  };
}

export async function searchWikiStream(query: string) {
  return fetchWikiStreamApi<{
    entries: WikiStreamEntry[];
    sections: WikiStreamSectionEntry[];
    people: unknown[];
  }>("search", { query });
}
