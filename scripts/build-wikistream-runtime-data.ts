import { readFile } from "node:fs/promises";
import path from "node:path";
import { buildBackendMovementCollections, buildIndexedFilms, ESSENTIAL_CINEMA_SLUGS } from "../lib/catalogue-config";
import { applyHomepageThumbnailEnrichment } from "../lib/films";
import {
  type GeneratedFilmLite,
  type GeneratedCatalogueManifest,
  type GeneratedFilterIndex,
  type GeneratedFilterLookup,
  type GeneratedHomepageSection,
  writeGeneratedRuntimeData
} from "../lib/generated-runtime";
import type { FilmRecord } from "../lib/types";
import {
  getWikiStreamAllData,
  getWikiStreamCatalogueEntriesByYearIndex,
  getWikiStreamFilterMetadataSections,
  getWikiStreamMainPageData
} from "../lib/wikistream-client";
import {
  mapWikiStreamEntriesToFilms,
  mapWikiStreamMainPageToHomepageSections,
  mergeFilmsWithMetadataSections,
  mergeFilmsWithWikiStreamAllData
} from "../lib/wikistream-mappers";

const PERSISTED_FILMS_CACHE_PATH = path.join(process.cwd(), ".cache", "wikistream", "films-catalogue.json");
const DEFAULT_MIN_FILMS = 500;

type CatalogueSourceResult = {
  films: FilmRecord[];
  source: string;
};

function inferSoundForFilm(film: FilmRecord): FilmRecord["sound"] {
  if (film.sound.type !== "unknown") {
    return film.sound;
  }

  if (film.editorialCategories.includes("silent_films")) {
    return {
      type: "silent",
      label: "Silent film",
      needsVerification: true
    };
  }

  const numericYear =
    typeof film.year === "number"
      ? film.year
      : typeof film.year === "string"
        ? Number.parseInt(film.year, 10)
        : Number.NaN;

  if (Number.isFinite(numericYear)) {
    if (numericYear <= 1928) {
      return {
        type: "silent",
        label: "Silent film",
        needsVerification: true
      };
    }

    if (numericYear <= 1930) {
      return {
        type: "part_talkie",
        label: "Part-talkie",
        needsVerification: true
      };
    }

    return {
      type: "sound",
      label: "Sound film",
      needsVerification: true
    };
  }

  return film.sound;
}

function parseArgs(argv: string[]) {
  const allowSmall = argv.includes("--allow-small");
  const minFilmsIndex = argv.findIndex((arg) => arg === "--min-films");
  const minFilms =
    minFilmsIndex >= 0 && argv[minFilmsIndex + 1]
      ? Number.parseInt(argv[minFilmsIndex + 1] ?? "", 10)
      : DEFAULT_MIN_FILMS;

  return {
    allowSmall,
    minFilms: Number.isFinite(minFilms) ? minFilms : DEFAULT_MIN_FILMS
  };
}

async function readPersistedFilmsCatalogue() {
  try {
    const raw = await readFile(PERSISTED_FILMS_CACHE_PATH, "utf8");
    const films = JSON.parse(raw) as FilmRecord[];
    return Array.isArray(films) && films.length > 0 ? films : null;
  } catch {
    return null;
  }
}

