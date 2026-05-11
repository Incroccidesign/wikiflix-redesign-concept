import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import crypto from "node:crypto";

type ManualMatch = {
  wikidataId: string;
  wikipediaTitle?: string;
  soundType?: "silent" | "sound" | "part_talkie" | "unknown";
  colorType?: "black_and_white" | "color" | "technicolor" | "mixed" | "unknown";
  matchConfidence?: "manual" | "high" | "medium" | "low" | "unknown";
};

type AnyRow = Record<string, any>;

type EntitySummary = {
  id: string;
  label: string;
  description?: string;
  wikipediaUrl?: string;
  imageFile?: string;
  instanceOf?: string[];
};

type CommonsMedia = {
  url: string;
  thumbnailUrl?: string;
  filePageUrl: string;
  title?: string;
  source?: string;
  licenseLabel?: string;
  licenseUrl?: string;
  author?: string;
  attribution?: string;
  attributionDisplay?: string;
};

const ROOT = process.cwd();

const INPUT_PATH = path.join(ROOT, "lib", "seed-data.ts");
const OUTPUT_PATH = path.join(ROOT, "lib", "seed-data.enriched.ts");
const REPORT_PATH = path.join(ROOT, "reports", "enrichment-report.demo.json");
const MANUAL_MATCHES_PATH = path.join(ROOT, "data", "manual-wikidata-matches.ts");
const CACHE_DIR = path.join(ROOT, ".cache", "wikiflix-enrichment");

const WIKIDATA_ENTITY_URL = (qid: string) =>
  `https://www.wikidata.org/wiki/Special:EntityData/${qid}.json`;

const WIKIDATA_API = "https://www.wikidata.org/w/api.php";
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const WIKIDATA_SPARQL = "https://query.wikidata.org/sparql";

const args = parseArgs(process.argv.slice(2));

let requestQueue: Promise<unknown> = Promise.resolve();
let lastRequestAt = 0;

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

async function main() {
  console.log("Local enrichment options:", args);

  const rows = await loadSeedRows();
  const manualMatches = await loadManualMatches();

  const limitedRows = rows.slice(0, args.limit);
  const enrichedRows: AnyRow[] = [];
  const report: any[] = [];

  for (let index = 0; index < limitedRows.length; index++) {
    const row = limitedRows[index];
    const slug = row.slug;
    const title = getEnglishTitle(row);

    console.log(`[${index + 1}/${limitedRows.length}] Enriching: ${title}`);

    const manual = manualMatches[slug] as ManualMatch | undefined;

    // Use the safest available Wikidata ID source.
    // Priority:
    // 1. manualWikidataMatches.ts, for hand-verified matches
    // 2. wikidata_id already present in the seed row
    // 3. wikidataId camelCase, if any script generated it that way
    // 4. external_ids.wikidataId, used by generated additions
    let qid =
      manual?.wikidataId ??
      row.wikidata_id ??
      row.wikidataId ??
      row.external_ids?.wikidataId ??
      null;

    let matchConfidence: string =
      manual?.matchConfidence ??
      row.match_confidence ??
      (manual?.wikidataId ? "manual" : qid ? "existing_wikidata_id" : "unknown");

    if (!qid && args.useTitleSearch) {
      const found = await searchWikidataFilmByTitle(title, row.year);
      if (found?.qid) {
        qid = found.qid;
        matchConfidence = found.confidence;
      }
    }

    if (!qid) {
      const skipped = {
        ...row,
        match_confidence: row.match_confidence ?? "unknown",
        enrichment_status: row.enrichment_status ?? "raw",
        match_notes: [...arrayValue(row.match_notes), "No Wikidata match provided."],
      };

      enrichedRows.push(skipped);
      report.push({
        slug,
        title,
        status: "skipped",
        score: 0,
        notes: ["No Wikidata match provided."],
      });

      console.log("  -> skipped (no qid) score=0");
      console.log("  notes: No Wikidata match provided.");
      continue;
    }

    try {
      const enriched = await enrichRow(row, qid, manual, matchConfidence);
      enrichedRows.push(enriched);

      report.push({
        slug,
        title,
        status: "enriched",
        qid,
        score: enriched.completeness_score,
        warnings: enriched.quality_warnings ?? [],
      });

      console.log(`  -> enriched (${qid}) score=${enriched.completeness_score}`);
    } catch (error: any) {
      const failed = {
        ...row,
        match_confidence: matchConfidence,
        enrichment_status: "needs_review",
        match_notes: [...arrayValue(row.match_notes), `Enrichment failed: ${error.message}`],
      };

      enrichedRows.push(failed);
      report.push({
        slug,
        title,
        status: "failed",
        qid,
        error: error.message,
      });

      console.log(`  -> failed (${qid}) ${error.message}`);
    }

    await sleep(args.delayMs);
  }

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.mkdir(path.dirname(REPORT_PATH), { recursive: true });

  const output = [
    `import type { FilmRow } from "@/lib/types";`,
    ``,
    `export const enrichedSeedRows = ${JSON.stringify(enrichedRows, null, 2)} satisfies FilmRow[];`,
    ``,
  ].join("\n");

  await fs.writeFile(OUTPUT_PATH, output, "utf8");
  await fs.writeFile(REPORT_PATH, JSON.stringify(report, null, 2), "utf8");

  console.log(`Wrote enriched dataset: ${path.relative(ROOT, OUTPUT_PATH)}`);
  console.log(`Wrote report: ${path.relative(ROOT, REPORT_PATH)}`);
}

