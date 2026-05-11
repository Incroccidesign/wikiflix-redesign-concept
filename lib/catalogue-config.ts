import { getLocalizedText } from "@/lib/i18n";
import type { FilmRecord, SoundType } from "@/lib/types";

export type GenreFilter =
  | "all"
  | "crime-noir"
  | "horror"
  | "adventure"
  | "comedy"
  | "musical"
  | "action"
  | "drama"
  | "science-fiction"
  | "fantasy"
  | "documentary"
  | "experimental";

export type TechniqueFilter =
  | "all"
  | "animation"
  | "stop-motion"
  | "cutout-animation"
  | "silhouette-animation"
  | "live-action"
  | "documentary-footage"
  | "archival-footage";

export type FormatFilter =
  | "all"
  | "feature-film"
  | "short-film"
  | "serial"
  | "documentary"
  | "animation-short"
  | "experimental-short";

export type SoundFilter = SoundType | "all" | "silent_films";

export type Option<Value extends string = string> = {
  value: Value;
  label: string;
};

export type IndexedFilm = {
  film: FilmRecord;
  genres: string[];
  techniques: string[];
  countries: string[];
  languages: string[];
  formats: string[];
  era: string;
};

export type SectionDefinition = {
  id: string;
  label: string;
  description: string;
  getFilms: (indexedFilms: IndexedFilm[]) => FilmRecord[];
};

export type MovementCollection = {
  id: string;
  title: string;
  description: string;
  slugs: string[];
};

export type NavigationItem = {
  value: string;
  label: string;
  count: number;
  imageUrl?: string;
};

export const DECADE_NAVIGATION_IMAGES: Record<string, string> = {
  "1880s": "/navigation/decades/1880s.png",
  "1900s": "/navigation/decades/1900s.png",
  "1910s": "/navigation/decades/1910s.png",
  "1920s": "/navigation/decades/1920s.png",
  "1930s": "/navigation/decades/1930s.png",
  "1940s": "/navigation/decades/1940s.png",
  "1950s": "/navigation/decades/1950s.png"
};

export const PLACE_NAVIGATION_IMAGES: Record<string, string> = {
  Australia: "/navigation/places/australia.png",
  Canada: "/navigation/places/canada.png",
  France: "/navigation/places/france.png",
  Germany: "/navigation/places/germany.png",
  Italy: "/navigation/places/italy.png",
  Japan: "/navigation/places/japan.png",
  Netherlands: "/navigation/places/netherlands.png",
  Russia: "/navigation/places/russia.png",
  "Soviet Union": "/navigation/places/soviet-union.png",
  "United Kingdom": "/navigation/places/united-kingdom.png",
  "United States": "/navigation/places/united-states.png"
};

export const MOVEMENT_NAVIGATION_IMAGES: Record<string, string> = {
  "absolute-film": "/navigation/movements/absolute-film.png",
  "avant-garde": "/navigation/movements/avant-garde.png",
  "experimental-film": "/navigation/movements/experimental-film.png",
  "surrealist-cinema": "/navigation/movements/surrealist-cinema.png",
  "cinema-pur": "/navigation/movements/cinema-pur.png"
};

export const genreDefinitions: Array<Option<Exclude<GenreFilter, "all">>> = [
  { value: "crime-noir", label: "Crime & Noir" },
  { value: "horror", label: "Horror" },
  { value: "adventure", label: "Adventure" },
  { value: "comedy", label: "Comedy" },
  { value: "musical", label: "Musical" },
  { value: "action", label: "Action" },
  { value: "drama", label: "Drama" },
  { value: "science-fiction", label: "Science Fiction" },
  { value: "fantasy", label: "Fantasy" },
  { value: "documentary", label: "Documentary" },
  { value: "experimental", label: "Experimental" }
];

export const techniqueDefinitions: Array<Option<Exclude<TechniqueFilter, "all">>> = [
  { value: "animation", label: "Animation" },
  { value: "stop-motion", label: "Stop-motion" },
  { value: "cutout-animation", label: "Cutout animation" },
  { value: "silhouette-animation", label: "Silhouette animation" },
  { value: "live-action", label: "Live action" },
  { value: "documentary-footage", label: "Documentary footage" },
  { value: "archival-footage", label: "Archival footage" }
];