function compactFilmForRuntime(film: FilmRecord): GeneratedFilmLite {
  const inferredSound = inferSoundForFilm(film);

  return {
    id: film.id,
    slug: film.slug,
    title: film.title.en,
    year: film.year ?? null,
    decade: film.decade ?? null,
    durationMinutes: film.durationMinutes ?? null,
    displayDurationMinutes: film.displayDurationMinutes ?? null,
    editorialCategories: film.editorialCategories,
    sound: inferredSound,
    wikidataId: film.wikidata.id ?? null,
    wikidataUrl: film.wikidata.url ?? null,
    wikipediaTitle: film.wikipedia.title ?? null,
    wikipediaUrl: film.wikipedia.urls?.en ?? film.sourceLinks.wikipedia ?? null,
    commonsImageUrl: film.commons.imageUrl ?? null,
    commonsPosterUrl: film.commons.posterUrl ?? null,
    commonsFilePageUrl: film.commons.filePageUrl ?? null,
    commonsMatched: film.commons.matched,
    internetArchiveItemId: film.internetArchive.itemId,
    internetArchiveSourceUrl: film.internetArchive.sourceUrl,
    internetArchiveEmbedUrl: film.internetArchive.embedUrl,
    metadataGenres: film.metadata.genres.map((value) => value.en),
    metadataLanguages: film.metadata.languages.map((value) => value.en),
    metadataCountries: film.metadata.countries.map((value) => value.en),
    metadataDirectors: film.metadata.directors,
    metadataCast: film.metadata.cast,
    playbackPlayable: film.playback.playable,
    videoSources: film.videoSources,
    rights: film.rights,
    quality: {
      hasVideo: film.quality.hasVideo,
      hasWikidata: film.quality.hasWikidata,
      hasWikipediaExtract: film.quality.hasWikipediaExtract,
      hasImage: film.quality.hasImage,
      hasRightsClaim: film.quality.hasRightsClaim,
      completenessScore: film.quality.completenessScore
    },
    sourceLinks: {
      internetArchive: film.sourceLinks.internetArchive,
      wikidata: film.sourceLinks.wikidata,
      wikipedia: film.sourceLinks.wikipedia,
      commons: film.sourceLinks.commons,
      youtube: film.sourceLinks.youtube
    },
    backendHints: film.backendHints
  };
}

function sanitizeFilmsForRuntime(films: FilmRecord[]) {
  return films.map(compactFilmForRuntime);
}

