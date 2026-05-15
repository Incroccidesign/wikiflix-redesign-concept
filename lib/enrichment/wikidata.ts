import type { CommonsImage, WikidataClaim, WikidataEntity } from "@/lib/enrichment/types";
import type { LocalizedString, PersonCredit } from "@/lib/types";

const WIKIDATA_ENTITY_URL = "https://www.wikidata.org/wiki/Special:EntityData";
const WIKIDATA_API_URL = "https://www.wikidata.org/w/api.php";
const COMMONS_API_URL = "https://commons.wikimedia.org/w/api.php";

function entityIdFromClaim(claim?: WikidataClaim): string | null {
  const value = claim?.mainsnak?.datavalue?.value;
  if (!value || typeof value === "string") return null;
  if (value.id) return value.id;
  if (value["numeric-id"]) return `Q${value["numeric-id"]}`;
  return null;
}

function commonsFileFromClaim(claim?: WikidataClaim): string | null {
  const value = claim?.mainsnak?.datavalue?.value;
  return typeof value === "string" ? value : null;
}

export function getEntityIds(entity: WikidataEntity, property: string): string[] {
  return (entity.claims?.[property] ?? []).map(entityIdFromClaim).filter(Boolean) as string[];
}

export function getCommonsFile(entity: WikidataEntity, property: string): string | null {
  return commonsFileFromClaim(entity.claims?.[property]?.[0]);
}

function timeYearFromClaim(claim?: WikidataClaim): number | null {
  const value = claim?.mainsnak?.datavalue?.value;
  if (!value || typeof value === "string" || !value.time) return null;
  const match = value.time.match(/[+-](\d{4})/);
  return match ? Number(match[1]) : null;
}

function minutesFromQuantityClaim(claim?: WikidataClaim): number | null {
  const value = claim?.mainsnak?.datavalue?.value;
  if (!value || typeof value === "string" || !value.amount) return null;
  const amount = Number(value.amount);
  if (!Number.isFinite(amount)) return null;
  if (value.unit?.endsWith("/Q11574")) return Math.round(amount / 60);
  return Math.round(amount);
}

function label(entity?: WikidataEntity | null) {
  return entity?.labels?.en?.value ?? entity?.labels?.mul?.value ?? entity?.id ?? "";
}

function enwikiUrl(entity?: WikidataEntity | null) {
  const title = entity?.sitelinks?.enwiki?.title;
  return title ? `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(" ", "_"))}` : null;
}

function localizedLabel(entity?: WikidataEntity | null): LocalizedString {
  return { en: label(entity) };
}

export async function fetchWikidataEntity(id: string): Promise<WikidataEntity> {
  const response = await fetch(`${WIKIDATA_ENTITY_URL}/${id}.json`, {
    headers: {
      "User-Agent": "wikiflix-redesign-concept/0.1 enrichment script"
    }
  });

  if (!response.ok) {
    throw new Error(`Wikidata fetch failed for ${id}: ${response.status}`);
  }

  const json = (await response.json()) as { entities: Record<string, WikidataEntity> };
  const entity = json.entities[id];

  if (!entity) {
    throw new Error(`Wikidata entity ${id} not found.`);
  }

  return entity;
}

export async function fetchWikidataEntities(ids: string[]): Promise<Record<string, WikidataEntity>> {
  const uniqueIds = Array.from(new Set(ids.filter(Boolean)));
  const entities: Record<string, WikidataEntity> = {};

  for (const id of uniqueIds) {
    entities[id] = await fetchWikidataEntity(id);
  }

  return entities;
}

export async function searchWikidataEntities(query: string, limit = 5): Promise<string[]> {
  const url = new URL(WIKIDATA_API_URL);
  url.searchParams.set("action", "wbsearchentities");
  url.searchParams.set("format", "json");
  url.searchParams.set("origin", "*");
  url.searchParams.set("language", "en");
  url.searchParams.set("search", query);
  url.searchParams.set("limit", String(limit));

  const response = await fetch(url, {
    headers: {
      "User-Agent": "wikiflix-redesign-concept/0.1 cover import script"
    }
  });

  if (!response.ok) {
    throw new Error(`Wikidata search failed for "${query}": ${response.status}`);
  }

  const json = (await response.json()) as { search?: Array<{ id?: string }> };
  return (json.search ?? []).map((item) => item.id).filter(Boolean) as string[];
}

