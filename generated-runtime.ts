import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { FilmRecord, LocalizedString, VideoSource } from "@/lib/types";
import type { WikiStreamHomepageSection } from "@/lib/wikistream-mappers";

export type GeneratedHomepageSection = {
  id: string;
  label: string;
  description: string;
  filmSlugs: string[];
};

export type GeneratedFilterIndexBucket = {
  value: string;
  count: number;
};

export type GeneratedFilterIndex = {
  generatedAt: string;
  filmCount: number;
  genres: GeneratedFilterIndexBucket[];
  countries: GeneratedFilterIndexBucket[];
  languages: GeneratedFilterIndexBucket[];
  eras: GeneratedFilterIndexBucket[];
  formats: GeneratedFilterIndexBucket[];
  techniques: GeneratedFilterIndexBucket[];
  movements: Array<{
    value: string;
    label: string;
    count: number;
  }>;
};

export type GeneratedFilterLookup = {
  genres: Record<string, string[]>;
  countries: Record<string, string[]>;
  languages: Record<string, string[]>;
  eras: Record<string, string[]>;
  formats: Record<string, string[]>;
  techniques: Record<string, string[]>;
  sound: Record<string, string[]>;
  movements: Record<string, string[]>;
};

export type GeneratedCatalogueManifest = {
  generatedAt: string;
  filmCount: number;
  source: string;
  shards?: Array<{
    id: string;
    file: string;
    count: number;
  }>;
};

export type GeneratedFilmLite = {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  decade: string | null;
  durationMinutes: number | null;
  displayDurationMinutes: number | null;
  editorialCategories: FilmRecord["editorialCategories"];
  sound: FilmRecord["sound"];
  wikidataId: string | null;
  wikidataUrl: string | null;
  wikipediaTitle: string | null;
  wikipediaUrl: string | null;
  commonsImageUrl: string | null;
  commonsPosterUrl: string | null;
  commonsFilePageUrl: string | null;
  commonsMatched: boolean;
  internetArchiveItemId: string;
  internetArchiveSourceUrl: string;
  internetArchiveEmbedUrl: string;
  metadataGenres: string[];
  metadataLanguages: string[];
  metadataCountries: string[];
  metadataDirectors: string[];
  metadataCast: string[];
  playbackPlayable: boolean;
  videoSources: VideoSource[];
  rights: FilmRecord["rights"];
  quality: Omit<FilmRecord["quality"], "warnings">;
  sourceLinks: FilmRecord["sourceLinks"];
  backendHints?: FilmRecord["backendHints"];
};

const GENERATED_RUNTIME_DIR = path.join(process.cwd(), "data", "wikistream");
const MIN_VALID_GENERATED_FILMS = 500;
const GENERATED_CATALOGUE_SHARDS_DIR = path.join(GENERATED_RUNTIME_DIR, "catalogue-lite");
const MAX_FILMS_PER_SHARD = 180;

export const GENERATED_CATALOGUE_LITE_PATH = path.join(GENERATED_RUNTIME_DIR, "catalogue-lite.json");
export const GENERATED_HOMEPAGE_SECTIONS_PATH = path.join(GENERATED_RUNTIME_DIR, "homepage-sections.json");
export const GENERATED_FILTER_INDEX_PATH = path.join(GENERATED_RUNTIME_DIR, "filter-index.json");
export const GENERATED_FILTER_LOOKUP_PATH = path.join(GENERATED_RUNTIME_DIR, "filter-lookup.json");
export const GENERATED_MANIFEST_PATH = path.join(GENERATED_RUNTIME_DIR, "manifest.json");

async function readJsonFile<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function writeJsonFile(filePath: string, value: unknown) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(value), "utf8");
}

function asLocalizedStrings(values: string[]): LocalizedString[] {
  return values.map((value) => ({ en: value }));
}

function getShardPrefixForSlug(slug: string) {
  const firstCharacter = slug.trim().charAt(0).toLowerCase();
  return /^[a-z0-9]$/.test(firstCharacter) ? firstCharacter : "other";
}

