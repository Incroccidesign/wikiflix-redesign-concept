import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const PRIORITY_PATH = path.join(ROOT, "data", "priority-film-titles.ts");
const OUTPUT_PATH = path.join(ROOT, "lib", "seed-data.priority-additions.ts");
const REPORT_PATH = path.join(ROOT, "reports", "priority-discovery-report.json");

const SPARQL_ENDPOINT = "https://query.wikidata.org/sparql";

type PriorityFilm = {
  title: string;
  year?: number;
  soundType?: "silent" | "sound" | "part_talkie" | "unknown";
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

async function main() {
  const priorityFilms = await loadPriorityFilms();

  console.log(`Loaded ${priorityFilms.length} priority titles.`);

  const rows: any[] = [];
  const report: any[] = [];
  const seenQids = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const item of priorityFilms) {
    console.log(`Searching: ${item.title} (${item.year ?? "unknown year"})`);

    const match = await findWikidataMatch(item);

    if (!match) {
      report.push({
        title: item.title,
        year: item.year,
        status: "skipped",
        reason: "No Wikidata match with Internet Archive ID",
      });
      continue;
    }

    if (seenQids.has(match.wikidataId) || seenSlugs.has(match.slug)) {
      report.push({
        title: item.title,
        year: item.year,
        status: "skipped",
        reason: "Duplicate",
        wikidataId: match.wikidataId,
      });
      continue;
    }

    const iaMeta = await fetchInternetArchiveMetadata(match.internetArchiveId);
    const file = pickPlayableFile(iaMeta);

    if (!file) {
      report.push({
        title: item.title,
        year: item.year,
        status: "skipped",
        reason: "No playable IA video file",
        wikidataId: match.wikidataId,
        internetArchiveId: match.internetArchiveId,
      });
      continue;
    }

    const row = toSeedRow(match, item, file);

    rows.push(row);
    seenQids.add(match.wikidataId);
    seenSlugs.add(match.slug);

    report.push({
      title: item.title,
      year: item.year,
      status: "added",
      slug: row.slug,
      wikidataId: match.wikidataId,
      internetArchiveId: match.internetArchiveId,
      fileName: file.name,
    });

    await sleep(2000);
  }

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.mkdir(path.dirname(REPORT_PATH), { recursive: true });

  const output = [
    `import type { FilmRow } from "@/lib/types";`,
    ``,
    `export const prioritySeedRows = ${JSON.stringify(rows, null, 2)} satisfies FilmRow[];`,
    ``,
  ].join("\n");

  await fs.writeFile(OUTPUT_PATH, output, "utf8");
  await fs.writeFile(REPORT_PATH, JSON.stringify(report, null, 2), "utf8");

  console.log(`Generated ${rows.length} priority seed rows.`);
  console.log(`Wrote ${path.relative(ROOT, OUTPUT_PATH)}`);
  console.log(`Wrote ${path.relative(ROOT, REPORT_PATH)}`);
}

async function loadPriorityFilms(): Promise<PriorityFilm[]> {
  const imported = await import(pathToFileURL(PRIORITY_PATH).href);

  const films =
    imported.priorityFilmTitles ??
    imported.default ??
    [];

  if (!Array.isArray(films)) {
    throw new Error("priority-film-titles.ts must export priorityFilmTitles array.");
  }

  return films;
}

async function findWikidataMatch(item: PriorityFilm) {
  const safeTitle = JSON.stringify(item.title);

  const yearFilter = item.year
    ? `
  ?film wdt:P577 ?date.
  FILTER(YEAR(?date) = ${item.year})
`
    : `
  OPTIONAL { ?film wdt:P577 ?date. }
`;

  const query = `
SELECT ?film ?filmLabel ?ia ?date ?article WHERE {
  ?film rdfs:label ${safeTitle}@en.
  ?film wdt:P31/wdt:P279* wd:Q11424.
  ?film wdt:P724 ?ia.
  ${yearFilter}

  OPTIONAL {
    ?article schema:about ?film ;
             schema:isPartOf <https://en.wikipedia.org/> .
  }

  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT 5
`;

  const url = `${SPARQL_ENDPOINT}?query=${encodeURIComponent(query)}&format=json`;
  const data = await fetchJson(url);
  const bindings = data.results?.bindings ?? [];

  if (!bindings.length) return null;

  const b = bindings[0];

  const title = b.filmLabel?.value ?? item.title;
  const qid = b.film.value.split("/").pop();
  const year = b.date?.value ? Number(b.date.value.slice(0, 4)) : item.year ?? null;
  const wikipediaUrl = b.article?.value;
  const wikipediaTitle = wikipediaUrl
    ? decodeURIComponent(wikipediaUrl.split("/wiki/")[1] ?? "").replaceAll("_", " ")
    : null;

  return {
    title,
    slug: slugify(title),
    wikidataId: qid,
    wikidataUrl: `https://www.wikidata.org/wiki/${qid}`,
    wikipediaUrl,
    wikipediaTitle,
    internetArchiveId: b.ia.value,
    year,
    decade: year ? `${Math.floor(year / 10) * 10}s` : "unknown",
  };
}