async function enrichRow(
  row: AnyRow,
  qid: string,
  manual: ManualMatch | undefined,
  matchConfidence: string
): Promise<AnyRow> {
  const entity = await fetchWikidataEntity(qid);

  const sitelinks = entity.sitelinks ?? {};
  const enwikiTitle =
    manual?.wikipediaTitle ??
    sitelinks?.enwiki?.title ??
    row.wikipedia_title ??
    undefined;

  const wikipedia = enwikiTitle ? await fetchWikipediaSummary(enwikiTitle) : null;

  const publicationDate = getTimeClaim(entity, "P577");
  const year = row.year ?? extractYear(publicationDate);
  const decade = row.decade ?? getDecadeFromYear(year);
  const durationMinutes = row.duration_minutes ?? getDurationMinutes(entity);

  const directors = await fetchLinkedEntities(entity, "P57");
  const cast = await fetchCast(entity, args.castLimit);

  const genres = await fetchLinkedEntities(entity, "P136");
  const countries = await fetchLinkedEntities(entity, "P495");
  const languages = await fetchLinkedEntities(entity, "P364");

  const screenwriters = await fetchCreditPeople(entity, "P58", "Screenwriter");
  const producers = await fetchCreditPeople(entity, "P162", "Producer");
  const composers = await fetchCreditPeople(entity, "P86", "Composer");
  const cinematographers = await fetchCreditPeople(entity, "P344", "Cinematographer");
  const editors = await fetchCreditPeople(entity, "P1040", "Editor");

  const productionCompanies = await fetchOrganizations(entity, "P272");
  const distributionCompanies = await fetchOrganizations(entity, "P750", {
    blacklistQids: ["Q907311"], // Netflix: often modern availability, not original distribution
  });

  const basedOn = await fetchRelatedWorks(entity, "P144");
  const partOfSeries = await fetchRelatedWorks(entity, "P179");
  const follows = await fetchRelatedWorks(entity, "P155");
  const followedBy = await fetchRelatedWorks(entity, "P156");

  const filmingLocations = await fetchLinkedEntities(entity, "P915");
  const narrativeLocations = await fetchLinkedEntities(entity, "P840");

  const posterFile = getCommonsFileClaim(entity, "P3383");
  const imageFile = getCommonsFileClaim(entity, "P18");

  const poster = posterFile ? await fetchCommonsMedia(posterFile) : null;
  const mainImage = !poster && imageFile ? await fetchCommonsMedia(imageFile) : null;

  const commonsCategory = getStringClaim(entity, "P373");
  const imdbId = getStringClaim(entity, "P345");

  const peopleDirectors = await Promise.all(
    directors.map(async (d) => personFromEntitySummary(d, "Director"))
  );

  const peopleCast = await Promise.all(
    cast.map(async (c) => {
      const person = await personFromEntitySummary(c, "Actor");
      return {
        ...person,
        character: c.character,
      };
    })
  );

  const peopleImages = [
    ...peopleDirectors.map((p) => personMediaFromPerson(p)).filter(Boolean),
    ...peopleCast.map((p) => personMediaFromPerson(p)).filter(Boolean),
  ];

  const wikidataDescription = getEntityDescription(entity);

  const soundType =
    manual?.soundType ??
    inferSoundTypeFromData(row, genres.map((g) => g.label), year);

  const colorType =
    manual?.colorType ??
    inferColorTypeFromData(row, entity);

  const wikipediaExtract = wikipedia?.extract?.trim() || undefined;

  const sourceLinks = {
    ...(row.source_links ?? {}),
    internetArchive: row.ia_source_url,
    directVideo: row.ia_direct_file_url,
    wikidata: `https://www.wikidata.org/wiki/${qid}`,
    wikipedia: wikipedia?.url ?? row.source_links?.wikipedia,
    commons: poster?.filePageUrl ?? mainImage?.filePageUrl ?? row.source_links?.commons,
    imdb: imdbId ? `https://www.imdb.com/title/${imdbId}/` : row.source_links?.imdb,
  };

  const mediaAssets = {
    ...(row.media_assets ?? {}),
    ...(poster ? { poster } : {}),
    ...(mainImage ? { mainImage } : {}),
    peopleImages,
  };

  const metadataGenres = toLocalizedEntities(genres);
  const metadataCountries = toLocalizedEntities(countries);
  const metadataLanguages = toLocalizedEntities(languages);

  const qualityWarnings = computeWarnings({
    hasWikidata: true,
    hasWikipediaExtract: Boolean(wikipediaExtract),
    hasImage: Boolean(poster || mainImage),
    rightsNeedsManualReview: row.rights_needs_manual_review !== false,
  });

  const base: AnyRow = {
    ...row,

    year,
    decade,
    release_date: row.release_date ?? publicationDate ?? (year ? `${year}-01-01` : null),
    duration_minutes: durationMinutes,

    description: wikipediaExtract ? { en: wikipediaExtract } : row.description,

    sound_type: soundType,
    sound_label: soundTypeLabel(soundType),
    sound_needs_verification: soundType === "unknown",

    color_type: colorType,

    wikidata_id: qid,
    wikidata_url: `https://www.wikidata.org/wiki/${qid}`,
    wikidata_matched: true,
    wikidata_description: wikidataDescription ? { en: wikidataDescription } : row.wikidata_description,

    wikipedia_title: wikipedia?.title ?? enwikiTitle ?? row.wikipedia_title,
    wikipedia_urls: wikipedia?.url ? { en: wikipedia.url } : row.wikipedia_urls,
    wikipedia_extracts: wikipediaExtract ? { en: wikipediaExtract } : row.wikipedia_extracts,
    wikipedia_matched: Boolean(wikipediaExtract || wikipedia?.url),

    commons_poster_url: poster?.url ?? row.commons_poster_url ?? null,
    commons_image_url: mainImage?.url ?? row.commons_image_url ?? null,
    commons_file_page_url:
      poster?.filePageUrl ?? mainImage?.filePageUrl ?? row.commons_file_page_url ?? null,
    commons_license_label:
      poster?.licenseLabel ?? mainImage?.licenseLabel ?? row.commons_license_label ?? null,
    commons_attribution:
      poster?.attributionDisplay ??
      poster?.attribution ??
      mainImage?.attributionDisplay ??
      mainImage?.attribution ??
      row.commons_attribution ??
      null,
    commons_matched: Boolean(poster || mainImage || row.commons_matched),

    metadata_genres: metadataGenres.length ? metadataGenres : row.metadata_genres,
    metadata_languages: metadataLanguages.length ? metadataLanguages : row.metadata_languages,
    metadata_countries: metadataCountries.length ? metadataCountries : row.metadata_countries,

    metadata_directors: directors.length ? directors.map((d) => d.label) : row.metadata_directors,
    metadata_cast: cast.length ? cast.map((c) => c.label) : row.metadata_cast,

    people_directors: peopleDirectors,
    people_cast: peopleCast,

    credits: {
      ...(row.credits ?? {}),
      ...(screenwriters.length ? { screenwriters } : {}),
      ...(producers.length ? { producers } : {}),
      ...(composers.length ? { composers } : {}),
      ...(cinematographers.length ? { cinematographers } : {}),
      ...(editors.length ? { editors } : {}),
    },

    production_companies: productionCompanies.length ? productionCompanies : row.production_companies ?? [],
    distribution_companies: distributionCompanies.length
      ? distributionCompanies
      : row.distribution_companies ?? [],

    based_on: basedOn.length ? basedOn : row.based_on ?? [],
    part_of_series: partOfSeries.length ? partOfSeries : row.part_of_series ?? [],
    follows: follows.length ? follows : row.follows ?? [],
    followed_by: followedBy.length ? followedBy : row.followed_by ?? [],

    filming_locations: filmingLocations.length
      ? toLocalizedEntities(filmingLocations)
      : row.filming_locations ?? [],
    narrative_locations: narrativeLocations.length
      ? toLocalizedEntities(narrativeLocations)
      : row.narrative_locations ?? [],

    media_assets: mediaAssets,

    external_ids: {
      ...(row.external_ids ?? {}),
      internetArchiveId: row.ia_item_id,
      imdbId,
      wikidataId: qid,
      commonsCategory,
    },

    source_links: sourceLinks,

    rights_status: row.rights_status ?? "claimed_public_domain",
    rights_label: row.rights_label ?? "Public Domain Mark 1.0",
    rights_source: row.rights_source ?? "internet_archive",
    rights_note:
      "Rights status derived from source metadata and has not been independently verified by this project.",
    rights_needs_manual_review: row.rights_needs_manual_review !== false,
    rights_evidence: row.rights_evidence ?? {},
    reuse_guidance: {
      ...(row.reuse_guidance ?? {}),
      warning: "Check the original source before reuse.",
    },

    has_video: true,
    has_wikidata: true,
    has_wikipedia_extract: Boolean(wikipediaExtract),
    has_image: Boolean(poster || mainImage),
    has_rights_claim: true,

    quality_warnings: qualityWarnings,

    match_confidence: matchConfidence || "manual",
    match_notes: row.match_notes ?? [],
    enrichment_status: "enriched",
    last_enriched_at: new Date().toISOString(),

    publication_date_precision: publicationDate ? "day" : year ? "year" : "unknown",
  };

  base.completeness_score = calculateCompletenessScore(base);

  return base;
}