export const soundOptions: Array<Option<SoundFilter>> = [
  { value: "all", label: "All sound types" },
  { value: "silent_films", label: "Silent films" },
  { value: "sound", label: "Sound films" },
  { value: "part_talkie", label: "Part-talkie" },
  { value: "unknown", label: "Unknown" }
];

export const formatDefinitions: Array<Option<Exclude<FormatFilter, "all">>> = [
  { value: "feature-film", label: "Feature film" },
  { value: "short-film", label: "Short film" },
  { value: "serial", label: "Serial" },
  { value: "documentary", label: "Documentary" },
  { value: "animation-short", label: "Animation short" },
  { value: "experimental-short", label: "Experimental short" }
];

export const MOVEMENT_COLLECTIONS: MovementCollection[] = [
  {
    id: "avant-garde",
    title: "Avant-garde",
    description: "Radical forms, visual experimentation and alternative cinematic languages.",
    slugs: ["un-chien-andalou", "emak-bakia", "the-glass-harmonica", "gumbasia"]
  },
  {
    id: "experimental-film",
    title: "Experimental Film",
    description: "Films that test the boundaries of narrative, image, editing and form.",
    slugs: [
      "un-chien-andalou",
      "emak-bakia",
      "the-glass-harmonica",
      "gumbasia",
      "sita-sings-the-blues",
      "belladonna-of-sadness"
    ]
  },
  {
    id: "surrealist-cinema",
    title: "Surrealist Cinema",
    description: "Dream logic, unconscious imagery and anti-narrative structures.",
    slugs: ["un-chien-andalou", "emak-bakia"]
  },
  {
    id: "cinema-pur",
    title: "CinÃ©ma Pur",
    description: "A focus on rhythm, abstraction and the visual qualities specific to cinema.",
    slugs: ["emak-bakia"]
  },
  {
    id: "absolute-film",
    title: "Absolute Film",
    description: "Abstract cinema built through rhythm, shape, movement and visual composition.",
    slugs: ["gumbasia", "the-glass-harmonica"]
  },
  {
    id: "city-symphony-film",
    title: "City Symphony Film",
    description: "Urban modernity, rhythm and everyday life represented through cinematic montage.",
    slugs: []
  }
];

export const MOST_VIEWED_COLLECTION = {
  id: "most-viewed",
  title: "Most viewed",
  description: "The films users are opening and exploring the most.",
  slugs: [
    "metropolis",
    "nosferatu",
    "the-cabinet-of-dr-caligari",
    "a-trip-to-the-moon",
    "night-of-the-living-dead",
    "steamboat-willie",
    "big-buck-bunny",
    "un-chien-andalou",
    "battleship-potemkin",
    "the-great-train-robbery"
  ]
} as const;

export const FEMALE_DIRECTORS_COLLECTION = {
  id: "female-directors",
  title: "Female directors",
  description: "An editorial pathway through films directed or co-directed by women in the current catalogue.",
  slugs: [
    "la-souriante-madame-beudet",
    "the-hitch-hiker",
    "the-bigamist",
    "sita-sings-the-blues",
    "assunta-spina",
    "mabel-s-strange-predicament",
    "mabel-s-busy-day",
    "caught-in-a-cabaret",
    "mabel-at-the-wheel"
  ]
} as const;

export const ESSENTIAL_CINEMA_SLUGS = [
  "metropolis",
  "the-cabinet-of-dr-caligari",
  "l-inferno",
  "a-trip-to-the-moon",
  "nosferatu",
  "battleship-potemkin",
  "un-chien-andalou",
  "night-of-the-living-dead",
  "roundhay-garden-scene",
  "the-great-train-robbery"
];