function countValues(values: string[]) {
  const counts = new Map<string, number>();

  for (const value of values) {
    const normalized = value.trim();
    if (!normalized) {
      continue;
    }

    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

function buildLookupBuckets(valuesBySlugPairs: Array<[string, string[]]>) {
  const lookup: Record<string, string[]> = {};

  for (const [slug, values] of valuesBySlugPairs) {
    for (const value of values) {
      if (!value) {
        continue;
      }

      if (!lookup[value]) {
        lookup[value] = [];
      }

      lookup[value].push(slug);
    }
  }

  for (const key of Object.keys(lookup)) {
    lookup[key] = Array.from(new Set(lookup[key])).sort();
  }

  return lookup;
}

function buildFilterIndex(films: FilmRecord[]): GeneratedFilterIndex {
  const indexedFilms = buildIndexedFilms(films);
  const movementCollections = buildBackendMovementCollections(indexedFilms);

  return {
    generatedAt: new Date().toISOString(),
    filmCount: films.length,
    genres: countValues(indexedFilms.flatMap((item) => item.genres)),
    countries: countValues(indexedFilms.flatMap((item) => item.countries)),
    languages: countValues(indexedFilms.flatMap((item) => item.languages)),
    eras: countValues(indexedFilms.map((item) => item.era).filter((value) => value !== "unknown")),
    formats: countValues(indexedFilms.flatMap((item) => item.formats)),
    techniques: countValues(indexedFilms.flatMap((item) => item.techniques)),
    movements: movementCollections.map((collection) => ({
      value: collection.id,
      label: collection.title,
      count: collection.films.length
    }))
  };
}

function buildFilterLookup(films: FilmRecord[]): GeneratedFilterLookup {
  const indexedFilms = buildIndexedFilms(films);
  const movementCollections = buildBackendMovementCollections(indexedFilms);

  return {
    genres: buildLookupBuckets(indexedFilms.map((item) => [item.film.slug, item.genres])),
    countries: buildLookupBuckets(indexedFilms.map((item) => [item.film.slug, item.countries])),
    languages: buildLookupBuckets(indexedFilms.map((item) => [item.film.slug, item.languages])),
    eras: buildLookupBuckets(indexedFilms.map((item) => [item.film.slug, item.era !== "unknown" ? [item.era] : []])),
    formats: buildLookupBuckets(indexedFilms.map((item) => [item.film.slug, item.formats])),
    techniques: buildLookupBuckets(indexedFilms.map((item) => [item.film.slug, item.techniques])),
    sound: buildLookupBuckets(
      indexedFilms.map((item) => [
        item.film.slug,
        [
          inferSoundForFilm(item.film).type,
          ...(inferSoundForFilm(item.film).type === "silent" || item.film.editorialCategories.includes("silent_films")
            ? ["silent_films"]
            : [])
        ]
      ])
    ),
    movements: Object.fromEntries(
      movementCollections.map((collection) => [collection.id, Array.from(new Set(collection.films.map((film) => film.slug))).sort()])
    )
  };
}

function buildGeneratedHomepageSections(
  films: FilmRecord[],
  homepageSections: ReturnType<typeof mapWikiStreamMainPageToHomepageSections>
): GeneratedHomepageSection[] {
  const validSlugs = new Set(films.map((film) => film.slug));

  return homepageSections
    .map((section) => ({
      id: section.id,
      label: section.label,
      description: section.description,
      filmSlugs:
        section.id === "highly_ranked"
          ? ESSENTIAL_CINEMA_SLUGS.filter((slug) => validSlugs.has(slug))
          : Array.from(new Set(section.films.map((film) => film.slug).filter((slug) => validSlugs.has(slug))))
    }))
    .filter((section) => section.filmSlugs.length > 0);
}

async function loadSourceCatalogue(): Promise<CatalogueSourceResult> {
  const persistedFilms = await readPersistedFilmsCatalogue();
  if (persistedFilms) {
    return {
      films: persistedFilms,
      source: "persisted-films-catalogue"
    };
  }

  try {
    const [allData, metadataSections] = await Promise.all([
      getWikiStreamAllData(),
      getWikiStreamFilterMetadataSections().catch(() => [])
    ]);

    const films = applyHomepageThumbnailEnrichment(
      metadataSections.length > 0
        ? mergeFilmsWithMetadataSections(mergeFilmsWithWikiStreamAllData([], allData), metadataSections)
        : mergeFilmsWithWikiStreamAllData([], allData)
    );

    if (films.length > 0) {
      return {
        films,
        source: "wikistream-all-json"
      };
    }
  } catch {}

  const [entries, metadataSections] = await Promise.all([
    getWikiStreamCatalogueEntriesByYearIndex(),
    getWikiStreamFilterMetadataSections().catch(() => [])
  ]);

  const films = applyHomepageThumbnailEnrichment(
    metadataSections.length > 0
      ? mergeFilmsWithMetadataSections(mapWikiStreamEntriesToFilms(entries, []), metadataSections)
      : mapWikiStreamEntriesToFilms(entries, [])
  );

  return {
    films,
    source: "wikistream-year-index"
  };
}

async function main() {
  const { allowSmall, minFilms } = parseArgs(process.argv.slice(2));
  const { films: sourceFilms, source } = await loadSourceCatalogue();

  if (sourceFilms.length === 0) {
    throw new Error("No catalogue films were available from persisted cache or WikiStream.");
  }

  if (!allowSmall && sourceFilms.length < minFilms) {
    throw new Error(
      `Refusing to write runtime data from a suspiciously small catalogue (${sourceFilms.length} films). Re-run with --allow-small or --min-films <n> if this is intentional.`
    );
  }

  const runtimeFilms = sanitizeFilmsForRuntime(sourceFilms);

  let homepageSections: GeneratedHomepageSection[] = [];
  try {
    const mainPageData = await getWikiStreamMainPageData();
    homepageSections = buildGeneratedHomepageSections(
      sourceFilms,
      mapWikiStreamMainPageToHomepageSections(mainPageData, sourceFilms)
    );
  } catch {}

  const manifest: GeneratedCatalogueManifest = {
    generatedAt: new Date().toISOString(),
    filmCount: sourceFilms.length,
    source
  };

  await writeGeneratedRuntimeData({
    films: runtimeFilms,
    homepageSections,
    filterIndex: buildFilterIndex(sourceFilms),
    filterLookup: buildFilterLookup(sourceFilms),
    manifest
  });

  console.log(
    JSON.stringify(
        {
          output: "data/wikistream",
        filmCount: sourceFilms.length,
        sectionCount: homepageSections.length,
        source
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