/* -------------------------------------------------------------------------- */
/*                               LOCAL DATASET                                */
/* -------------------------------------------------------------------------- */

async function loadSeedRows(): Promise<AnyRow[]> {
  try {
    const fileUrl = pathToFileURL(INPUT_PATH).href;
    const imported = await import(fileUrl);

    if (typeof imported.buildSeedRows === "function") {
      const rows = await imported.buildSeedRows();
      console.log(`Loaded ${rows.length} rows from buildSeedRows().`);
      return rows;
    }

    for (const key of ["seedRows", "baseSeedRows", "enrichedSeedRows", "demoSeedRows"]) {
      if (Array.isArray(imported[key])) {
        console.log(`Loaded ${imported[key].length} rows from ${key}.`);
        return imported[key];
      }
    }
  } catch (error: any) {
    console.warn(`Could not import seed-data.ts; falling back to static parsing. ${error.message}`);
  }

  const source = await fs.readFile(INPUT_PATH, "utf8");
  const match =
    source.match(/export\s+const\s+\w+\s*=\s*(\[[\s\S]*?\])\s*(?:satisfies\s+[\s\S]*?)?;/) ??
    source.match(/return\s+(\[[\s\S]*?\]);/);

  if (!match) {
    throw new Error("Could not parse seed-data.ts. Export an array or buildSeedRows().");
  }

  const arrayLiteral = match[1]
    .replace(/satisfies\s+[A-Za-z0-9_<>\[\]\s|&]+/g, "")
    .replace(/,\s*]/g, "]");

  const rows = new Function(`return ${arrayLiteral};`)();
  console.log(`Loaded ${rows.length} rows.`);
  return rows;
}