const familyAnimationPrioritySlugs = new Set([
  "mr-piper-ali-baba",
  "mr-piper-brave-molly",
  "mr-piper-hasty-and-the-princess",
  "mr-piper-the-kindhearted-girl",
  "mr-piper-the-magic-horn",
  "mr-piper-the-proud-princess",
  "jack-and-the-beanstalk",
  "little-lord-fauntleroy",
  "the-adventures-of-prince-achmed",
  "poor-cinderella",
  "a-trip-to-the-moon",
  "sita-sings-the-blues",
  "gumbasia",
  "the-glass-harmonica"
]);

const animationSlugs = new Set([
  "mr-piper-ali-baba",
  "mr-piper-brave-molly",
  "mr-piper-hasty-and-the-princess",
  "mr-piper-the-kindhearted-girl",
  "mr-piper-the-magic-horn",
  "mr-piper-the-proud-princess",
  "the-adventures-of-prince-achmed",
  "poor-cinderella",
  "gumbasia",
  "sita-sings-the-blues",
  "the-glass-harmonica",
  "susie-the-little-blue-coupe",
  "a-is-for-atom",
  "belladonna-of-sadness"
]);

const stopMotionSlugs = new Set(["gumbasia"]);
const cutoutAnimationSlugs = new Set(["the-glass-harmonica"]);
const silhouetteAnimationSlugs = new Set(["the-adventures-of-prince-achmed"]);
const documentaryFootageSlugs = new Set(["citizenfour"]);
const archivalFootageSlugs = new Set(["black-americana-1", "black-americana-2", "roundhay-garden-scene"]);
const serialSlugs = new Set(["captain-america"]);
const featureFilmSlugs = new Set([
  "metropolis",
  "the-cabinet-of-dr-caligari",
  "l-inferno",
  "beat-the-devil",
  "d-o-a",
  "notorious",
  "night-of-the-living-dead",
  "jungle-book",
  "death-rides-a-horse",
  "wings",
  "belladonna-of-sadness",
  "citizenfour",
  "sita-sings-the-blues",
  "all-quiet-on-the-western-front",
  "long-john-silver",
  "jane-eyre"
]);
const shortFilmSlugs = new Set([
  "a-trip-to-the-moon",
  "roundhay-garden-scene",
  "gumbasia",
  "the-glass-harmonica",
  "emak-bakia",
  "un-chien-andalou",
  "the-adventures-of-prince-achmed",
  "poor-cinderella",
  "susie-the-little-blue-coupe",
  "a-is-for-atom"
]);
const documentarySlugs = new Set(["citizenfour", "a-is-for-atom"]);
const animationShortSlugs = new Set([
  "gumbasia",
  "the-glass-harmonica",
  "the-adventures-of-prince-achmed",
  "poor-cinderella",
  "susie-the-little-blue-coupe",
  "a-is-for-atom"
]);
const experimentalShortSlugs = new Set(["un-chien-andalou", "emak-bakia", "gumbasia", "the-glass-harmonica"]);

function extractLabel(value: unknown) {
  if (typeof value === "string") {
    return value.trim();
  }

  if (value && typeof value === "object") {
    return getLocalizedText(value as Parameters<typeof getLocalizedText>[0]);
  }

  return "";
}

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

export function normalizeCountryLabel(label: string) {
  const normalized = label.trim().toLowerCase();
  const map: Record<string, string> = {
    uk: "United Kingdom",
    "u.k.": "United Kingdom",
    england: "United Kingdom",
    "united kingdom": "United Kingdom",
    "united kingdom of great britain and ireland": "United Kingdom",
    britain: "United Kingdom",
    "great britain": "United Kingdom",
    us: "United States",
    usa: "United States",
    "united states": "United States",
    "united states of america": "United States",
    "german reich": "Germany",
    "nazi germany": "Germany",
    ussr: "Soviet Union",
    "soviet union": "Soviet Union",
    italy: "Italy",
    "kingdom of italy": "Italy",
    italia: "Italy",
    spain: "Spain",
    "espaÃ±a": "Spain",
    "espaÃƒÂ±a": "Spain",
    netherlands: "Netherlands",
    holland: "Netherlands",
    australia: "Australia"
  };

  return map[normalized] ?? label.trim();
}

