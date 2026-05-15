import type { CandidateFilm, PlatformPresenceStatus } from "@/lib/add-films-workflow";
import { getDisplayDurationMinutes } from "@/lib/duration";
import type { FilmRecord, LocalizedString, PersonCredit, VideoSource } from "@/lib/types";
import type { WikiStreamCandidateItem } from "@/lib/wikistream-types";
import type {
  WikiStreamEntry,
  WikiStreamFile,
  WikiStreamMainPageData,
  WikiStreamRankedEntry,
  WikiStreamSectionEntry
} from "@/lib/wikistream-types";

export type WikiStreamHomepageSection = {
  id: string;
  label: string;
  description: string;
  films: FilmRecord[];
};

const METADATA_SECTION_PROPERTIES = {
  instanceOf: 31,
  genres: 136,
  countries: 495,
  languages: 364
} as const;

function uniqueStrings(values: string[]) {
  return Array.from(new Set(values.map((value) => value.trim()).filter(Boolean)));
}

function mergeBackendHintLabels(current: string[] | undefined, nextLabel: string) {
  return uniqueStrings([...(current ?? []), nextLabel]);
}

function enrichMetadataFromInstanceLabel(film: FilmRecord, sectionTitle: string) {
  const normalizedTitle = sectionTitle.toLowerCase();

  if (
    normalizedTitle.includes("documentary") ||
    normalizedTitle.includes("experimental") ||
    normalizedTitle.includes("avant-garde") ||
    normalizedTitle.includes("surreal") ||
    normalizedTitle.includes("animation")
  ) {
    film.metadata.genres = uniqueLocalizedStrings([...film.metadata.genres, { en: sectionTitle }]);
  }
}

function mapResultCountToStatus(resultCount?: number | null): PlatformPresenceStatus {
  return typeof resultCount === "number" && resultCount > 0 ? "found" : "missing";
}

export function mapWikiStreamCandidateToCandidateFilm(item: WikiStreamCandidateItem): CandidateFilm {
  return {
    title: item.title,
    year: item.year ?? 0,
    minutes: item.minutes ?? 0,
    sites: item.sites,
    wikidataId: `Q${item.q}`,
    platformStatus: {
      internet_archive: mapResultCountToStatus(item.ia_results),
      commons: mapResultCountToStatus(item.commons_results),
      youtube: "missing"
    }
  };
}

function buildWikidataUrl(q: number) {
  return `https://www.wikidata.org/wiki/Q${q}`;
}

function buildWikipediaUrl(title: string) {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
}

function buildCommonsFilePageUrl(fileName: string) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName.replace(/ /g, "_"))}`;
}

function buildCommonsFilePathUrl(fileName: string) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName.replace(/ /g, "_"))}`;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function buildWikiStreamSlug(q: number, title: string) {
  const base = slugify(title) || "film";
  return `${base}--q${q}`;
}

function uniqueLocalizedStrings(values: LocalizedString[]) {
  const seen = new Set<string>();
  const result: LocalizedString[] = [];

  for (const value of values) {
    const key = value.en.trim().toLowerCase();
    if (!key || seen.has(key)) {
      continue;
    }
    seen.add(key);
    result.push(value);
  }

  return result;
}

function normalizeWikiStreamFiles(files: unknown): WikiStreamFile[] {
  if (Array.isArray(files)) {
    return files.filter(
      (file): file is WikiStreamFile =>
        Boolean(file) &&
        typeof file === "object" &&
        typeof (file as WikiStreamFile).property === "number" &&
        typeof (file as WikiStreamFile).key === "string"
    );
  }

  if (files && typeof files === "object") {
    return Object.values(files).filter(
      (file): file is WikiStreamFile =>
        Boolean(file) &&
        typeof file === "object" &&
        typeof (file as WikiStreamFile).property === "number" &&
        typeof (file as WikiStreamFile).key === "string"
    );
  }

  return [];
}