async function loadManualMatches(): Promise<Record<string, ManualMatch>> {
  try {
    const fileUrl = pathToFileURL(MANUAL_MATCHES_PATH).href;
    const imported = await import(fileUrl);

    return (
      imported.manualWikidataMatches ??
      imported.manualMatches ??
      imported.default ??
      {}
    );
  } catch {
    return {};
  }
}

/* -------------------------------------------------------------------------- */
/*                                  WIKIDATA                                  */
/* -------------------------------------------------------------------------- */

async function fetchWikidataEntity(qid: string) {
  const data = await fetchJson(WIKIDATA_ENTITY_URL(qid));
  return data.entities[qid];
}

async function searchWikidataFilmByTitle(title: string, year?: number) {
  const query = `
SELECT ?film ?filmLabel ?date WHERE {
  ?film rdfs:label ${JSON.stringify(title)}@en.
  ?film wdt:P31/wdt:P279* wd:Q11424.
  OPTIONAL { ?film wdt:P577 ?date. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT 10
`;

  const url = `${WIKIDATA_SPARQL}?query=${encodeURIComponent(query)}&format=json`;
  const data = await fetchJson(url);
  const bindings = data.results?.bindings ?? [];

  if (!bindings.length) return null;

  const candidates = bindings.map((b: any) => ({
    qid: b.film.value.split("/").pop(),
    label: b.filmLabel?.value,
    year: b.date?.value ? Number(b.date.value.slice(0, 4)) : undefined,
  }));

  const exactYear = candidates.find((c: any) => year && c.year === year);
  if (exactYear) return { qid: exactYear.qid, confidence: "medium" };

  return { qid: candidates[0].qid, confidence: "low" };
}

