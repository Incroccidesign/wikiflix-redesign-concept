import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { applyPosterOverrides } from "@/lib/apply-poster-overrides";
import { fetchWikipediaSummary, fetchWikipediaSummaryFromUrl } from "@/lib/enrichment/wikipedia";
import { mapFilmRowToFilmRecord } from "@/lib/film-mappers";
import { readGeneratedCatalogueLite } from "@/lib/generated-runtime";
import { buildDemoFilms } from "@/lib/seed-data";
import type { FilmRecord } from "@/lib/types";
import {
  getWikiStreamAllData,
  getWikiStreamCatalogueEntriesByYearIndex,
  getWikiStreamEntry,
  getWikiStreamFilterMetadataSections
} from "@/lib/wikistream-client";
import {
  mapWikiStreamEntriesToFilms,
  mapWikiStreamEntryToFilmRecord,
  mergeFilmRecordWithWikiStreamEntry,
  mergeFilmsWithMetadataSections,
  mergeFilmsWithWikiStreamAllData
} from "@/lib/wikistream-mappers";

function isAbortLikeError(error: unknown) {
  return error instanceof Error && error.name === "AbortError";
}

function getLocalEnrichmentFilms() {
  return applyPosterOverrides(buildDemoFilms());
}

function getLocalEnrichmentIndex() {
  const films = getLocalEnrichmentFilms();
  return {
    bySlug: new Map(films.map((film) => [film.slug, film])),
    byQid: new Map(
      films
        .filter((film) => film.wikidata.id)
        .map((film) => [film.wikidata.id as string, film])
    )
  };
}

const CATALOGUE_REVALIDATE_SECONDS = 60 * 60;
const FILM_DETAIL_REVALIDATE_SECONDS = 60 * 60;
const FILMS_CACHE_DIR = path.join(process.cwd(), ".cache", "wikistream");
const PERSISTED_FILMS_CACHE_PATH = path.join(FILMS_CACHE_DIR, "films-catalogue.json");

type MemoryCacheEntry<T> = {
  value?: T;
  expiresAt: number;
  promise?: Promise<T>;
};

const filmsMemoryCache: MemoryCacheEntry<FilmRecord[]> = {
  value: getLocalEnrichmentFilms(),
  expiresAt: 0
};

const filmDetailMemoryCache = new Map<string, MemoryCacheEntry<FilmRecord | null>>();

function hasFilms(value?: FilmRecord[]) {
  return Array.isArray(value) && value.length > 0;
}

async function ensureFilmsCacheDir() {
  await mkdir(FILMS_CACHE_DIR, { recursive: true });
}

async function readPersistedFilms(): Promise<FilmRecord[] | null> {
  try {
    const raw = await readFile(PERSISTED_FILMS_CACHE_PATH, "utf8");
    const films = JSON.parse(raw) as FilmRecord[];
    return Array.isArray(films) && films.length > 0 ? films : null;
  } catch {
    return null;
  }
}

async function writePersistedFilms(films: FilmRecord[]) {
  if (films.length === 0) {
    return;
  }

  try {
    await ensureFilmsCacheDir();
    await writeFile(PERSISTED_FILMS_CACHE_PATH, JSON.stringify(films), "utf8");
  } catch (error) {
    console.error("Failed to persist films catalogue cache.", error);
  }
}

async function createServerSupabaseClientSafely() {
  const supabaseServer = await import("@/lib/supabase/server");
  return supabaseServer.createServerSupabaseClient();
}

export function applyHomepageThumbnailEnrichment(backendFilms: FilmRecord[]) {
  const localFilms = getLocalEnrichmentFilms();
  const localByQid = new Map(
    localFilms
      .filter((film) => film.wikidata.id)
      .map((film) => [film.wikidata.id as string, film])
  );

  return backendFilms.map((film) => {
    const localMatch = film.wikidata.id ? localByQid.get(film.wikidata.id) : undefined;
    const localCardImageUrl = localMatch?.commons.posterUrl ?? localMatch?.commons.imageUrl ?? null;

    if (!localCardImageUrl) {
      return film;
    }

    return {
      ...film,
      backendHints: {
        ...film.backendHints,
        cardImageUrl: localCardImageUrl
      }
    };
  });
}

