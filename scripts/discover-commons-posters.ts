import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { buildSeedRows } from "@/lib/seed-data";

const DEFAULT_LIMIT = 25;
const DEFAULT_DELAY_MS = 8000;
const MAX_QUERIES_PER_FILM = 3;
const MAX_CANDIDATES_PER_FILM = 5;
const MAX_RETRIES = 5;
const USER_AGENT = "WikiFlixRedesignConceptPosterDiscovery/0.1 (local script; Wikimedia Commons candidate discovery)";
const COMMONS_API_URL = "https://commons.wikimedia.org/w/api.php";

type SeedRow = ReturnType<typeof buildSeedRows>[number] & Record<string, unknown>;

type CliOptions = {
  delayMs: number;
  dryRun: boolean;
  limit: number;
  onlyMissing: boolean;
  slugs: string[];
};

type CommonsSearchResult = {
  title: string;
  pageid: number;
};

type ImageInfo = {
  descriptionurl?: string;
  mime?: string;
  url?: string;
  width?: number;
  height?: number;
  extmetadata?: Record<string, { value?: string }>;
};

type PosterCandidate = {
  title: string;
  file_page_url: string;
  direct_image_url: string;
  license: string | null;
  license_url: string | null;
  usage_terms: string | null;
  attribution: string | null;
  source: string | null;
  width: number | null;
  height: number | null;
  mime: string | null;
  confidence: number;
  reasons: string[];
  review_required: true;
  poster_needs_review: true;
  rights_needs_manual_review: true;
};

type FilmPosterReport = {
  slug: string;
  title: string;
  year: number | null;
  wikidata_id: string | null;
  status:
    | "candidate_found"
    | "no_candidate_found"
    | "ambiguous_candidates"
    | "skipped_already_has_image"
    | "error";
  suggested_candidate: PosterCandidate | null;
  candidates: PosterCandidate[];
  error?: string;
};

type CacheShape = {
  imageInfo: Record<string, ImageInfo | null>;
  search: Record<string, CommonsSearchResult[]>;
};