async function fetchEntitySummaries(qids: string[]): Promise<EntitySummary[]> {
  const unique = [...new Set(qids.filter(Boolean))];
  if (!unique.length) return [];

  const chunks = chunk(unique, 10);
  const all: EntitySummary[] = [];

  for (const ids of chunks) {
    const params = new URLSearchParams({
      action: "wbgetentities",
      ids: ids.join("|"),
      props: "labels|descriptions|sitelinks|claims",
      languages: "en",
      sitefilter: "enwiki",
      format: "json",
      origin: "*",
    });

    const data = await fetchJson(`${WIKIDATA_API}?${params.toString()}`);

    for (const id of ids) {
      const entity = data.entities?.[id];
      if (!entity || entity.missing) continue;

      const label = entity.labels?.en?.value ?? id;
      const description = entity.descriptions?.en?.value;
      const wikipediaTitle = entity.sitelinks?.enwiki?.title;
      const wikipediaUrl = wikipediaTitle
        ? `https://en.wikipedia.org/wiki/${encodeURIComponent(wikipediaTitle.replaceAll(" ", "_"))}`
        : undefined;

      all.push({
        id,
        label,
        description,
        wikipediaUrl,
        imageFile: getCommonsFileClaim(entity, "P18"),
        instanceOf: getEntityIds(entity, "P31"),
      });
    }
  }

  return all;
}

async function fetchLinkedEntities(entity: any, property: string): Promise<EntitySummary[]> {
  const qids = getEntityIds(entity, property);
  return fetchEntitySummaries(qids);
}

async function fetchCast(entity: any, limit: number): Promise<(EntitySummary & { character?: string })[]> {
  const claims = getClaims(entity, "P161").slice(0, limit);
  const actorQids = claims.map((claim: any) => getEntityIdFromClaim(claim)).filter(Boolean);

  const actors = await fetchEntitySummaries(actorQids);

  const characterQids = claims.flatMap((claim: any) => getQualifierEntityIds(claim, "P453"));
  const characterEntities = await fetchEntitySummaries(characterQids);
  const characterMap = new Map(characterEntities.map((c) => [c.id, c.label]));

  return actors.map((actor, index) => {
    const characterIds = getQualifierEntityIds(claims[index], "P453");
    const character = characterIds.map((id) => characterMap.get(id)).filter(Boolean).join(", ");

    return {
      ...actor,
      character: character || undefined,
    };
  });
}

async function fetchCreditPeople(entity: any, property: string, role: string) {
  const people = await fetchLinkedEntities(entity, property);
  return people.map((p) => ({
    label: { en: p.label },
    wikidataId: p.id,
    wikipediaUrl: p.wikipediaUrl,
    role,
  }));
}

async function fetchOrganizations(
  entity: any,
  property: string,
  options?: { blacklistQids?: string[] }
) {
  const items = await fetchLinkedEntities(entity, property);
  const blacklist = new Set(options?.blacklistQids ?? []);

  return items
    .filter((item) => !blacklist.has(item.id))
    .filter((item) => !item.instanceOf?.includes("Q5"))
    .map((item) => ({
      label: { en: item.label },
      wikidataId: item.id,
      wikipediaUrl: item.wikipediaUrl,
    }));
}

async function fetchRelatedWorks(entity: any, property: string) {
  const items = await fetchLinkedEntities(entity, property);

  return items.map((item) => ({
    title: { en: item.label },
    type: item.description,
    wikidataId: item.id,
    wikipediaUrl: item.wikipediaUrl,
  }));
}

/* -------------------------------------------------------------------------- */
/*                                 WIKIPEDIA                                  */
/* -------------------------------------------------------------------------- */

