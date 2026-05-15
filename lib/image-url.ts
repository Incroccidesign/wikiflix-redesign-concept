import type { FilmRecord } from "@/lib/types";

export function normalizeImageUrl(value: unknown): string {
  if (typeof value !== "string") {
    return "";
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return "";
  }

  if (trimmed.startsWith("/")) {
    return trimmed;
  }

  if (trimmed.startsWith("//")) {
    return `https:${trimmed}`;
  }

  if (trimmed.startsWith("http://")) {
    return `https://${trimmed.slice("http://".length)}`;
  }

  return trimmed;
}

export function getFilmCardImageUrl(film: FilmRecord): string {
  const filmLike = film as FilmRecord & Record<string, unknown>;
  const internetArchiveThumbnail =
    film.internetArchive.itemId !== "publicmovies212" ? film.internetArchive.thumbnailUrl : null;

  const candidates = [
    film.backendHints?.cardImageUrl,
    filmLike.poster_url,
    filmLike.posterUrl,
    filmLike.image_url,
    filmLike.imageUrl,
    filmLike.image,
    filmLike.wikipedia_thumbnail,
    filmLike.wikipediaThumbnail,
    filmLike.commons_image,
    filmLike.commonsImage,
    filmLike.commons_image_url,
    film.commons.posterUrl,
    film.commons.imageUrl,
    filmLike.thumbnail_url,
    filmLike.thumbnailUrl,
    filmLike.thumbnail,
    filmLike.source_thumbnail_url,
    filmLike.sourceThumbnailUrl,
    filmLike.archive_thumbnail,
    filmLike.archiveThumbnail,
    filmLike.ia_thumbnail_url,
    filmLike.iaThumbnailUrl,
    internetArchiveThumbnail
  ];

  for (const candidate of candidates) {
    const normalized = normalizeImageUrl(candidate);

    if (normalized) {
      return normalized;
    }
  }

  return "";
}