type ReportFile = {
  generated_at: string;
  options: CliOptions;
  summary: {
    total_films_in_dataset: number;
    analyzed: number;
    skipped_already_has_image: number;
    candidates_found: number;
    candidates_suggested: number;
    ambiguous: number;
    no_candidate_found: number;
    errors: number;
  };
  films: FilmPosterReport[];
};

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    delayMs: DEFAULT_DELAY_MS,
    dryRun: false,
    limit: DEFAULT_LIMIT,
    onlyMissing: true,
    slugs: []
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--limit") {
      options.limit = Number.parseInt(argv[index + 1] ?? `${DEFAULT_LIMIT}`, 10) || DEFAULT_LIMIT;
      index += 1;
      continue;
    }

    if (arg === "--slugs") {
      options.slugs = (argv[index + 1] ?? "")
        .split(",")
        .map((slug) => slug.trim())
        .filter(Boolean);
      index += 1;
      continue;
    }

    if (arg === "--delay-ms") {
      options.delayMs = Number.parseInt(argv[index + 1] ?? `${DEFAULT_DELAY_MS}`, 10) || DEFAULT_DELAY_MS;
      index += 1;
      continue;
    }

    if (arg === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    if (arg === "--only-missing") {
      options.onlyMissing = true;
      continue;
    }
  }

  return options;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeText(value: unknown) {
  if (typeof value !== "string") {
    return "";
  }

  return value.replace(/<[^>]+>/g, " ").replace(/&quot;/g, "\"").replace(/&#039;/g, "'").replace(/&amp;/g, "&").trim();
}

function getTitle(row: SeedRow) {
  const title = row.title as { en?: string } | undefined;
  return title?.en ?? String(row.original_title ?? row.slug ?? "Untitled");
}

function getWikidataId(row: SeedRow) {
  const sources = [
    row.wikidata_id,
    row.wikidataId,
    (row.manual as Record<string, unknown> | undefined)?.wikidataId,
    (row.external_ids as Record<string, unknown> | undefined)?.wikidataId
  ];

  for (const source of sources) {
    if (typeof source === "string" && source.trim()) {
      return source.trim();
    }
  }

  return null;
}

function hasExistingImage(row: SeedRow) {
  const strongCoverFields = [
    "poster_url",
    "posterUrl",
    "image_url",
    "imageUrl",
    "image",
    "commons_poster_url",
    "commons_image_url"
  ];

  if (
    strongCoverFields.some((field) => {
      const value = row[field];
      return typeof value === "string" && value.trim().length > 0;
    })
  ) {
    return true;
  }

  const thumbnailFields = [
    "thumbnail",
    "thumbnail_url",
    "thumbnailUrl",
    "source_thumbnail_url",
    "sourceThumbnailUrl",
    "archive_thumbnail",
    "archiveThumbnail",
    "ia_thumbnail_url"
  ];

  return thumbnailFields.some((field) => {
    const value = row[field];
    if (typeof value !== "string" || value.trim().length === 0) {
      return false;
    }

    const normalized = value.trim().toLowerCase();

    if (normalized.includes("/services/img/publicmovies212")) {
      return false;
    }

    if (normalized.endsWith("/publicmovies212")) {
      return false;
    }

    return false;
  });
}

function getSearchQueries(title: string, year: number | null) {
  const queries = [
    year ? `${title} ${year} film poster` : null,
    `${title} film poster`,
    `${title} theatrical poster`,
    `${title} lobby card`,
    `${title} film still`
  ].filter(Boolean) as string[];

  return queries.slice(0, MAX_QUERIES_PER_FILM);
}

function clampConfidence(value: number) {
  return Math.max(0, Math.min(0.99, value));
}

function hasCompatibleLicense(license: string) {
  const normalized = license.toLowerCase();
  if (!normalized) {
    return false;
  }

  if (normalized.includes("fair use") || normalized.includes("non-free")) {
    return false;
  }

  if (normalized.includes("nc") || normalized.includes("nd")) {
    return false;
  }

  return (
    normalized.includes("public domain") ||
    normalized.includes("cc0") ||
    normalized.includes("cc by") ||
    normalized.includes("cc-by") ||
    normalized.includes("cc by-sa") ||
    normalized.includes("cc-by-sa")
  );
}

function titleToNeedle(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function scoreCandidate(params: {
  candidateTitle: string;
  license: string | null;
  mime: string | null;
  title: string;
  year: number | null;
  width: number | null;
  height: number | null;
}) {
  const reasons: string[] = [];
  let score = 0.2;

  const normalizedCandidateTitle = titleToNeedle(params.candidateTitle);
  const normalizedFilmTitle = titleToNeedle(params.title);

  if (normalizedCandidateTitle.includes(normalizedFilmTitle) || normalizedFilmTitle.includes(normalizedCandidateTitle)) {
    score += 0.24;
    reasons.push("Filename or file page contains the film title");
  } else {
    score -= 0.12;
    reasons.push("Title match is weak or partial");
  }

  if (params.year && normalizedCandidateTitle.includes(String(params.year))) {
    score += 0.1;
    reasons.push("Candidate references the release year");
  }

  if (/(poster|theatrical|lobby card|still)/i.test(params.candidateTitle)) {
    score += 0.14;
    reasons.push("Candidate title suggests poster or still material");
  }

  if (params.license && hasCompatibleLicense(params.license)) {
    score += 0.18;
    reasons.push("License appears reusable");
  } else {
    score -= 0.3;
    reasons.push("License is missing, unclear or incompatible");
  }

  if (params.mime?.startsWith("image/")) {
    score += 0.06;
    reasons.push("Candidate is an image file");
  } else {
    score -= 0.35;
    reasons.push("Candidate is not a supported image file");
  }

  if (params.width && params.height) {
    const ratio = params.height / params.width;

    if (ratio >= 1.15) {
      score += 0.1;
      reasons.push("Vertical composition is poster-like");
    } else if (ratio < 0.8) {
      score -= 0.08;
      reasons.push("Landscape aspect is less poster-like");
    }

    if (params.width >= 900 || params.height >= 1200) {
      score += 0.08;
      reasons.push("Resolution is reasonably high");
    } else if (params.width < 500 && params.height < 500) {
      score -= 0.08;
      reasons.push("Resolution is relatively low");
    }
  }

  if (/(album|book|portrait|stamp|cover art|logo)/i.test(params.candidateTitle)) {
    score -= 0.12;
    reasons.push("Candidate title looks potentially ambiguous");
  }

  return {
    confidence: clampConfidence(score),
    reasons
  };
}

function pickSuggestedCandidate(candidates: PosterCandidate[]) {
  if (candidates.length === 0) {
    return null;
  }

  if (candidates.length === 1) {
    return candidates[0];
  }

  const [top, second] = candidates;

  if (top.confidence >= 0.6 && top.confidence - second.confidence >= 0.15) {
    return top;
  }

  return null;
}

function buildCandidateOverrideRecord(candidate: PosterCandidate) {
  return {
    poster_url: candidate.direct_image_url,
    poster_source: "Wikimedia Commons",
    poster_source_url: candidate.file_page_url,
    poster_license: candidate.license,
    poster_attribution: candidate.attribution,
    poster_needs_review: true,
    rights_needs_manual_review: true,
    confidence: candidate.confidence,
    reasons: candidate.reasons
  };
}

async function ensureDir(targetPath: string) {
  await mkdir(targetPath, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const content = await readFile(filePath, "utf8");
    return JSON.parse(content) as T;
  } catch {
    return fallback;
  }
}

function backoffMs(delayMs: number, attempt: number, retryAfterHeader: string | null) {
  const retryAfterSeconds = Number.parseInt(retryAfterHeader ?? "", 10);

  if (Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0) {
    return retryAfterSeconds * 1000;
  }

  const baseDelay = Math.max(delayMs, 4000);
  const capped = Math.min(baseDelay * Math.pow(2, attempt - 1), 60000);
  const jitter = Math.floor(Math.random() * 1000);
  return capped + jitter;
}

async function fetchCommonsJson<T>(url: URL, delayMs: number, label: string, attempt = 1): Promise<T> {
  await delay(delayMs);

  const response = await fetch(url, {
    headers: {
      "user-agent": USER_AGENT
    }
  });

  if (response.status === 429 || [500, 502, 503, 504].includes(response.status)) {
    if (attempt >= MAX_RETRIES) {
      throw new Error(`${label} failed after ${attempt} attempts with status ${response.status}`);
    }

    const waitMs = backoffMs(delayMs, attempt, response.headers.get("retry-after"));
    console.warn(`${label} throttled (${response.status}). Retrying in ${Math.round(waitMs / 1000)}s...`);
    await delay(waitMs);
    return fetchCommonsJson<T>(url, delayMs, label, attempt + 1);
  }

  if (!response.ok) {
    throw new Error(`${label} failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function isUnsupportedCommonsFile(title: string) {
  return /\.(pdf|djvu|djv|svg|ogg|ogv|webm|mp3|wav|flac)$/i.test(title);
}

async function fetchCommonsSearch(query: string, cache: CacheShape, delayMs: number) {
  if (cache.search[query]) {
    return cache.search[query];
  }

  const url = new URL(COMMONS_API_URL);
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("list", "search");
  url.searchParams.set("srnamespace", "6");
  url.searchParams.set("srlimit", "8");
  url.searchParams.set("srsearch", query);
  url.searchParams.set("origin", "*");

  const json = await fetchCommonsJson<{
    query?: { search?: Array<{ title: string; pageid: number }> };
  }>(url, delayMs, `Commons search for "${query}"`);

  const results = (json.query?.search ?? []).map((item) => ({
    title: item.title,
    pageid: item.pageid
  }));

  cache.search[query] = results;
  return results;
}

async function fetchImageInfo(fileTitle: string, cache: CacheShape, delayMs: number) {
  if (fileTitle in cache.imageInfo) {
    return cache.imageInfo[fileTitle];
  }

  const url = new URL(COMMONS_API_URL);
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("titles", fileTitle);
  url.searchParams.set("iiprop", "url|mime|size|extmetadata");
  url.searchParams.set("origin", "*");

  const json = await fetchCommonsJson<{
    query?: {
      pages?: Record<string, { imageinfo?: ImageInfo[] }>;
    };
  }>(url, delayMs, `Commons image info for "${fileTitle}"`);

  const pages = Object.values(json.query?.pages ?? {});
  const imageInfo = pages[0]?.imageinfo?.[0] ?? null;

  cache.imageInfo[fileTitle] = imageInfo;
  return imageInfo;
}

function toPosterCandidate(film: SeedRow, fileTitle: string, imageInfo: ImageInfo | null): PosterCandidate | null {
  if (!imageInfo?.url || !imageInfo.descriptionurl) {
    return null;
  }

  const ext = imageInfo.extmetadata ?? {};
  const license = normalizeText(ext.LicenseShortName?.value ?? ext.License?.value ?? "");
  const licenseUrl = normalizeText(ext.LicenseUrl?.value ?? "");
  const usageTerms = normalizeText(ext.UsageTerms?.value ?? "");
  const artist = normalizeText(ext.Artist?.value ?? "");
  const credit = normalizeText(ext.Credit?.value ?? ext.Source?.value ?? "");
  const attribution = [artist, credit].filter(Boolean).join(" — ") || null;
  const source = credit || null;
  const mime = imageInfo.mime ?? null;
  const width = typeof imageInfo.width === "number" ? imageInfo.width : null;
  const height = typeof imageInfo.height === "number" ? imageInfo.height : null;
  const title = fileTitle.replace(/^File:/i, "");

  const { confidence, reasons } = scoreCandidate({
    candidateTitle: `${title} ${imageInfo.descriptionurl}`,
    height,
    license: license || null,
    mime,
    title: getTitle(film),
    width,
    year: typeof film.year === "number" ? film.year : null
  });

  return {
    title,
    file_page_url: imageInfo.descriptionurl,
    direct_image_url: imageInfo.url,
    license: license || null,
    license_url: licenseUrl || null,
    usage_terms: usageTerms || null,
    attribution,
    source,
    width,
    height,
    mime,
    confidence,
    reasons,
    review_required: true,
    poster_needs_review: true,
    rights_needs_manual_review: true
  };
}

function dedupeCandidates(candidates: PosterCandidate[]) {
  const seen = new Set<string>();
  const output: PosterCandidate[] = [];

  for (const candidate of candidates) {
    const key = candidate.file_page_url;
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    output.push(candidate);
  }

  return output;
}

function summarizeReports(totalFilmsInDataset: number, reports: FilmPosterReport[]) {
  return {
    total_films_in_dataset: totalFilmsInDataset,
    analyzed: reports.length,
    skipped_already_has_image: reports.filter((report) => report.status === "skipped_already_has_image").length,
    candidates_found: reports.filter((report) => report.status === "candidate_found").length,
    candidates_suggested: reports.filter((report) => report.suggested_candidate).length,
    ambiguous: reports.filter((report) => report.status === "ambiguous_candidates").length,
    no_candidate_found: reports.filter((report) => report.status === "no_candidate_found").length,
    errors: reports.filter((report) => report.status === "error").length
  };
}

function mergeReports(existingReports: FilmPosterReport[], nextReports: FilmPosterReport[]) {
  const merged = new Map<string, FilmPosterReport>();

  for (const report of existingReports) {
    merged.set(report.slug, report);
  }

  for (const report of nextReports) {
    merged.set(report.slug, report);
  }

  return Array.from(merged.values()).sort((left, right) => left.slug.localeCompare(right.slug));
}

async function processFilm(film: SeedRow, cache: CacheShape, options: CliOptions): Promise<FilmPosterReport> {
  const reportBase = {
    slug: String(film.slug),
    title: getTitle(film),
    year: typeof film.year === "number" ? film.year : null,
    wikidata_id: getWikidataId(film)
  };

  if (options.onlyMissing && hasExistingImage(film)) {
    return {
      ...reportBase,
      status: "skipped_already_has_image",
      suggested_candidate: null,
      candidates: []
    };
  }

  const queries = getSearchQueries(reportBase.title, reportBase.year);
  const collectedCandidates: PosterCandidate[] = [];

  for (const query of queries) {
    const searchResults = await fetchCommonsSearch(query, cache, options.delayMs);

    for (const result of searchResults) {
      if (isUnsupportedCommonsFile(result.title)) {
        continue;
      }

      const imageInfo = await fetchImageInfo(result.title, cache, options.delayMs);
      const candidate = toPosterCandidate(film, result.title, imageInfo);

      if (!candidate) {
        continue;
      }

      collectedCandidates.push(candidate);
    }
  }

  const sortedCandidates = dedupeCandidates(collectedCandidates)
    .sort((left, right) => right.confidence - left.confidence)
    .slice(0, MAX_CANDIDATES_PER_FILM);

  const validCandidates = sortedCandidates.filter(
    (candidate) => candidate.mime?.startsWith("image/") && candidate.license && hasCompatibleLicense(candidate.license)
  );

  if (validCandidates.length === 0) {
    return {
      ...reportBase,
      status: "no_candidate_found",
      suggested_candidate: null,
      candidates: sortedCandidates
    };
  }

  const suggestedCandidate = pickSuggestedCandidate(validCandidates);

  return {
    ...reportBase,
    status: validCandidates.length > 1 && !suggestedCandidate ? "ambiguous_candidates" : "candidate_found",
    suggested_candidate: suggestedCandidate,
    candidates: validCandidates
  };
}

function serializeCandidatesModule(reports: FilmPosterReport[]) {
  const candidateMap = Object.fromEntries(
    reports
      .filter((report) => report.candidates.length > 0)
      .map((report) => [report.slug, report.candidates.map(buildCandidateOverrideRecord)])
  );

  return `export const posterOverrideCandidates = ${JSON.stringify(candidateMap, null, 2)} as const;\n`;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const projectRoot = process.cwd();
  const cachePath = path.join(projectRoot, ".cache", "commons-poster-cache.json");
  const reportPath = path.join(projectRoot, "reports", "poster-candidates-report.json");
  const candidatesModulePath = path.join(projectRoot, "lib", "poster-overrides.candidates.ts");

  const allFilms = buildSeedRows() as SeedRow[];
  let selectedFilms = [...allFilms];

  if (options.slugs.length > 0) {
    const slugSet = new Set(options.slugs);
    selectedFilms = selectedFilms.filter((film) => slugSet.has(String(film.slug)));
  }

  selectedFilms = selectedFilms.slice(0, options.limit);

  console.log(`Total films in dataset: ${allFilms.length}`);
  console.log(`Selected for analysis: ${selectedFilms.length}`);
  console.log(`Options: onlyMissing=${options.onlyMissing}, limit=${options.limit}, delayMs=${options.delayMs}`);

  if (options.dryRun) {
    console.log("Dry run. No API requests will be made and no output files will be written.");
    for (const film of selectedFilms) {
      const skipLabel = options.onlyMissing && hasExistingImage(film) ? " — skipped_already_has_image" : "";
      console.log(`- ${film.slug} (${getTitle(film)})${skipLabel}`);
    }
    return;
  }

  await ensureDir(path.dirname(cachePath));
  await ensureDir(path.dirname(reportPath));

  const cache = await readJsonFile<CacheShape>(cachePath, {
    imageInfo: {},
    search: {}
  });
  const existingReportFile = await readJsonFile<ReportFile | null>(reportPath, null);
  const existingReports = Array.isArray(existingReportFile?.films) ? existingReportFile.films : [];

  const reports: FilmPosterReport[] = [];

  for (const film of selectedFilms) {
    try {
      console.log(`Analyzing ${film.slug}...`);
      const report = await processFilm(film, cache, options);
      reports.push(report);
    } catch (error) {
      reports.push({
        slug: String(film.slug),
        title: getTitle(film),
        year: typeof film.year === "number" ? film.year : null,
        wikidata_id: getWikidataId(film),
        status: "error",
        suggested_candidate: null,
        candidates: [],
        error: error instanceof Error ? error.message : String(error)
      });
    }
  }

  const mergedReports = mergeReports(existingReports, reports);
  const summary = summarizeReports(allFilms.length, mergedReports);

  await writeFile(
    reportPath,
    `${JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        options,
        summary,
        films: mergedReports
      },
      null,
      2
    )}\n`,
    "utf8"
  );
  await writeFile(candidatesModulePath, serializeCandidatesModule(mergedReports), "utf8");
  await writeFile(cachePath, `${JSON.stringify(cache, null, 2)}\n`, "utf8");

  console.log(`Total films in dataset: ${summary.total_films_in_dataset}`);
  console.log(`Films analyzed: ${summary.analyzed}`);
  console.log(`Skipped because already with image: ${summary.skipped_already_has_image}`);
  console.log(`Candidates found: ${summary.candidates_found}`);
  console.log(`Candidates suggested: ${summary.candidates_suggested}`);
  console.log(`Ambiguous: ${summary.ambiguous}`);
  console.log(`No candidate: ${summary.no_candidate_found}`);
  console.log(`Errors: ${summary.errors}`);
  console.log(`Report: ${reportPath}`);
  console.log(`Candidates module: ${candidatesModulePath}`);
  console.log(`Cache: ${cachePath}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
