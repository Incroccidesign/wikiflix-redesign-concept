import type { SourcePlatform } from "@/lib/source-link-parser";

export type PlatformPresenceStatus = "found" | "missing";

export type CandidateFilm = {
  minutes: number;
  platformStatus: Record<SourcePlatform, PlatformPresenceStatus>;
  sites: number;
  title: string;
  wikidataId?: string;
  wikipediaUrl?: string;
  year: number;
};

export function buildSourceSearchUrl(source: SourcePlatform, title: string, year: number) {
  const query = `${title} ${year}`;

  switch (source) {
    case "internet_archive":
      return `https://archive.org/search?query=${encodeURIComponent(query)}`;
    case "commons":
      return `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(`${query} film`)}`;
    case "youtube":
      return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${query} film`)}`;
    default:
      return "";
  }
}

export function buildWikipediaSearchUrl(title: string, year: number) {
  return `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(`${title} ${year} film`)}`;
}

export function buildWikidataItemUrl(id: string) {
  return `https://www.wikidata.org/wiki/${id}`;
}

export function buildWikidataSearchUrl(title: string, year: number) {
  return `https://www.wikidata.org/w/index.php?search=${encodeURIComponent(`${title} ${year}`)}`;
}

export function getCandidateWikidataHref(film: CandidateFilm) {
  return film.wikidataId ? buildWikidataItemUrl(film.wikidataId) : buildWikidataSearchUrl(film.title, film.year);
}

export function getCandidateWikipediaHref(film: CandidateFilm) {
  return film.wikipediaUrl ?? buildWikipediaSearchUrl(film.title, film.year);
}