async function fetchWikipediaSummary(title: string) {
  const normalized = title.replaceAll(" ", "_");
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(normalized)}`;
  const data = await fetchJson(url);

  return {
    title: data.title,
    extract: data.extract,
    url: data.content_urls?.desktop?.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(normalized)}`,
  };
}

/* -------------------------------------------------------------------------- */
/*                                  COMMONS                                   */
/* -------------------------------------------------------------------------- */

async function fetchCommonsMedia(fileNameOrTitle: string): Promise<CommonsMedia | null> {
  const title = normalizeCommonsFileTitle(fileNameOrTitle);

  const params = new URLSearchParams({
    action: "query",
    titles: title,
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "960",
    format: "json",
    origin: "*",
  });

  const data = await fetchJson(`${COMMONS_API}?${params.toString()}`);
  const pages = Object.values<any>(data.query?.pages ?? {});
  const page = pages[0];
  const info = page?.imageinfo?.[0];

  if (!info?.url) return null;

  const metadata = info.extmetadata ?? {};

  const licenseLabel =
    cleanText(metadata.LicenseShortName?.value) ??
    cleanText(metadata.UsageTerms?.value);

  const author = cleanText(metadata.Artist?.value);
  const credit = cleanText(metadata.Credit?.value);
  const attribution = cleanText(metadata.Attribution?.value) ?? credit ?? author;

  return {
    url: cleanUrl(info.url),
    thumbnailUrl: info.thumburl ? cleanUrl(info.thumburl) : undefined,
    filePageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title).replaceAll("%2F", "/")}`,
    title,
    source: cleanText(metadata.ObjectName?.value) ?? title.replace(/^File:/, ""),
    licenseLabel,
    licenseUrl: metadata.LicenseUrl?.value ? cleanUrl(metadata.LicenseUrl.value) : undefined,
    author,
    attribution,
    attributionDisplay: normalizeAttribution(attribution, author),
  };
}

async function personFromEntitySummary(entity: EntitySummary, role: string) {
  const media = entity.imageFile ? await fetchCommonsMedia(entity.imageFile) : null;

  return {
    name: entity.label,
    role,
    wikidataId: entity.id,
    wikipediaUrl: entity.wikipediaUrl,
    imageUrl: media?.url,
    imageThumbnailUrl: media?.thumbnailUrl,
    imageFilePageUrl: media?.filePageUrl,
    imageLicenseLabel: media?.licenseLabel,
    imageLicenseUrl: media?.licenseUrl,
    imageAttribution: media?.attributionDisplay ?? media?.attribution,
  };
}

function personMediaFromPerson(person: any) {
  if (!person.imageUrl || !person.imageFilePageUrl) return null;

  return {
    url: person.imageUrl,
    thumbnailUrl: person.imageThumbnailUrl,
    filePageUrl: person.imageFilePageUrl,
    licenseLabel: person.imageLicenseLabel,
    licenseUrl: person.imageLicenseUrl,
    attribution: person.imageAttribution,
  };
}

/* -------------------------------------------------------------------------- */
/*                                CLAIM HELPERS                               */
/* -------------------------------------------------------------------------- */

function getClaims(entity: any, property: string) {
  return entity.claims?.[property] ?? [];
}

function getEntityIds(entity: any, property: string): string[] {
  return getClaims(entity, property)
    .map((claim: any) => getEntityIdFromClaim(claim))
    .filter(Boolean);
}

function getEntityIdFromClaim(claim: any): string | null {
  const value = claim?.mainsnak?.datavalue?.value;
  if (!value?.id) return null;
  return value.id;
}

function getQualifierEntityIds(claim: any, property: string): string[] {
  return (claim?.qualifiers?.[property] ?? [])
    .map((q: any) => q?.datavalue?.value?.id)
    .filter(Boolean);
}

function getTimeClaim(entity: any, property: string): string | null {
  const value = getClaims(entity, property)?.[0]?.mainsnak?.datavalue?.value;
  if (!value?.time) return null;

  const raw = value.time.replace(/^\+/, "");
  return raw.slice(0, 10);
}

function getDurationMinutes(entity: any): number | null {
  const value = getClaims(entity, "P2047")?.[0]?.mainsnak?.datavalue?.value;
  if (!value?.amount) return null;

  const amount = Number(value.amount);
  if (!Number.isFinite(amount)) return null;

  const unit = value.unit ?? "";

  if (unit.includes("Q7727")) return Math.round(amount / 60);
  return Math.round(amount);
}

function getStringClaim(entity: any, property: string): string | null {
  const value = getClaims(entity, property)?.[0]?.mainsnak?.datavalue?.value;
  if (typeof value === "string") return value;
  return null;
}

function getCommonsFileClaim(entity: any, property: string): string | null {
  const value = getClaims(entity, property)?.[0]?.mainsnak?.datavalue?.value;
  if (typeof value !== "string") return null;
  return normalizeCommonsFileTitle(value);
}

function getEntityDescription(entity: any): string | undefined {
  return entity.descriptions?.en?.value;
}

/* -------------------------------------------------------------------------- */
/*                                NORMALIZATION                               */
/* -------------------------------------------------------------------------- */

function toLocalizedEntities(items: EntitySummary[]) {
  return items.map((item) => ({
    label: { en: item.label },
    wikidataId: item.id,
    wikipediaUrl: item.wikipediaUrl,
  }));
}

function extractYear(date?: string | null): number | null {
  if (!date) return null;
  const year = Number(date.slice(0, 4));
  return Number.isFinite(year) ? year : null;
}

function getDecadeFromYear(year?: number | null): string {
  if (!year) return "unknown";
  return `${Math.floor(year / 10) * 10}s`;
}

function inferSoundTypeFromData(
  row: AnyRow,
  genreLabels: string[],
  year?: number | null
): "silent" | "sound" | "part_talkie" | "unknown" {
  if (row.sound_type && row.sound_type !== "unknown") return row.sound_type;

  const labels = genreLabels.map((g) => g.toLowerCase());
  if (labels.some((g) => g.includes("silent film"))) return "silent";

  return "unknown";
}

function inferColorTypeFromData(row: AnyRow, entity: any) {
  if (row.color_type && row.color_type !== "unknown") return row.color_type;

  const colorEntities = getEntityIds(entity, "P462");
  if (!colorEntities.length) return "unknown";

  return "color";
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

function computeWarnings(input: {
  hasWikidata: boolean;
  hasWikipediaExtract: boolean;
  hasImage: boolean;
  rightsNeedsManualReview: boolean;
}) {
  const warnings: string[] = [];

  if (!input.hasWikidata) warnings.push("Needs Wikidata match");
  if (!input.hasWikipediaExtract) warnings.push("Needs Wikipedia extract");
  if (!input.hasImage) warnings.push("Needs poster or image");
  if (input.rightsNeedsManualReview) warnings.push("Rights status requires manual review");

  return warnings;
}

function calculateCompletenessScore(row: AnyRow): number {
  let score = 0;

  if (row.playable || row.has_video) score += 15;
  if (row.wikidata_matched) score += 15;
  if (row.wikipedia_matched && row.wikipedia_extracts?.en) score += 15;
  if (row.commons_poster_url || row.commons_image_url || row.media_assets?.poster) score += 10;
  if (row.year) score += 5;
  if (row.duration_minutes) score += 5;
  if (row.metadata_genres?.length) score += 5;
  if (row.metadata_directors?.length) score += 5;
  if (row.metadata_cast?.length) score += 5;
  if (row.metadata_countries?.length && row.metadata_languages?.length) score += 5;
  if (row.credits && Object.keys(row.credits).length > 0) score += 5;
  if (row.sound_type && row.sound_type !== "unknown") score += 5;
  if (row.color_type && row.color_type !== "unknown") score += 3;
  if (row.rights_status && row.rights_status !== "unknown") score += 5;

  score = Math.min(score, 100);

  if (row.rights_needs_manual_review) score = Math.min(score, 92);

  if (row.sound_type === "unknown" || row.color_type === "unknown") {
    score = Math.min(score, 88);
  }

  return score;
}

/* -------------------------------------------------------------------------- */
/*                              POLITE API FETCH                              */
/* -------------------------------------------------------------------------- */

async function fetchJson(url: string, attempt = 1): Promise<any> {
  return enqueueRequest(() => politeFetchJson(url, attempt));
}

function enqueueRequest<T>(task: () => Promise<T>): Promise<T> {
  const run = requestQueue.then(task, task);
  requestQueue = run.catch(() => undefined);
  return run;
}

async function politeFetchJson(url: string, attempt = 1): Promise<any> {
  const cached = await readJsonCache(url);
  if (cached) return cached;

  const minDelay = Math.max(args.delayMs ?? 2500, 2000);
  const elapsed = Date.now() - lastRequestAt;

  if (elapsed < minDelay) {
    await sleep(minDelay - elapsed);
  }

  lastRequestAt = Date.now();

  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "WikiFlixRedesignConcept/0.1 (local dataset enrichment; educational open-data prototype; contact: add-your-email-or-github-url)",
      Accept: "application/json",
    },
  });

  if (response.status === 429) {
    const retryAfter = response.headers.get("retry-after");
    const waitMs = retryAfter ? Number(retryAfter) * 1000 : backoffMs(attempt);

    console.warn(
      `429 Too Many Requests from ${hostLabel(url)}. Waiting ${Math.round(
        waitMs / 1000
      )}s before retry ${attempt}/6...`
    );

    if (attempt >= 6) {
      throw new Error(`429 Too Many Requests after ${attempt} attempts: ${url}`);
    }

    await sleep(waitMs);
    return politeFetchJson(url, attempt + 1);
  }

  if ([500, 502, 503, 504].includes(response.status)) {
    const waitMs = backoffMs(attempt);

    console.warn(
      `${response.status} from ${hostLabel(url)}. Waiting ${Math.round(
        waitMs / 1000
      )}s before retry ${attempt}/5...`
    );

    if (attempt >= 5) {
      throw new Error(`${response.status} ${response.statusText}: ${url}`);
    }

    await sleep(waitMs);
    return politeFetchJson(url, attempt + 1);
  }

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${url}`);
  }

  const json = await response.json();
  await writeJsonCache(url, json);

  return json;
}

