import type { FilmRecord } from "@/lib/types";

export const FILM_VIEW_HISTORY_STORAGE_KEY = "wikiflix:film-view-stats";
export const FILM_VIEW_HISTORY_UPDATED_EVENT = "wikiflix:film-view-stats-updated";

export type FilmViewStats = Record<
  string,
  {
    count: number;
    lastViewedAt: number;
  }
>;

function isValidStat(value: unknown): value is { count: number; lastViewedAt: number } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as { count?: unknown; lastViewedAt?: unknown };
  return typeof candidate.count === "number" && Number.isFinite(candidate.count) && typeof candidate.lastViewedAt === "number" && Number.isFinite(candidate.lastViewedAt);
}

function sanitizeFilmViewStats(value: unknown): FilmViewStats {
  if (!value || typeof value !== "object") {
    return {};
  }

  return Object.entries(value as Record<string, unknown>).reduce<FilmViewStats>((stats, [slug, entry]) => {
    if (!slug || !isValidStat(entry)) {
      return stats;
    }

    const count = Math.max(0, Math.floor(entry.count));
    const lastViewedAt = Math.max(0, Math.floor(entry.lastViewedAt));

    if (count === 0) {
      return stats;
    }

    stats[slug] = { count, lastViewedAt };
    return stats;
  }, {});
}

export function readFilmViewStats(): FilmViewStats {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(FILM_VIEW_HISTORY_STORAGE_KEY);

    if (!raw) {
      return {};
    }

    return sanitizeFilmViewStats(JSON.parse(raw));
  } catch {
    return {};
  }
}

function writeFilmViewStats(stats: FilmViewStats) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(FILM_VIEW_HISTORY_STORAGE_KEY, JSON.stringify(stats));
  window.dispatchEvent(new CustomEvent(FILM_VIEW_HISTORY_UPDATED_EVENT));
}

export function recordFilmView(slug: string) {
  if (typeof window === "undefined" || !slug) {
    return;
  }

  const stats = readFilmViewStats();
  const current = stats[slug];

  writeFilmViewStats({
    ...stats,
    [slug]: {
      count: (current?.count ?? 0) + 1,
      lastViewedAt: Date.now()
    }
  });
}

export function getMostViewedFilms(films: FilmRecord[], stats: FilmViewStats, limit = 12): FilmRecord[] {
  return [...films]
    .filter((film) => Boolean(film.slug && film.title?.en && film.year && stats[film.slug]?.count))
    .sort((left, right) => {
      const leftStats = stats[left.slug];
      const rightStats = stats[right.slug];

      if (!leftStats && !rightStats) return 0;
      if (!leftStats) return 1;
      if (!rightStats) return -1;

      if (rightStats.count !== leftStats.count) {
        return rightStats.count - leftStats.count;
      }

      if (rightStats.lastViewedAt !== leftStats.lastViewedAt) {
        return rightStats.lastViewedAt - leftStats.lastViewedAt;
      }

      return left.title.en.localeCompare(right.title.en);
    })
    .slice(0, limit);
}
