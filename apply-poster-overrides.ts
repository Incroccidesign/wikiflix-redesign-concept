import { posterOverrides } from "@/lib/poster-overrides";
import type { FilmRecord } from "@/lib/types";

type FilmWithPosterOverride = FilmRecord & {
  poster_url?: string;
  poster_source?: string;
  poster_source_url?: string;
  poster_license?: string;
  poster_attribution?: string;
  poster_needs_review?: boolean;
  rights_needs_manual_review?: boolean;
};

export function applyPosterOverrides<T extends FilmRecord>(movies: T[]): Array<T & FilmWithPosterOverride> {
  return movies.map((movie) => {
    const override = posterOverrides[movie.slug as keyof typeof posterOverrides];

    if (!override) {
      return movie as T & FilmWithPosterOverride;
    }

    return {
      ...movie,
      poster_url: override.poster_url,
      poster_source: override.poster_source,
      poster_source_url: override.poster_source_url,
      poster_license: override.poster_license,
      poster_attribution: override.poster_attribution,
      poster_needs_review: override.poster_needs_review,
      rights_needs_manual_review: true,
      commons: {
        ...movie.commons,
        posterUrl: override.poster_url ?? movie.commons.posterUrl,
        matched: true
      },
      quality: {
        ...movie.quality,
        hasImage: true
      },
      rights: {
        ...movie.rights,
        needsManualReview: true
      }
    };
  });
}
