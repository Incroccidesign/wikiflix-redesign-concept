import type { FilmRecord } from "@/lib/types";

function extractNumericQid(value?: string | null) {
  if (!value) {
    return null;
  }

  const match = value.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : null;
}

export function getFilmRouteSlug(film: FilmRecord) {
  const qid = extractNumericQid(film.wikidata.id);

  if (!qid) {
    return film.slug;
  }

  if (/(?:^|--)q\d+$/i.test(film.slug)) {
    return film.slug;
  }

  return `${film.slug}--q${qid}`;
}

export function getFilmHref(film: FilmRecord) {
  return `/film/${getFilmRouteSlug(film)}`;
}