function mapFileToVideoSource(file: WikiStreamFile): VideoSource {
  switch (file.property) {
    case 10:
      return {
        id: `commons-${file.key}`,
        provider: "wikimedia_commons",
        label: "Wikimedia Commons",
        href: buildCommonsFilePageUrl(file.key),
        embedUrl: `${buildCommonsFilePageUrl(file.key)}?embedplayer=yes`,
        isPrimary: false
      };
    case 724:
      return {
        id: `internet-archive-${file.key}`,
        provider: "internet_archive",
        label: "Internet Archive",
        href: `https://archive.org/details/${encodeURIComponent(file.key)}`,
        embedUrl: `https://archive.org/embed/${encodeURIComponent(file.key)}`,
        isPrimary: false
      };
    case 1651:
      return {
        id: `youtube-${file.key}`,
        provider: "youtube",
        label: "YouTube",
        href: `https://www.youtube.com/watch?v=${encodeURIComponent(file.key)}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(file.key)}`,
        isPrimary: false
      };
    case 4015:
      return {
        id: `vimeo-${file.key}`,
        provider: "other",
        label: "Vimeo",
        href: `https://vimeo.com/${encodeURIComponent(file.key)}`,
        embedUrl: `https://player.vimeo.com/video/${encodeURIComponent(file.key)}`,
        isPrimary: false
      };
    case 11731:
      return {
        id: `dailymotion-${file.key}`,
        provider: "other",
        label: "Dailymotion",
        href: `https://www.dailymotion.com/video/${encodeURIComponent(file.key)}`,
        isPrimary: false
      };
    default:
      return {
        id: `source-${file.property}-${file.key}`,
        provider: "other",
        label: `Source P${file.property}`,
        href: buildWikidataUrl(file.property),
        isPrimary: false
      };
  }
}

function buildVideoSources(files: WikiStreamFile[]) {
  const mapped = files.map(mapFileToVideoSource);
  const primaryIndex = mapped.findIndex((source, index) => {
    const property = files[index]?.property;
    return property === 724 || property === 1651 || property === 10;
  });

  return mapped.map((source, index) => ({
    ...source,
    isPrimary: index === (primaryIndex >= 0 ? primaryIndex : 0)
  }));
}

function mapPeopleBucket(
  people: Record<string, Record<string, { q: number; label?: string; image?: string | null }>> | undefined,
  property: string
): PersonCredit[] {
  const bucket = people?.[property];
  if (!bucket) {
    return [];
  }

  return Object.values(bucket).map((person) => ({
    name: person.label ?? `Q${person.q}`,
    wikidataId: `Q${person.q}`,
    wikipediaUrl: buildWikipediaUrl(person.label ?? `Q${person.q}`),
    imageUrl: person.image ? buildCommonsFilePathUrl(person.image) : null
  }));
}