async function fetchInternetArchiveMetadata(itemId: string) {
  const url = `https://archive.org/metadata/${encodeURIComponent(itemId)}`;
  return fetchJson(url);
}

function pickPlayableFile(meta: any) {
  const files = meta.files ?? [];

  const candidates = files.filter((file: any) => {
    const name = String(file.name ?? "");
    const format = String(file.format ?? "").toLowerCase();

    return (
      name.match(/\.(mp4|ogv|avi|mkv|mov)$/i) ||
      format.includes("mpeg4") ||
      format.includes("h.264") ||
      format.includes("matroska") ||
      format.includes("avi")
    );
  });

  if (!candidates.length) return null;

  return candidates.find((f: any) => String(f.name).match(/\.mp4$/i)) ?? candidates[0];
}

function toSeedRow(film: any, priority: PriorityFilm, file: any) {
  const fileName = file.name;
  const format = fileName.split(".").pop()?.toLowerCase() ?? "video";

  return {
    slug: film.slug,
    title: { en: film.title },
    original_title: film.title,
    year: film.year,
    decade: film.decade,
    release_date: film.year ? `${film.year}-01-01` : null,
    duration_minutes: null,

    description: {},
    editorial_categories: ["most_viewed"],

    sound_type: priority.soundType ?? "unknown",
    sound_label: soundTypeLabel(priority.soundType ?? "unknown"),
    sound_needs_verification: !priority.soundType || priority.soundType === "unknown",

    wikidata_id: film.wikidataId,
    wikidata_url: film.wikidataUrl,
    wikidata_matched: true,

    wikipedia_title: film.wikipediaTitle ?? null,
    wikipedia_urls: film.wikipediaUrl ? { en: film.wikipediaUrl } : {},
    wikipedia_extracts: {},
    wikipedia_matched: Boolean(film.wikipediaUrl),

    commons_image_url: null,
    commons_poster_url: null,
    commons_file_page_url: null,
    commons_license_label: null,
    commons_attribution: null,
    commons_matched: false,

    ia_item_id: film.internetArchiveId,
    ia_file_name: fileName,
    ia_source_url: `https://archive.org/details/${film.internetArchiveId}`,
    ia_embed_url: `https://archive.org/embed/${film.internetArchiveId}`,
    ia_direct_file_url: `https://archive.org/download/${film.internetArchiveId}/${encodeURIComponent(fileName)}`,
    ia_thumbnail_url: null,
    ia_format: format,

    metadata_genres: [],
    metadata_languages: [],
    metadata_countries: [],
    metadata_directors: [],
    metadata_cast: [],

    people_directors: [],
    people_cast: [],
    credits: {},
    media_assets: {},

    external_ids: {
      internetArchiveId: film.internetArchiveId,
      wikidataId: film.wikidataId,
    },

    playable: true,
    playback_source: "internet_archive",

    rights_status: "claimed_public_domain",
    rights_label: "Claimed public domain",
    rights_source: "internet_archive",
    rights_note:
      "Rights status derived from source metadata and has not been independently verified by this project.",
    rights_needs_manual_review: true,
    rights_evidence: {},
    reuse_guidance: {
      warning: "Check the original source before reuse.",
    },

    has_video: true,
    has_wikidata: true,
    has_wikipedia_extract: false,
    has_image: false,
    has_rights_claim: true,

    completeness_score: 40,
    quality_warnings: [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review",
    ],

    source_links: {
      internetArchive: `https://archive.org/details/${film.internetArchiveId}`,
      directVideo: `https://archive.org/download/${film.internetArchiveId}/${encodeURIComponent(fileName)}`,
      wikidata: film.wikidataUrl,
      wikipedia: film.wikipediaUrl,
    },

    match_confidence: "priority_title_year_p724",
    match_notes: ["Discovered from priority title list using Wikidata Internet Archive ID."],
    enrichment_status: "raw",
    last_enriched_at: new Date().toISOString(),

    color_type: "unknown",
    publication_date_precision: film.year ? "year" : "unknown",

    production_companies: [],
    distribution_companies: [],
    based_on: [],
    filming_locations: [],
    narrative_locations: [],
  };
}

async function fetchJson(url: string, attempt = 1): Promise<any> {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "WikiFlixRedesignConcept/0.1 (priority film discovery; educational open-data prototype)",
      Accept: "application/json",
    },
  });

  if ([429, 500, 502, 503, 504].includes(response.status)) {
    const waitMs = Math.min(60000, 5000 * attempt);
    console.warn(
      `${response.status} from remote API. Waiting ${Math.round(waitMs / 1000)}s before retry ${attempt}/5...`
    );

    if (attempt >= 5) {
      throw new Error(`${response.status} ${response.statusText}: ${url}`);
    }

    await sleep(waitMs);
    return fetchJson(url, attempt + 1);
  }

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${url}`);
  }

  return response.json();
}

function soundTypeLabel(soundType: string) {
  switch (soundType) {
    case "silent":
      return "Silent";
    case "sound":
      return "Sound";
    case "part_talkie":
      return "Part-talkie";
    default:
      return "Sound status unknown";
  }
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}