function backoffMs(attempt: number): number {
  const base = 5000;
  const max = 90000;
  const jitter = Math.floor(Math.random() * 2000);
  return Math.min(max, base * Math.pow(2, attempt - 1)) + jitter;
}

async function readJsonCache(url: string): Promise<any | null> {
  try {
    const filePath = cachePathForUrl(url);
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function writeJsonCache(url: string, data: any): Promise<void> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
    const filePath = cachePathForUrl(url);
    await fs.writeFile(filePath, JSON.stringify(data), "utf8");
  } catch {
    // Cache errors should never stop enrichment.
  }
}

function cachePathForUrl(url: string): string {
  const hash = crypto.createHash("sha256").update(url).digest("hex");
  return path.join(CACHE_DIR, `${hash}.json`);
}

function hostLabel(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "remote API";
  }
}

/* -------------------------------------------------------------------------- */
/*                                  UTILITIES                                 */
/* -------------------------------------------------------------------------- */

function cleanUrl(url: string) {
  try {
    const parsed = new URL(url);
    parsed.search = "";
    return parsed.toString();
  } catch {
    return url.split("?")[0];
  }
}

function normalizeCommonsFileTitle(value: string) {
  const decoded = decodeURIComponent(value).replace(/_/g, " ");
  return decoded.startsWith("File:") ? decoded : `File:${decoded}`;
}

