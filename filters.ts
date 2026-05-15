import { getLocalizedText } from "@/lib/i18n";
import type { EditorialCategory, FilmRecord, RightsStatus, SoundType } from "@/lib/types";

export function getDecadeFromYear(year?: number | null): string {
  if (!year) {
    return "unknown";
  }

  return `${Math.floor(year / 10) * 10}s`;
}

export function calculateCompletenessScore(film: FilmRecord): number {
  const checks = [
    film.quality.hasVideo,
    film.quality.hasImage,
    film.quality.hasWikidata,
    film.quality.hasWikipediaExtract,
    Boolean(film.year),
    film.metadata.directors.length > 0,
    film.metadata.genres.length > 0,
    !film.rights.needsManualReview
  ];

  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function searchableText(film: FilmRecord) {
  const editorialCategoryLabels: Record<string, string> = {
    must_watch_cinema: "must watch cinema essential",
    silent_films: "silent films silent era",
    noir_crime_mystery: "noir crime mystery",
    horror_cult: "horror cult",
    adventure_frontier: "adventure frontier western",
    comedy_music_entertainment: "comedy music entertainment",
    martial_arts_action: "martial arts action",
    family_animation: "family animation",
    forgotten_gems: "forgotten gems"
  };

  return [
    getLocalizedText(film.title),
    film.originalTitle,
    film.description,
    film.wikipedia.title,
    film.metadata.directors.join(" "),
    film.metadata.cast.join(" "),
    film.year,
    film.decade,
    ...film.metadata.genres.map((genre) => getLocalizedText(genre)),
    ...film.metadata.countries.map((country) => getLocalizedText(country)),
    ...film.metadata.languages.map((language) => getLocalizedText(language)),
    ...film.editorialCategories.map((category) => editorialCategoryLabels[category] ?? category),
    ...(film.backendHints?.sectionLabels ?? []),
    ...(film.backendHints?.instanceLabels ?? []),
    film.playback.source,
    film.rights.status,
    film.sound.type
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function filmMatchesSearch(film: FilmRecord, query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return true;
  }

  return searchableText(film).includes(normalized);
}

export function filterByEditorialCategory(films: FilmRecord[], category?: EditorialCategory | "all") {
  if (!category || category === "all") {
    return films;
  }

  return films.filter((film) => film.editorialCategories.includes(category));
}

export function filterByDecade(films: FilmRecord[], decade?: string) {
  if (!decade || decade === "all") {
    return films;
  }

  return films.filter((film) => (film.decade ?? "unknown") === decade);
}

export function filterBySoundType(films: FilmRecord[], soundType?: SoundType | "all") {
  if (!soundType || soundType === "all") {
    return films;
  }

  return films.filter((film) => film.sound.type === soundType);
}

export function filterByRightsStatus(films: FilmRecord[], rightsStatus?: RightsStatus | "all") {
  if (!rightsStatus || rightsStatus === "all") {
    return films;
  }

  return films.filter((film) => film.rights.status === rightsStatus);
}