async function loadFilms(): Promise<FilmRecord[]> {
  const generatedFilms = await readGeneratedCatalogueLite();
  if (generatedFilms && generatedFilms.length > 0) {
    return generatedFilms;
  }

  try {
    const [allData, metadataSections] = await Promise.all([
      getWikiStreamAllData(),
      getWikiStreamFilterMetadataSections().catch((error) => {
        console.error("WikiStream metadata enrichment failed during all.json load, continuing with base catalogue.", error);
        return [];
      })
    ]);
    const backendFilms = mergeFilmsWithWikiStreamAllData([], allData);
    const enrichedFilms = metadataSections.length > 0 ? mergeFilmsWithMetadataSections(backendFilms, metadataSections) : backendFilms;
    const result = applyHomepageThumbnailEnrichment(enrichedFilms);
    if (result.length === 0) {
      throw new Error("WikiStream all.json produced an empty catalogue.");
    }
    await writePersistedFilms(result);
    return result;
  } catch (error) {
    if (!isAbortLikeError(error)) {
      console.error("WikiStream all.json fetch failed, rebuilding catalogue from year index.", error);
    }
  }

  try {
    const [entries, metadataSections] = await Promise.all([
      getWikiStreamCatalogueEntriesByYearIndex(),
      getWikiStreamFilterMetadataSections()
    ]);

    const backendFilms = mapWikiStreamEntriesToFilms(entries, []);
    const enrichedFilms = mergeFilmsWithMetadataSections(backendFilms, metadataSections);
    const result = applyHomepageThumbnailEnrichment(enrichedFilms);
    if (result.length === 0) {
      throw new Error("WikiStream year-index rebuild produced an empty catalogue.");
    }
    await writePersistedFilms(result);
    return result;
  } catch (error) {
    if (!isAbortLikeError(error)) {
      console.error("WikiStream year-index catalogue rebuild failed, using local fallback catalogue.", error);
    }
  }

  const persistedFilms = await readPersistedFilms();
  if (persistedFilms && persistedFilms.length > 0) {
    return persistedFilms;
  }

  const supabase = await createServerSupabaseClientSafely();

  if (!supabase) {
    return getLocalEnrichmentFilms();
  }

  const { data, error } = await supabase.from("films").select("*").order("title");

  if (error) {
    console.error("Supabase films fetch failed, using demo seed data.", error.message);
    return getLocalEnrichmentFilms();
  }

  if (!data || data.length === 0) {
    console.error("Supabase returned an empty catalogue, using demo seed data.");
    return getLocalEnrichmentFilms();
  }

  return applyPosterOverrides(data.map(mapFilmRowToFilmRecord));
}

export async function getFilms(): Promise<FilmRecord[]> {
  const now = Date.now();
  if (hasFilms(filmsMemoryCache.value) && filmsMemoryCache.expiresAt > now) {
    return filmsMemoryCache.value!;
  }

  if (hasFilms(filmsMemoryCache.value) && !filmsMemoryCache.promise) {
    filmsMemoryCache.promise = loadFilms()
      .then((films) => {
        filmsMemoryCache.value = hasFilms(films) ? films : getLocalEnrichmentFilms();
        filmsMemoryCache.expiresAt = Date.now() + CATALOGUE_REVALIDATE_SECONDS * 1000;
        return filmsMemoryCache.value;
      })
      .catch((error) => {
        console.error("Catalogue background refresh failed, continuing with stale data.", error);
        return filmsMemoryCache.value!;
      })
      .finally(() => {
        filmsMemoryCache.promise = undefined;
      });

    return filmsMemoryCache.value!;
  }

  if (filmsMemoryCache.promise) {
    return filmsMemoryCache.promise;
  }

  filmsMemoryCache.promise = loadFilms().then((films) => {
    filmsMemoryCache.value = hasFilms(films) ? films : getLocalEnrichmentFilms();
    filmsMemoryCache.expiresAt = Date.now() + CATALOGUE_REVALIDATE_SECONDS * 1000;
    return filmsMemoryCache.value;
  });

  try {
    return await filmsMemoryCache.promise;
  } finally {
    filmsMemoryCache.promise = undefined;
  }
}

export async function getFilmBySlug(slug: string): Promise<FilmRecord | null> {
  const films = await getFilms();
  const exactMatch = films.find((film) => film.slug === slug);
  if (exactMatch) {
    return exactMatch;
  }

  const numericQid = extractNumericQidFromSlug(slug);
  if (numericQid) {
    const qidMatch = films.find((film) => extractNumericQid(film.wikidata.id) === numericQid);
    if (qidMatch) {
      return qidMatch;
    }
  }

  const canonicalSlug = slug.replace(/--q\d+$/i, "");
  return films.find((film) => film.slug === canonicalSlug) ?? null;
}

function extractNumericQid(value?: string | null) {
  if (!value) {
    return null;
  }

  const match = value.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : null;
}

