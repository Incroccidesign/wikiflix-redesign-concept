export const posterOverrides = {
  "a-trip-to-the-moon": {
    poster_url: "/posters/a-trip-to-the-moon.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "battleship-potemkin": {
    poster_url: "/posters/battleship-potemkin.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "big-buck-bunny": {
    poster_url: "/posters/big-buck-bunny.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "calendar-girl": {
    poster_url: "/posters/calendar-girl.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "death-machines": {
    poster_url: "/posters/death-machines.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "deep-red": {
    poster_url: "/posters/deep-red.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  dixiana: {
    poster_url: "/posters/dixiana.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "hi-de-ho": {
    poster_url: "/posters/hi-de-ho.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "last-of-the-mohicans": {
    poster_url: "/posters/last-of-the-mohicans.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  metropolis: {
    poster_url: "/posters/metropolis.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "night-of-the-living-dead": {
    poster_url: "/posters/night-of-the-living-dead.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  nosferatu: {
    poster_url: "/posters/nosferatu.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "steamboat-willie": {
    poster_url: "/posters/steamboat-willie.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "the-cabinet-of-dr-caligari": {
    poster_url: "/posters/the-cabinet-of-dr-caligari.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  },
  "the-great-train-robbery": {
    poster_url: "/posters/the-great-train-robbery.webp",
    poster_source: "local_curated_asset",
    poster_source_url: "",
    poster_license: "",
    poster_attribution: "",
    poster_needs_review: true,
    rights_needs_manual_review: true
  }
} as const;

export type PosterOverride = (typeof posterOverrides)[keyof typeof posterOverrides];