function cleanText(input?: string): string | undefined {
  if (!input) return undefined;

  return (
    input
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .replace(/\[\d+\]/g, "")
      .trim() || undefined
  );
}

function normalizeAttribution(attribution?: string, author?: string): string | undefined {
  const text = cleanText(attribution) ?? cleanText(author);
  if (!text) return undefined;

  const badValues = new Set(["[1]", "Own work", "eBay item front back"]);
  if (badValues.has(text)) return author && author !== "Own work" ? author : undefined;

  return text;
}

function arrayValue(value: any): string[] {
  return Array.isArray(value) ? value : [];
}

function getEnglishTitle(row: AnyRow): string {
  return row.title?.en ?? row.original_title ?? row.slug;
}

function parseArgs(argv: string[]) {
  const options = {
    mode: "seed",
    limit: 100,
    output: OUTPUT_PATH,
    report: REPORT_PATH,
    useTitleSearch: false,
    dryRun: false,
    castLimit: 8,
    delayMs: 2500,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    if (arg === "--mode") options.mode = argv[++i] ?? options.mode;
    if (arg === "--limit") options.limit = Number(argv[++i] ?? options.limit);
    if (arg === "--use-title-search") options.useTitleSearch = true;
    if (arg === "--dry-run") options.dryRun = true;
    if (arg === "--cast-limit") options.castLimit = Number(argv[++i] ?? options.castLimit);
    if (arg === "--delay-ms") options.delayMs = Number(argv[++i] ?? options.delayMs);
  }

  return options;
}

function chunk<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) chunks.push(array.slice(i, i + size));
  return chunks;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}