export function normalizeLanguageLabel(label: string) {
  const normalized = label.trim().toLowerCase();
  const map: Record<string, string> = {
    english: "English",
    french: "French",
    german: "German",
    italian: "Italian",
    russian: "Russian",
    spanish: "Spanish",
    dutch: "Dutch"
  };

  return map[normalized] ?? label.trim();
}

function getMetadataValues(values: unknown[], normalizer?: (value: string) => string) {
  return unique(
    values
      .map((value) => extractLabel(value))
      .map((value) => (normalizer ? normalizer(value) : value))
      .filter(Boolean)
  );
}

function getGenreTags(film: FilmRecord) {
  const tags = new Set<string>();
  const genreLabels = getMetadataValues(film.metadata.genres as unknown[]).map((value) => value.toLowerCase());

  for (const label of genreLabels) {
    if (label.includes("crime") || label.includes("film noir") || label.includes("noir")) tags.add("crime-noir");
    if (label.includes("horror") || label.includes("gothic")) tags.add("horror");
    if (label.includes("adventure") || label.includes("western")) tags.add("adventure");
    if (label.includes("comedy")) tags.add("comedy");
    if (label.includes("musical")) tags.add("musical");
    if (label.includes("action") || label.includes("martial arts")) tags.add("action");
    if (label.includes("drama")) tags.add("drama");
    if (label.includes("science fiction")) tags.add("science-fiction");
    if (label.includes("fantasy")) tags.add("fantasy");
    if (label.includes("documentary")) tags.add("documentary");
    if (label.includes("experimental") || label.includes("avant-garde") || label.includes("art film")) tags.add("experimental");
  }

  const editorialCategories = film.editorialCategories as string[];
  if (editorialCategories.includes("noir_crime_mystery")) tags.add("crime-noir");
  if (editorialCategories.includes("horror_cult")) tags.add("horror");
  if (editorialCategories.includes("adventure_frontier")) tags.add("adventure");
  if (editorialCategories.includes("comedy_music_entertainment")) {
    tags.add("comedy");
    tags.add("musical");
  }
  if (editorialCategories.includes("martial_arts_action")) tags.add("action");

  if (documentarySlugs.has(film.slug)) tags.add("documentary");
  if (["emak-bakia", "un-chien-andalou", "gumbasia", "the-glass-harmonica", "belladonna-of-sadness"].includes(film.slug)) {
    tags.add("experimental");
  }

  return Array.from(tags);
}

function getTechniqueTags(film: FilmRecord) {
  const tags = new Set<string>();
  const genreLabels = getMetadataValues(film.metadata.genres as unknown[]).map((value) => value.toLowerCase());
  const isAnimationLike =
    animationSlugs.has(film.slug) ||
    genreLabels.some((label) => label.includes("animated") || label.includes("animation")) ||
    (film.editorialCategories as string[]).includes("family_animation");

  if (isAnimationLike) tags.add("animation");
  if (stopMotionSlugs.has(film.slug)) tags.add("stop-motion");
  if (cutoutAnimationSlugs.has(film.slug)) tags.add("cutout-animation");
  if (silhouetteAnimationSlugs.has(film.slug)) tags.add("silhouette-animation");
  if (!isAnimationLike || film.slug === "emak-bakia" || genreLabels.some((label) => label.includes("live-action"))) {
    tags.add("live-action");
  }
  if (documentaryFootageSlugs.has(film.slug) || genreLabels.some((label) => label.includes("documentary"))) {
    tags.add("documentary-footage");
  }
  if (archivalFootageSlugs.has(film.slug)) tags.add("archival-footage");

  return Array.from(tags);
}

function getFormatTags(film: FilmRecord, techniques: string[]) {
  const tags = new Set<string>();
  const genreLabels = getMetadataValues(film.metadata.genres as unknown[]).map((value) => value.toLowerCase());

  if (serialSlugs.has(film.slug)) tags.add("serial");
  if (featureFilmSlugs.has(film.slug) || Boolean(film.durationMinutes && film.durationMinutes >= 40)) tags.add("feature-film");
  if (shortFilmSlugs.has(film.slug)) tags.add("short-film");
  if (documentarySlugs.has(film.slug) || genreLabels.some((label) => label.includes("documentary"))) tags.add("documentary");
  if (animationShortSlugs.has(film.slug) || (techniques.includes("animation") && shortFilmSlugs.has(film.slug))) {
    tags.add("animation-short");
  }
  if (experimentalShortSlugs.has(film.slug) || (getGenreTags(film).includes("experimental") && shortFilmSlugs.has(film.slug))) {
    tags.add("experimental-short");
  }

  return Array.from(tags);
}