function extractNumericQidFromSlug(slug: string) {
  const match = slug.match(/(?:^|--q)(\d+)$/i) ?? slug.match(/q(\d+)/i);
  return match ? Number.parseInt(match[1], 10) : null;
}

async function loadFilmDetailBySlug(slug: string): Promise<FilmRecord | null> {
  const canonicalSlug = slug.replace(/--q\d+$/i, "");
  const numericQid = extractNumericQidFromSlug(slug);
  const { byQid, bySlug } = getLocalEnrichmentIndex();
  const localFilmBySlug = bySlug.get(slug) ?? bySlug.get(canonicalSlug) ?? null;
  const localFilmByQid = numericQid ? byQid.get(`Q${numericQid}`) ?? null : null;
  const baseFilm = localFilmByQid ?? localFilmBySlug;
  let resolvedFilm: FilmRecord | null = baseFilm;

  if (numericQid) {
    try {
      const liveEntry = await getWikiStreamEntry(numericQid);
      if (!liveEntry) {
        resolvedFilm = baseFilm;
      } else if (baseFilm) {
        resolvedFilm = mergeFilmRecordWithWikiStreamEntry(baseFilm, liveEntry);
      } else {
        resolvedFilm = mapWikiStreamEntryToFilmRecord(liveEntry);
      }
    } catch (error) {
      if (!isAbortLikeError(error)) {
        console.error(`WikiStream entry fetch failed for ${slug}, using local film record.`, error);
      }
    }
  }

  if (!resolvedFilm) {
    resolvedFilm = await getFilmBySlug(slug);
  }

  if (!resolvedFilm) {
    return null;
  }

  if (resolvedFilm.wikipedia.extracts?.en) {
    return resolvedFilm;
  }

  try {
    const summary =
      (await fetchWikipediaSummaryFromUrl(resolvedFilm.wikipedia.urls?.en ?? resolvedFilm.sourceLinks.wikipedia)) ??
      (await fetchWikipediaSummary(resolvedFilm.wikipedia.title?.trim() || resolvedFilm.title.en.trim()));
    if (!summary?.extract) {
      return resolvedFilm;
    }

    return {
      ...resolvedFilm,
      wikipedia: {
        ...resolvedFilm.wikipedia,
        title: summary.title || resolvedFilm.wikipedia.title || resolvedFilm.title.en,
        urls: {
          ...resolvedFilm.wikipedia.urls,
          ...(summary.content_urls?.desktop?.page ? { en: summary.content_urls.desktop.page } : {})
        },
        extracts: {
          ...resolvedFilm.wikipedia.extracts,
          en: summary.extract
        },
        matched: true
      },
      quality: {
        ...resolvedFilm.quality,
        hasWikipediaExtract: true
      }
    };
  } catch (error) {
    const wikipediaTitle = resolvedFilm.wikipedia.title?.trim() || resolvedFilm.title.en.trim();
    console.error(`Wikipedia summary fetch failed for ${wikipediaTitle}, continuing without extract.`, error);
    return resolvedFilm;
  }
}

export async function getFilmDetailBySlug(slug: string): Promise<FilmRecord | null> {
  const cacheKey = slug.toLowerCase();
  const cached = filmDetailMemoryCache.get(cacheKey);
  const now = Date.now();

  if (cached?.value !== undefined && cached.expiresAt > now) {
    return cached.value;
  }

  if (cached?.value !== undefined && !cached.promise) {
    cached.promise = loadFilmDetailBySlug(slug)
      .then((film) => {
        cached.value = film;
        cached.expiresAt = Date.now() + FILM_DETAIL_REVALIDATE_SECONDS * 1000;
        return film;
      })
      .catch((error) => {
        console.error(`Film detail background refresh failed for ${slug}, continuing with stale data.`, error);
        return cached.value ?? null;
      })
      .finally(() => {
        cached.promise = undefined;
      });

    return cached.value;
  }

  if (cached?.promise) {
    return cached.promise;
  }

  const nextEntry: MemoryCacheEntry<FilmRecord | null> = {
    expiresAt: 0,
    promise: loadFilmDetailBySlug(slug).then((film) => {
      nextEntry.value = film;
      nextEntry.expiresAt = Date.now() + FILM_DETAIL_REVALIDATE_SECONDS * 1000;
      return film;
    })
  };

  filmDetailMemoryCache.set(cacheKey, nextEntry);

  try {
    return await nextEntry.promise!;
  } finally {
    nextEntry.promise = undefined;
  }
}