function hydrateGeneratedFilm(film: GeneratedFilmLite): FilmRecord {
  return {
    id: film.id,
    slug: film.slug,
    title: { en: film.title },
    originalTitle: null,
    year: film.year,
    decade: film.decade,
    releaseDate: null,
    durationMinutes: film.durationMinutes,
    displayDurationMinutes: film.displayDurationMinutes,
    description: null,
    editorialCategories: film.editorialCategories,
    sound: film.sound,
    wikidata: {
      id: film.wikidataId,
      url: film.wikidataUrl,
      matched: Boolean(film.wikidataId)
    },
    wikipedia: {
      title: film.wikipediaTitle,
      urls: film.wikipediaUrl ? { en: film.wikipediaUrl } : null,
      extracts: null,
      matched: Boolean(film.wikipediaTitle || film.wikipediaUrl)
    },
    commons: {
      imageUrl: film.commonsImageUrl,
      posterUrl: film.commonsPosterUrl,
      filePageUrl: film.commonsFilePageUrl,
      licenseLabel: null,
      attribution: null,
      matched: film.commonsMatched
    },
    internetArchive: {
      itemId: film.internetArchiveItemId,
      fileName: "",
      sourceUrl: film.internetArchiveSourceUrl,
      embedUrl: film.internetArchiveEmbedUrl,
      directFileUrl: "",
      thumbnailUrl: null,
      format: ""
    },
    metadata: {
      genres: asLocalizedStrings(film.metadataGenres),
      languages: asLocalizedStrings(film.metadataLanguages),
      countries: asLocalizedStrings(film.metadataCountries),
      directors: film.metadataDirectors,
      cast: film.metadataCast
    },
    people: {
      directors: [],
      cast: []
    },
    playback: {
      playable: film.playbackPlayable,
      source: "internet_archive"
    },
    videoSources: film.videoSources,
    rights: film.rights,
    quality: {
      ...film.quality,
      warnings: []
    },
    sourceLinks: film.sourceLinks,
    backendHints: film.backendHints
  };
}

export async function readGeneratedCatalogueLite(): Promise<FilmRecord[] | null> {
  const manifest = await readGeneratedManifest();

  if (Array.isArray(manifest?.shards) && manifest.shards.length > 0) {
    const shardPayloads = await Promise.all(
      manifest.shards.map((shard) => readJsonFile<GeneratedFilmLite[]>(path.join(GENERATED_RUNTIME_DIR, shard.file)))
    );
    const films = shardPayloads.flatMap((payload) => (Array.isArray(payload) ? payload : []));
    return films.length >= MIN_VALID_GENERATED_FILMS ? films.map(hydrateGeneratedFilm) : null;
  }

  const films = await readJsonFile<GeneratedFilmLite[]>(GENERATED_CATALOGUE_LITE_PATH);
  return Array.isArray(films) && films.length >= MIN_VALID_GENERATED_FILMS ? films.map(hydrateGeneratedFilm) : null;
}

export async function readGeneratedCatalogueFilmsBySlugs(slugs: string[]): Promise<FilmRecord[]> {
  const normalizedSlugs = Array.from(new Set(slugs.filter(Boolean)));
  if (normalizedSlugs.length === 0) {
    return [];
  }

  const manifest = await readGeneratedManifest();
  if (!Array.isArray(manifest?.shards) || manifest.shards.length === 0) {
    const films = await readGeneratedCatalogueLite();
    if (!films) {
      return [];
    }

    const filmsBySlug = new Map(films.map((film) => [film.slug, film]));
    return normalizedSlugs.map((slug) => filmsBySlug.get(slug)).filter((film): film is FilmRecord => Boolean(film));
  }

  const neededPrefixes = new Set(normalizedSlugs.map(getShardPrefixForSlug));
  const neededShardFiles = manifest.shards
    .filter((shard) => {
      const [prefix] = shard.id.split("-");
      return neededPrefixes.has(prefix);
    })
    .map((shard) => shard.file);

  const shardPayloads = await Promise.all(
    neededShardFiles.map((file) => readJsonFile<GeneratedFilmLite[]>(path.join(GENERATED_RUNTIME_DIR, file)))
  );
  const films = shardPayloads.flatMap((payload) => (Array.isArray(payload) ? payload : [])).map(hydrateGeneratedFilm);
  const filmsBySlug = new Map(films.map((film) => [film.slug, film]));

  return normalizedSlugs.map((slug) => filmsBySlug.get(slug)).filter((film): film is FilmRecord => Boolean(film));
}