export function buildIndexedFilms(films: FilmRecord[]): IndexedFilm[] {
  return films.map((film) => {
    const techniques = getTechniqueTags(film);

    return {
      film,
      genres: getGenreTags(film),
      techniques,
      countries: getMetadataValues(film.metadata.countries as unknown[], normalizeCountryLabel),
      languages: getMetadataValues(film.metadata.languages as unknown[], normalizeLanguageLabel),
      formats: getFormatTags(film, techniques),
      era: film.decade ?? "unknown"
    };
  });
}

export function sortDecades(a: string, b: string) {
  return parseInt(a, 10) - parseInt(b, 10);
}

function getManualCollectionFilms(indexedFilms: IndexedFilm[], slugs: readonly string[]) {
  return slugs
    .map((slug) => indexedFilms.find((item) => item.film.slug === slug)?.film)
    .filter((film): film is FilmRecord => Boolean(film));
}

function getRecentlyAddedMovies(indexedFilms: IndexedFilm[]) {
  return indexedFilms
    .slice(-12)
    .reverse()
    .map((item) => item.film);
}

export function buildEditorialSections(mostViewedFilms: FilmRecord[]): SectionDefinition[] {
  return [
    {
      id: "recently_added",
      label: "Recently added",
      description: "The latest films added to the current WikiFlix catalogue dataset.",
      getFilms: (indexedFilms) => getRecentlyAddedMovies(indexedFilms)
    },
    {
      id: MOST_VIEWED_COLLECTION.id,
      label: MOST_VIEWED_COLLECTION.title,
      description: MOST_VIEWED_COLLECTION.description,
      getFilms: () => mostViewedFilms
    },
    {
      id: "essential_cinema",
      label: "Essential Cinema",
      description: "Foundational films, early landmarks and defining visions of cinema.",
      getFilms: (indexedFilms) => getManualCollectionFilms(indexedFilms, ESSENTIAL_CINEMA_SLUGS)
    },
    {
      id: "noir_crime_mystery",
      label: "Noir, Crime & Mystery",
      description: "Crime stories, strange investigations and shadowy plots.",
      getFilms: (indexedFilms) => indexedFilms.filter((item) => item.film.editorialCategories.includes("noir_crime_mystery")).map((item) => item.film)
    },
    {
      id: "horror_cult",
      label: "Horror & Cult Cinema",
      description: "Monsters, curses, haunted houses and low-budget nightmares.",
      getFilms: (indexedFilms) => indexedFilms.filter((item) => item.film.editorialCategories.includes("horror_cult")).map((item) => item.film)
    },
    {
      id: "family_animation",
      label: "Family & Animation",
      description: "Fairy tales, animation and family-friendly archival films.",
      getFilms: (indexedFilms) =>
        indexedFilms
          .filter((item) => {
            const categories = item.film.editorialCategories as string[];
            return categories.includes("family_animation") || familyAnimationPrioritySlugs.has(item.film.slug) || item.techniques.includes("animation");
          })
          .map((item) => item.film)
    },
    {
      id: FEMALE_DIRECTORS_COLLECTION.id,
      label: FEMALE_DIRECTORS_COLLECTION.title,
      description: FEMALE_DIRECTORS_COLLECTION.description,
      getFilms: (indexedFilms) => getManualCollectionFilms(indexedFilms, FEMALE_DIRECTORS_COLLECTION.slugs)
    },
    {
      id: "forgotten_gems",
      label: "Forgotten Gems",
      description: "Odd, overlooked and surprising titles from open film collections.",
      getFilms: (indexedFilms) => indexedFilms.filter((item) => item.film.editorialCategories.includes("forgotten_gems")).map((item) => item.film)
    }
  ];
}
