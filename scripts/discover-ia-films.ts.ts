import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const OUTPUT_PATH = path.join(ROOT, "lib", "seed-data.additions.ts");
const REPORT_PATH = path.join(ROOT, "reports", "discovery-report.json");

const LIMIT = Number(process.argv.find((a) => a.startsWith("--limit="))?.split("=")[1] ?? 50);
const CANDIDATE_MULTIPLIER = 8;

const SPARQL_ENDPOINT = "https://query.wikidata.org/sparql";

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

async function main() {
  console.log(`Discovering ${LIMIT} clean Internet Archive film candidates...`);

  const films = await discoverFilms(LIMIT * CANDIDATE_MULTIPLIER);
  console.log(`Found ${films.length} Wikidata candidates.`);

  const rows: any[] = [];
  const rejected: any[] = [];
  const seenQids = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenIaItems = new Set<string>();

  for (const film of films) {
    if (rows.length >= LIMIT) break;

    const rejectReason = preReject(film, seenQids, seenSlugs, seenIaItems);
    if (rejectReason) {
      rejected.push({ ...film, rejected: rejectReason });
      continue;
    }

    console.log(`Checking IA item: ${film.title} — ${film.internetArchiveId}`);

    let iaMeta: any;
    try {
      iaMeta = await fetchInternetArchiveMetadata(film.internetArchiveId);
    } catch (error: any) {
      rejected.push({ ...film, rejected: `IA metadata failed: ${error.message}` });
      continue;
    }

    const file = pickPlayableFile(iaMeta);
    if (!file) {
      rejected.push({ ...film, rejected: "No playable video file found" });
      continue;
    }

    if (looksLikeEpisodeOrChapter(film.internetArchiveId) || looksLikeEpisodeOrChapter(file.name)) {
      rejected.push({ ...film, rejected: "Looks like episode/chapter/part" });
      continue;
    }

    const row = toSeedRow(film, film.internetArchiveId, file);

    rows.push(row);
    seenQids.add(film.wikidataId);
    seenSlugs.add(film.slug);
    seenIaItems.add(film.internetArchiveId);

    await sleep(1800);
  }

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.mkdir(path.dirname(REPORT_PATH), { recursive: true });

  const output = [
    `import type { FilmRow } from "@/lib/types";`,
    ``,
    `export const discoveredSeedRows = ${JSON.stringify(rows, null, 2)} satisfies FilmRow[];`,
    ``,
  ].join("\n");

  await fs.writeFile(OUTPUT_PATH, output, "utf8");
  await fs.writeFile(
    REPORT_PATH,
    JSON.stringify(
      {
        generated: rows.length,
        rejected: rejected.length,
        rows,
        rejectedItems: rejected,
      },
      null,
      2
    ),
    "utf8"
  );

  console.log(`Generated ${rows.length} new seed rows.`);
  console.log(`Rejected ${rejected.length} candidates.`);
  console.log(`Wrote ${path.relative(ROOT, OUTPUT_PATH)}`);
  console.log(`Wrote ${path.relative(ROOT, REPORT_PATH)}`);
}

async function discoverFilms(limit: number) {
  const query = `
SELECT ?film ?filmLabel ?ia ?date ?article WHERE {
  ?film wdt:P31/wdt:P279* wd:Q11424.
  ?film wdt:P724 ?ia.
  ?film wdt:P577 ?date.

  ?article schema:about ?film ;
           schema:isPartOf <https://en.wikipedia.org/> .

  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT ${limit}
`;

  const url = `${SPARQL_ENDPOINT}?query=${encodeURIComponent(query)}&format=json`;

  const data = await fetchJson(url);
  const bindings = data.results.bindings ?? [];

  return bindings
    .map((b: any) => {
      const title = b.filmLabel?.value;
      const qid = b.film.value.split("/").pop();
      const year = b.date?.value ? Number(b.date.value.slice(0, 4)) : null;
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
    })
    .filter((film: any) => Boolean(film.title && film.wikidataId && film.internetArchiveId))
    .filter((film: any) => !film.title.match(/^Q\d+$/));
}

async function fetchInternetArchiveMetadata(itemId: string) {
  const url = `https://archive.org/metadata/${encodeURIComponent(itemId)}`;
  return fetchJson(url);
}

function preReject(
  film: any,
  seenQids: Set<string>,
  seenSlugs: Set<string>,
  seenIaItems: Set<string>
) {
  if (!film.title || film.title.match(/^Q\d+$/)) return "Bad title";
  if (!film.year) return "Missing year";
  if (!film.wikipediaUrl) return "Missing English Wikipedia URL";
  if (!film.internetArchiveId) return "Missing Internet Archive ID";
  if (seenQids.has(film.wikidataId)) return "Duplicate Wikidata item";
  if (seenSlugs.has(film.slug)) return "Duplicate slug";
  if (seenIaItems.has(film.internetArchiveId)) return "Duplicate IA item";

  if (looksLikeEpisodeOrChapter(film.title)) return "Title looks like serial/episode";
  if (looksLikeEpisodeOrChapter(film.internetArchiveId)) return "IA item looks like serial/episode";

  return null;
}

function looksLikeEpisodeOrChapter(input: string) {
  const value = String(input).toLowerCase();

  return [
    /\bchapter\b/,
    /\bchapters\b/,
    /\bepisode\b/,
    /\bepisodes\b/,
    /\bserial\b/,
    /\bpart\s*\d+\b/,
    /\bpt\s*\d+\b/,
    /\bch\s*\d+\b/,
    /\be\d+\b/,
    /episode\d+/,
    /chapter\d+/,
  ].some((pattern) => pattern.test(value));
}

function pickPlayableFile(meta: any) {
  const files = meta.files ?? [];

  const candidates = files.filter((file: any) => {
    const name = String(file.name ?? "");
    const format = String(file.format ?? "").toLowerCase();

    if (looksLikeEpisodeOrChapter(name)) return false;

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

function toSeedRow(film: any, ia: string, file: any) {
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
    editorial_categories: [],

    sound_type: "unknown",
    sound_label: "Sound status unknown",
    sound_needs_verification: true,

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

    ia_item_id: ia,
    ia_file_name: fileName,
    ia_source_url: `https://archive.org/details/${ia}`,
    ia_embed_url: `https://archive.org/embed/${ia}`,
    ia_direct_file_url: `https://archive.org/download/${ia}/${encodeURIComponent(fileName)}`,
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
      internetArchiveId: ia,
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

    completeness_score: 35,
    quality_warnings: [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review",
    ],

    source_links: {
      internetArchive: `https://archive.org/details/${ia}`,
      directVideo: `https://archive.org/download/${ia}/${encodeURIComponent(fileName)}`,
      wikidata: film.wikidataUrl,
      wikipedia: film.wikipediaUrl,
    },

    match_confidence: "wikidata_p724",
    match_notes: ["Discovered from Wikidata Internet Archive ID property."],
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

async function fetchJson(url: string) {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "WikiFlixRedesignConcept/0.1 (local dataset discovery; educational open-data prototype)",
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${url}`);
  }

  return response.json();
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