export async function readGeneratedHomepageSections(films: FilmRecord[]): Promise<WikiStreamHomepageSection[] | null> {
  const sections = await readJsonFile<GeneratedHomepageSection[]>(GENERATED_HOMEPAGE_SECTIONS_PATH);

  if (!Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  const filmsBySlug = new Map(films.map((film) => [film.slug, film]));

  return sections
    .map((section) => ({
      id: section.id,
      label: section.label,
      description: section.description,
      films: section.filmSlugs.map((slug) => filmsBySlug.get(slug)).filter((film): film is FilmRecord => Boolean(film))
    }))
    .filter((section) => section.films.length > 0);
}

export async function readGeneratedHomepageSectionsResolved(): Promise<WikiStreamHomepageSection[] | null> {
  const sections = await readJsonFile<GeneratedHomepageSection[]>(GENERATED_HOMEPAGE_SECTIONS_PATH);

  if (!Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  const slugs = Array.from(new Set(sections.flatMap((section) => section.filmSlugs)));
  const films = await readGeneratedCatalogueFilmsBySlugs(slugs);
  const filmsBySlug = new Map(films.map((film) => [film.slug, film]));

  return sections
    .map((section) => ({
      id: section.id,
      label: section.label,
      description: section.description,
      films: section.filmSlugs.map((slug) => filmsBySlug.get(slug)).filter((film): film is FilmRecord => Boolean(film))
    }))
    .filter((section) => section.films.length > 0);
}

export async function readGeneratedFilterIndex(): Promise<GeneratedFilterIndex | null> {
  return readJsonFile<GeneratedFilterIndex>(GENERATED_FILTER_INDEX_PATH);
}

export async function readGeneratedFilterLookup(): Promise<GeneratedFilterLookup | null> {
  return readJsonFile<GeneratedFilterLookup>(GENERATED_FILTER_LOOKUP_PATH);
}

export async function readGeneratedManifest(): Promise<GeneratedCatalogueManifest | null> {
  return readJsonFile<GeneratedCatalogueManifest>(GENERATED_MANIFEST_PATH);
}

export async function writeGeneratedRuntimeData({
  films,
  homepageSections,
  filterIndex,
  filterLookup,
  manifest
}: {
  films: GeneratedFilmLite[];
  homepageSections: GeneratedHomepageSection[];
  filterIndex: GeneratedFilterIndex;
  filterLookup: GeneratedFilterLookup;
  manifest: GeneratedCatalogueManifest;
}) {
  await mkdir(GENERATED_RUNTIME_DIR, { recursive: true });
  await mkdir(GENERATED_CATALOGUE_SHARDS_DIR, { recursive: true });

  const shardMaps = new Map<string, GeneratedFilmLite[]>();
  for (const film of films) {
    const firstCharacter = film.slug.trim().charAt(0).toLowerCase();
    const shardId = /^[a-z0-9]$/.test(firstCharacter) ? firstCharacter : "other";
    const current = shardMaps.get(shardId) ?? [];
    current.push(film);
    shardMaps.set(shardId, current);
  }

  const shards = Array.from(shardMaps.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([id, shardFilms]) => {
      const sortedFilms = [...shardFilms].sort((a, b) => a.slug.localeCompare(b.slug));

      if (sortedFilms.length <= MAX_FILMS_PER_SHARD) {
        return [
          {
            id,
            file: `catalogue-lite/${id}.json`,
            count: sortedFilms.length,
            films: sortedFilms
          }
        ];
      }

      const chunkCount = Math.ceil(sortedFilms.length / MAX_FILMS_PER_SHARD);

      return Array.from({ length: chunkCount }, (_, index) => {
        const start = index * MAX_FILMS_PER_SHARD;
        const chunkFilms = sortedFilms.slice(start, start + MAX_FILMS_PER_SHARD);
        const chunkId = `${id}-${String(index + 1).padStart(2, "0")}`;

        return {
          id: chunkId,
          file: `catalogue-lite/${chunkId}.json`,
          count: chunkFilms.length,
          films: chunkFilms
        };
      });
    });

  manifest.shards = shards.map(({ id, file, count }) => ({ id, file, count }));

  const shardFileNames = new Set(shards.map((shard) => path.basename(shard.file)));

  try {
    const existingFiles = await readdir(GENERATED_CATALOGUE_SHARDS_DIR, { withFileTypes: true });
    await Promise.all(
      existingFiles
        .filter((entry) => entry.isFile() && entry.name.endsWith(".json") && !shardFileNames.has(entry.name))
        .map((entry) => unlink(path.join(GENERATED_CATALOGUE_SHARDS_DIR, entry.name)).catch(() => {}))
    );
  } catch {}

  await Promise.all([
    ...shards.map((shard) => writeJsonFile(path.join(GENERATED_RUNTIME_DIR, shard.file), shard.films)),
    writeJsonFile(GENERATED_HOMEPAGE_SECTIONS_PATH, homepageSections),
    writeJsonFile(GENERATED_FILTER_INDEX_PATH, filterIndex),
    writeJsonFile(GENERATED_FILTER_LOOKUP_PATH, filterLookup),
    writeJsonFile(GENERATED_MANIFEST_PATH, manifest)
  ]);

  await unlink(GENERATED_CATALOGUE_LITE_PATH).catch(() => {});
}