export async function resolveLikelyFilmEntity(title: string, year?: number | null): Promise<WikidataEntity | null> {
  const candidateIds = await searchWikidataEntities(title, 8);

  for (const id of candidateIds) {
    const entity = await fetchWikidataEntity(id);
    const instanceIds = getEntityIds(entity, "P31");
    const isFilm = instanceIds.includes("Q11424");
    const filmData = parseFilmEntity(entity);
    const candidateYear = filmData.year;
    const yearMatches = !year || !candidateYear || year === candidateYear;
    const hasUsefulImage = Boolean(filmData.posterFile || filmData.imageFile);

    if (isFilm && yearMatches && (entity.sitelinks?.enwiki || hasUsefulImage)) {
      return entity;
    }
  }

  return null;
}

export async function fetchCommonsImage(fileName?: string | null): Promise<CommonsImage | null> {
  if (!fileName) return null;

  const title = fileName.startsWith("File:") ? fileName : `File:${fileName}`;
  const url = new URL(COMMONS_API_URL);
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("origin", "*");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("titles", title);
  url.searchParams.set("iiprop", "url|extmetadata");

  const response = await fetch(url, {
    headers: {
      "User-Agent": "wikiflix-redesign-concept/0.1 enrichment script"
    }
  });

  if (!response.ok) {
    throw new Error(`Commons imageinfo fetch failed for ${fileName}: ${response.status}`);
  }

  const json = (await response.json()) as {
    query?: {
      pages?: Record<
        string,
        {
          imageinfo?: Array<{
            url?: string;
            descriptionurl?: string;
            extmetadata?: Record<string, { value?: string }>;
          }>;
        }
      >;
    };
  };
  const imageInfo = Object.values(json.query?.pages ?? {})[0]?.imageinfo?.[0];

  if (!imageInfo?.url || !imageInfo.descriptionurl) return null;

  return {
    url: imageInfo.url,
    filePageUrl: imageInfo.descriptionurl,
    licenseLabel: imageInfo.extmetadata?.LicenseShortName?.value ?? imageInfo.extmetadata?.License?.value ?? null,
    attribution: imageInfo.extmetadata?.Artist?.value ?? imageInfo.extmetadata?.Credit?.value ?? null
  };
}

export type WikidataFilmData = {
  entity: WikidataEntity;
  year?: number | null;
  durationMinutes?: number | null;
  directorIds: string[];
  castIds: string[];
  genreIds: string[];
  countryIds: string[];
  languageIds: string[];
  posterFile?: string | null;
  imageFile?: string | null;
  wikipediaTitle?: string | null;
};

export function parseFilmEntity(entity: WikidataEntity): WikidataFilmData {
  const claims = entity.claims ?? {};

  return {
    entity,
    year: timeYearFromClaim(claims.P577?.[0]),
    durationMinutes: minutesFromQuantityClaim(claims.P2047?.[0]),
    directorIds: (claims.P57 ?? []).map(entityIdFromClaim).filter(Boolean).slice(0, 6) as string[],
    castIds: (claims.P161 ?? []).map(entityIdFromClaim).filter(Boolean).slice(0, 12) as string[],
    genreIds: (claims.P136 ?? []).map(entityIdFromClaim).filter(Boolean) as string[],
    countryIds: (claims.P495 ?? []).map(entityIdFromClaim).filter(Boolean) as string[],
    languageIds: (claims.P364 ?? []).map(entityIdFromClaim).filter(Boolean) as string[],
    posterFile: commonsFileFromClaim(claims.P3383?.[0]),
    imageFile: commonsFileFromClaim(claims.P18?.[0]),
    wikipediaTitle: entity.sitelinks?.enwiki?.title ?? null
  };
}

export function entitiesToLocalizedLabels(ids: string[], entities: Record<string, WikidataEntity>): LocalizedString[] {
  return ids.map((id) => localizedLabel(entities[id])).filter((value) => Boolean(value.en));
}

export function entitiesToNames(ids: string[], entities: Record<string, WikidataEntity>): string[] {
  return ids.map((id) => label(entities[id])).filter(Boolean);
}

export function entitiesToPeople(ids: string[], entities: Record<string, WikidataEntity>, role?: string): PersonCredit[] {
  return ids
    .map((id) => {
      const entity = entities[id];
      const imageFile = commonsFileFromClaim(entity?.claims?.P18?.[0]);

      return {
        name: label(entity),
        wikidataId: id,
        wikipediaUrl: enwikiUrl(entity),
        imageUrl: imageFile ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(imageFile)}` : null,
        role
      };
    })
    .filter((person) => person.name);
}