export function mergeFilmRecordWithWikiStreamEntry(baseFilm: FilmRecord, entry: WikiStreamEntry): FilmRecord {
  const wikidataId = `Q${entry.q}`;
  const title = entry.title?.trim() || baseFilm.title.en;
  const year = entry.year ?? baseFilm.year;
  const durationMinutes = entry.minutes ?? baseFilm.durationMinutes;
  const displayDurationMinutes = getDisplayDurationMinutes({
    slug: baseFilm.slug,
    durationMinutes
  });
  const entryFiles = normalizeWikiStreamFiles(entry.entry_files ?? entry.files);
  const videoSources = entryFiles.length > 0 ? buildVideoSources(entryFiles) : baseFilm.videoSources;
  const sourceLinks = {
    ...baseFilm.sourceLinks
  };

  for (const file of entryFiles) {
    if (file.property === 724) {
      sourceLinks.internetArchive = `https://archive.org/details/${encodeURIComponent(file.key)}`;
    }
    if (file.property === 10) {
      sourceLinks.commons = buildCommonsFilePageUrl(file.key);
      sourceLinks.wikimediaCommons = buildCommonsFilePageUrl(file.key);
      sourceLinks.commonsVideo = `${buildCommonsFilePageUrl(file.key)}?embedplayer=yes`;
    }
    if (file.property === 1651) {
      sourceLinks.youtube = `https://www.youtube.com/watch?v=${encodeURIComponent(file.key)}`;
    }
  }

  const internetArchiveKey = entryFiles.find((file) => file.property === 724)?.key;
  const commonsImageFile = entry.image || baseFilm.commons.imageUrl || baseFilm.commons.posterUrl;
  const directors = mapPeopleBucket(entry.people, "P57");
  const cast = mapPeopleBucket(entry.people, "P161");

  return {
    ...baseFilm,
    title: {
      ...baseFilm.title,
      en: title
    },
    year,
    decade: year ? `${Math.floor(year / 10) * 10}s` : baseFilm.decade,
    durationMinutes,
    displayDurationMinutes,
    wikidata: {
      id: wikidataId,
      url: buildWikidataUrl(entry.q),
      matched: true
    },
    wikipedia: {
      ...baseFilm.wikipedia,
      title: baseFilm.wikipedia.title ?? title,
      urls: {
        ...baseFilm.wikipedia.urls,
        en: baseFilm.wikipedia.urls?.en ?? buildWikipediaUrl(title)
      }
    },
    commons: {
      ...baseFilm.commons,
      imageUrl:
        typeof commonsImageFile === "string" && commonsImageFile.startsWith("http")
          ? commonsImageFile
          : typeof commonsImageFile === "string" && commonsImageFile.length > 0
            ? buildCommonsFilePathUrl(commonsImageFile)
            : baseFilm.commons.imageUrl,
      filePageUrl:
        typeof commonsImageFile === "string" && commonsImageFile.length > 0 && !commonsImageFile.startsWith("http")
          ? buildCommonsFilePageUrl(commonsImageFile)
          : baseFilm.commons.filePageUrl,
      matched: Boolean(commonsImageFile) || baseFilm.commons.matched
    },
    internetArchive: internetArchiveKey
      ? {
          itemId: internetArchiveKey,
          fileName: baseFilm.internetArchive.fileName,
          sourceUrl: `https://archive.org/details/${encodeURIComponent(internetArchiveKey)}`,
          embedUrl: `https://archive.org/embed/${encodeURIComponent(internetArchiveKey)}`,
          directFileUrl: baseFilm.internetArchive.directFileUrl,
          thumbnailUrl: baseFilm.internetArchive.thumbnailUrl,
          format: baseFilm.internetArchive.format
        }
      : baseFilm.internetArchive,
    people: {
      directors: directors.length > 0 ? directors : baseFilm.people.directors,
      cast: cast.length > 0 ? cast : baseFilm.people.cast
    },
    metadata: {
      ...baseFilm.metadata,
      directors: directors.length > 0 ? directors.map((person) => person.name) : baseFilm.metadata.directors,
      cast: cast.length > 0 ? cast.map((person) => person.name) : baseFilm.metadata.cast
    },
    playback: {
      playable: videoSources.length > 0,
      source: videoSources[0]?.provider === "internet_archive" ? "internet_archive" : "internet_archive"
    },
    videoSources,
    sound:
      typeof entry.is_silent === "number"
        ? {
            type: entry.is_silent > 0 ? "silent" : baseFilm.sound.type,
            label: entry.is_silent > 0 ? "Silent film" : baseFilm.sound.label,
            needsVerification: entry.is_silent <= 0
          }
        : baseFilm.sound,
    quality: {
      ...baseFilm.quality,
      hasVideo: videoSources.length > 0,
      hasWikidata: true,
      hasImage: Boolean(commonsImageFile) || baseFilm.quality.hasImage
    },
    sourceLinks,
    backendHints: baseFilm.backendHints
  };
}

function getSectionMeta(section: { title?: string; title_key?: string }) {
  const titleKey = section.title_key ?? "";
  const title = section.title ?? "";

  if (titleKey === "recently_edited") {
    return {
      id: "recently_added",
      label: "Recently added",
      description: "The latest films added to the current WikiFlix catalogue dataset."
    };
  }

  if (titleKey === "highly_ranked") {
    return {
      id: "highly_ranked",
      label: "Highly ranked",
      description: "Landmark titles and widely recognized entry points into the current WikiFlix catalogue."
    };
  }

  if (titleKey === "popular_entries") {
    return {
      id: "most-viewed",
      label: "Most viewed",
      description: "The films users are opening and exploring the most."
    };
  }

  if (title.toLowerCase() === "female directors") {
    return {
      id: "female-directors",
      label: "Female directors",
      description: "An editorial pathway through films directed or co-directed by women in the current catalogue."
    };
  }

  return {
    id: slugify(title || titleKey || "section"),
    label: title || titleKey || "Section",
    description: `Films connected through ${title || titleKey || "this section"}.`
  };
}

export function mapWikiStreamEntryToFilmRecord(entry: WikiStreamEntry | WikiStreamRankedEntry): FilmRecord {
  const title = entry.title?.trim() || `Q${entry.q}`;
  const year = entry.year ?? null;
  const durationMinutes = entry.minutes ?? null;
  const displayDurationMinutes = getDisplayDurationMinutes({
    slug: null,
    durationMinutes
  });
  const files = normalizeWikiStreamFiles((entry as WikiStreamEntry).entry_files ?? entry.files);
  const videoSources = buildVideoSources(files);
  const internetArchiveKey = files.find((file) => file.property === 724)?.key;
  const commonsFile = typeof entry.image === "string" && entry.image.length > 0 ? entry.image : null;
  const soundType =
    typeof entry.is_silent === "number"
      ? entry.is_silent > 0
        ? "silent"
        : "sound"
      : "unknown";

  return {
    id: `wikistream-${entry.q}`,
    slug: buildWikiStreamSlug(entry.q, title),
    title: { en: title },
    originalTitle: null,
    year,
    decade: year ? `${Math.floor(year / 10) * 10}s` : null,
    releaseDate: null,
    durationMinutes,
    displayDurationMinutes,
    description: null,
    editorialCategories: [],
    sound: {
      type: soundType,
      label: soundType === "silent" ? "Silent film" : soundType === "sound" ? "Sound film" : null,
      needsVerification: soundType === "unknown"
    },
    wikidata: {
      id: `Q${entry.q}`,
      url: buildWikidataUrl(entry.q),
      matched: true
    },
    wikipedia: {
      title,
      urls: { en: buildWikipediaUrl(title) },
      extracts: null,
      matched: true
    },
    commons: {
      imageUrl: commonsFile ? buildCommonsFilePathUrl(commonsFile) : null,
      posterUrl: null,
      filePageUrl: commonsFile ? buildCommonsFilePageUrl(commonsFile) : null,
      licenseLabel: null,
      attribution: null,
      matched: Boolean(commonsFile)
    },
    internetArchive: {
      itemId: internetArchiveKey ?? "",
      fileName: "",
      sourceUrl: internetArchiveKey ? `https://archive.org/details/${encodeURIComponent(internetArchiveKey)}` : "",
      embedUrl: internetArchiveKey ? `https://archive.org/embed/${encodeURIComponent(internetArchiveKey)}` : "",
      directFileUrl: "",
      thumbnailUrl: null,
      format: ""
    },
    metadata: {
      genres: [],
      languages: [],
      countries: [],
      directors: [],
      cast: []
    },
    people: {
      directors: [],
      cast: []
    },
    playback: {
      playable: videoSources.length > 0,
      source: "internet_archive"
    },
    videoSources,
    rights: {
      status: "claimed_public_domain",
      label: "Claimed public domain",
      source: "wikidata",
      note: "Imported from the current WikiFlix backend. Rights status should still be reviewed before reuse.",
      needsManualReview: true
    },
    quality: {
      hasVideo: videoSources.length > 0,
      hasWikidata: true,
      hasWikipediaExtract: false,
      hasImage: Boolean(commonsFile),
      hasRightsClaim: true,
      completenessScore: 0,
      warnings: []
    },
    sourceLinks: {
      internetArchive: internetArchiveKey ? `https://archive.org/details/${encodeURIComponent(internetArchiveKey)}` : "",
      wikidata: buildWikidataUrl(entry.q),
      wikipedia: buildWikipediaUrl(title),
      commons: commonsFile ? buildCommonsFilePageUrl(commonsFile) : undefined,
      youtube: files.find((file) => file.property === 1651)?.key
        ? `https://www.youtube.com/watch?v=${encodeURIComponent(files.find((file) => file.property === 1651)!.key)}`
        : undefined
    },
    backendHints: {
      sectionLabels: [],
      instanceLabels: []
    }
  };
}

export function mapWikiStreamMainPageToHomepageSections(
  mainPageData: WikiStreamMainPageData,
  baseFilms: FilmRecord[]
): WikiStreamHomepageSection[] {
  const filmsByQid = new Map(
    baseFilms
      .filter((film) => film.wikidata.id)
      .map((film) => [film.wikidata.id as string, film])
  );

  return mainPageData.sections
    .map((section) => {
      const meta = getSectionMeta(section);
      const films = section.entries
        .map((entry) => {
          const qid = `Q${entry.q}`;
          const baseFilm = filmsByQid.get(qid);
          return baseFilm ? mergeFilmRecordWithWikiStreamEntry(baseFilm, entry) : mapWikiStreamEntryToFilmRecord(entry);
        })
        .filter((film) => Boolean(film.slug && film.title.en));

      return {
        ...meta,
        films
      };
    })
    .filter((section) => section.films.length > 0);
}

export function mapWikiStreamEntriesToFilms(
  entries: Array<WikiStreamEntry | WikiStreamRankedEntry>,
  baseFilms: FilmRecord[]
): FilmRecord[] {
  const filmsByQid = new Map(
    baseFilms
      .filter((film) => film.wikidata.id)
      .map((film) => [film.wikidata.id as string, film])
  );
  const seen = new Set<string>();
  const mappedFilms: FilmRecord[] = [];

  for (const entry of entries) {
    const qid = `Q${entry.q}`;
    if (seen.has(qid)) {
      continue;
    }

    seen.add(qid);
    const baseFilm = filmsByQid.get(qid);
    mappedFilms.push(baseFilm ? mergeFilmRecordWithWikiStreamEntry(baseFilm, entry as WikiStreamEntry) : mapWikiStreamEntryToFilmRecord(entry));
  }

  return mappedFilms;
}

export function mergeFilmsWithHomepageSections(
  baseFilms: FilmRecord[],
  homepageSections: WikiStreamHomepageSection[]
): FilmRecord[] {
  const filmsByKey = new Map<string, FilmRecord>();

  for (const film of baseFilms) {
    const key = film.wikidata.id ?? `slug:${film.slug}`;
    filmsByKey.set(key, film);
  }

  for (const section of homepageSections) {
    for (const film of section.films) {
      const key = film.wikidata.id ?? `slug:${film.slug}`;
      if (!filmsByKey.has(key)) {
        filmsByKey.set(key, film);
      }
    }
  }

  return Array.from(filmsByKey.values());
}

export function mergeFilmsWithMetadataSections(
  baseFilms: FilmRecord[],
  metadataSections: WikiStreamSectionEntry[]
): FilmRecord[] {
  const filmsByQid = new Map(
    baseFilms
      .filter((film) => film.wikidata.id)
      .map((film) => [film.wikidata.id as string, film])
  );

  for (const section of metadataSections) {
    const sectionTitle = section.title?.trim();
    const property = Number(section.prop);

    if (!sectionTitle) {
      continue;
    }

    for (const entry of section.entries) {
      const qid = `Q${entry.q}`;
      const film = filmsByQid.get(qid);

      if (!film) {
        continue;
      }

      film.backendHints = {
        sectionLabels: mergeBackendHintLabels(film.backendHints?.sectionLabels, sectionTitle),
        instanceLabels:
          property === METADATA_SECTION_PROPERTIES.instanceOf
            ? mergeBackendHintLabels(film.backendHints?.instanceLabels, sectionTitle)
            : film.backendHints?.instanceLabels ?? []
      };

      if (property === METADATA_SECTION_PROPERTIES.genres) {
        film.metadata.genres = uniqueLocalizedStrings([...film.metadata.genres, { en: sectionTitle }]);
      }

      if (property === METADATA_SECTION_PROPERTIES.countries) {
        film.metadata.countries = uniqueLocalizedStrings([...film.metadata.countries, { en: sectionTitle }]);
      }

      if (property === METADATA_SECTION_PROPERTIES.languages) {
        film.metadata.languages = uniqueLocalizedStrings([...film.metadata.languages, { en: sectionTitle }]);
      }

      if (property === METADATA_SECTION_PROPERTIES.instanceOf) {
        enrichMetadataFromInstanceLabel(film, sectionTitle);
      }
    }
  }

  return baseFilms;
}

export function mergeFilmsWithWikiStreamAllData(baseFilms: FilmRecord[], allData: WikiStreamMainPageData): FilmRecord[] {
  const filmsByQid = new Map<string, FilmRecord>();

  for (const film of baseFilms) {
    const qid = film.wikidata.id;
    if (qid) {
      filmsByQid.set(qid, film);
    } else {
      filmsByQid.set(`slug:${film.slug}`, film);
    }
  }

  for (const section of allData.sections) {
    const sectionTitle = section.title?.trim();
    const prop = Number(section.prop);

    for (const entry of section.entries) {
      const qid = `Q${entry.q}`;
      const existing = filmsByQid.get(qid);
      const merged = existing ? mergeFilmRecordWithWikiStreamEntry(existing, entry) : mapWikiStreamEntryToFilmRecord(entry);

      if (prop === METADATA_SECTION_PROPERTIES.genres && sectionTitle) {
        merged.metadata.genres = uniqueLocalizedStrings([...merged.metadata.genres, { en: sectionTitle }]);
      }

      if (prop === METADATA_SECTION_PROPERTIES.countries && sectionTitle) {
        merged.metadata.countries = uniqueLocalizedStrings([...merged.metadata.countries, { en: sectionTitle }]);
      }

      if (prop === METADATA_SECTION_PROPERTIES.languages && sectionTitle) {
        merged.metadata.languages = uniqueLocalizedStrings([...merged.metadata.languages, { en: sectionTitle }]);
      }

      filmsByQid.set(qid, merged);
    }
  }

  return Array.from(filmsByQid.values());
}
