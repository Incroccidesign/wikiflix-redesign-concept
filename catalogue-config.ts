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

export type DerivedMovementCollection = {
  id: string;
  title: string;
  description: string;
  films: FilmRecord[];
  imageUrl?: string;
};

export type NavigationItem = {
  value: string;
  label: string;
  count: number;
  imageUrl?: string;
};

export const DECADE_NAVIGATION_IMAGES: Record<string, string> = {
  "1870s": "/navigation/decades/1870s.png",
  "1880s": "/navigation/decades/1880s.png",
  "1890s": "/navigation/decades/1890s.png",
  "1900s": "/navigation/decades/1900s.png",
  "1910s": "/navigation/decades/1910s.png",
  "1920s": "/navigation/decades/1920s.png",
  "1930s": "/navigation/decades/1930s.png",
  "1940s": "/navigation/decades/1940s.png",
  "1950s": "/navigation/decades/1950s.png",
  "1960s": "/navigation/decades/1960s.png",
  "1970s": "/navigation/decades/1970s.png",
  "1980s": "/navigation/decades/1980s.png",
  "1990s": "/navigation/decades/1990s.png",
  "2000s": "/navigation/decades/2000s.png"
};

export const PLACE_NAVIGATION_IMAGES: Record<string, string> = {
  Australia: "/navigation/places/australia.png",
  "British Raj": "/navigation/places/british-raj.png",
  Canada: "/navigation/places/canada.png",
  France: "/navigation/places/france.png",
  Germany: "/navigation/places/germany.png",
  India: "/navigation/places/india.png",
  Italy: "/navigation/places/italy.png",
  Japan: "/navigation/places/japan.png",
  Mexico: "/navigation/places/mexico.png",
  Netherlands: "/navigation/places/netherlands.png",
  Russia: "/navigation/places/russia.png",
  Spain: "/navigation/places/spain.png",
  Sweden: "/navigation/places/sweden.png",
  "Soviet Union": "/navigation/places/soviet-union.png",
  "United Kingdom": "/navigation/places/united-kingdom.png",
  "United States": "/navigation/places/united-states.png"
};

export const MOVEMENT_NAVIGATION_IMAGES: Record<string, string> = {
  "absolute-film": "/navigation/movements/absolute-film.png",
  "avant-garde": "/navigation/movements/avant-garde.png",
  "city-symphony-film": "/navigation/movements/experimental-film.png",
  "experimental-film": "/navigation/movements/experimental-film.png",
  "surrealist-cinema": "/navigation/movements/surrealist-cinema.png",
  "cinema-pur": "/navigation/movements/cinema-pur.png"
};

const BACKEND_MOVEMENT_DEFINITIONS = [
  {
    id: "avant-garde",
    title: "Avant-garde",
    description: "Radical forms, formal experimentation and alternative cinematic languages already tagged in the backend catalogue.",
    patterns: [/avant-garde/i]
  },
  {
    id: "experimental-film",
    title: "Experimental Film",
    description: "Films marked by backend metadata as experimental, abstract or formally exploratory.",
    patterns: [/experimental/i, /abstract film/i]
  },
  {
    id: "surrealist-cinema",
    title: "Surrealist Cinema",
    description: "Dream logic, unconscious imagery and anti-narrative forms identified through backend movement labels.",
    patterns: [/surreal/i]
  },
  {
    id: "cinema-pur",
    title: "Cinéma Pur",
    description: "Rhythm, abstraction and specifically cinematic form, derived from real movement labels in the WikiFlix catalogue.",
    patterns: [/cin[eé]ma pur/i, /pure cinema/i]
  },
  {
    id: "absolute-film",
    title: "Absolute Film",
    description: "Abstract cinema built through rhythm, shape, movement and visual composition.",
    patterns: [/absolute film/i]
  },
  {
    id: "city-symphony-film",
    title: "City Symphony Film",
    description: "Urban rhythm and modernity grouped from backend section labels tied to the catalogue itself.",
    patterns: [/city symphony/i]
  }
] as const;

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
  "roundhay-garden-scene--q267176",
  "traffic-crossing-leeds-bridge--q913078",
  "workers-leaving-the-lumiere-factory--q8665",
  "larrivee-dun-train-en-gare-de-la-ciotat--q761952",
  "a-trip-to-the-moon--q244971",
  "the-great-train-robbery--q470329",
  "the-kingdom-of-the-fairies--q1995323",
  "the-impossible-voyage--q2563734",
  "dream-of-a-rarebit-fiend--q1865881",
  "the-motorist--q4183379",
  "fantasmagorie--q94748",
  "frankenstein--q1135816",
  "linferno--q1755660",
  "quo-vadis--q1057825",
  "cabiria--q1024861",
  "les-vampires--q602998",
  "intolerance--q192206",
  "the-immigrant--q1070468",
  "a-dogs-life--q1070484",
  "broken-blossoms--q905932",
  "within-our-gates--q2517806",
  "way-down-east--q1187189",
  "the-cabinet-of-dr-caligari--q153886",
  "the-phantom-carriage--q1193655",
  "nosferatu--q151895",
  "haxan--q1438966",
  "the-last-laugh--q258830",
  "the-testament-of-dr-mabuse--q701551",
  "metropolis--q151599",
  "the-man-who-laughs--q1809883",
  "the-kid--q374172",
  "safety-last--q778755",
  "our-hospitality--q1199039",
  "sherlock-jr--q1569918",
  "the-navigator--q1195998",
  "the-gold-rush--q214723",
  "the-general--q850159",
  "the-circus--q669929",
  "the-cameraman--q2138984",
  "strike--q151177",
  "battleship-potemkin--q152350",
  "mother--q1214957",
  "october-ten-days-that-shook-the-world--q1156836",
  "the-end-of-st-petersburg--q2198716",
  "storm-over-asia--q1807931",
  "earth--q55188",
  "alexander-nevsky--q118976",
  "ivan-the-terrible--q20051329",
  "ivan-the-terrible-part-i--q1542476",
  "ballet-mecanique--q805227",
  "entracte--q1345290",
  "cinq-minutes-de-cinema-pur--q39072296",
  "emak-bakia--q1334558",
  "berlin-symphony-of-a-metropolis--q632362",
  "manhatta--q2098642",
  "the-seashell-and-the-clergyman--q934068",
  "un-chien-andalou--q190575",
  "man-with-a-movie-camera--q829250",
  "limite--q6549483",
  "meshes-of-the-afternoon--q1922418",
  "the-adventures-of-prince-achmed--q567591",
  "steamboat-willie--q816038",
  "the-snow-queen--q2376391",
  "fantastic-planet--q477687",
  "the-jazz-singer--q465087",
  "wings--q272036",
  "sunrise-a-song-of-two-humans--q431093",
  "the-crowd--q1304986",
  "the-wind--q2426434",
  "blackmail--q916078",
  "the-broadway-melody--q463620",
  "all-quiet-on-the-western-front--q272599",
  "m--q127021",
  "dracula--q279378",
  "cimarron--q251997",
  "a-farewell-to-arms--q1575490",
  "a-star-is-born--q873186",
  "his-girl-friday--q1066714",
  "rebecca--q204212",
  "notorious--q587419",
  "its-a-wonderful-life--q204191",
  "sunset-boulevard--q193570",
  "a-streetcar-named-desire--q212129",
  "the-day-the-earth-stood-still--q425992",
  "charade--q496266",
  "the-phantom-of-the-opera--q927919",
  "the-most-dangerous-game--q1541422",
  "white-zombie--q1751461",
  "things-to-come--q241141",
  "the-hunchback-of-notre-dame--q288425",
  "house-on-haunted-hill--q263583",
  "the-little-shop-of-horrors--q500296",
  "carnival-of-souls--q1852671",
  "night-of-the-living-dead--q623051",
  "plan-9-from-outer-space--q257515",
  "assunta-spina--q2868288",
  "the-passion-of-joan-of-arc--q51520",
  "pather-panchali--q622380",
  "big-buck-bunny--q282456",
  "sita-sings-the-blues--q739285",
  "sintel--q925587",
  "tears-of-steel--q1173161"
];

export const ESSENTIAL_CINEMA_HOMEPAGE_SLUGS = [
  "metropolis--q151599",
  "battleship-potemkin--q152350",
  "nosferatu--q151895",
  "the-cabinet-of-dr-caligari--q153886",
  "a-trip-to-the-moon--q244971",
  "the-great-train-robbery--q470329",
  "the-kid--q374172",
  "the-gold-rush--q214723",
  "man-with-a-movie-camera--q829250",
  "the-passion-of-joan-of-arc--q51520",
  "m--q127021",
  "un-chien-andalou--q190575",
  "steamboat-willie--q816038",
  "the-adventures-of-prince-achmed--q567591",
  "haxan--q1438966",
  "night-of-the-living-dead--q623051",
  "its-a-wonderful-life--q204191",
  "charade--q496266"
] as const;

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
    "russian empire": "Russia",
    ussr: "Soviet Union",
    "soviet union": "Soviet Union",
    "union of soviet socialist republics": "Soviet Union",
    "russian soviet federative socialist republic": "Soviet Union",
    "azerbaijan soviet socialist republic": "Soviet Union",
    italy: "Italy",
    "kingdom of italy": "Italy",
    italia: "Italy",
    "british raj": "British Raj",
    india: "India",
    "british malaya": "Malaysia",
    malaya: "Malaysia",
    malaysia: "Malaysia",
    "hong kong": "Hong Kong",
    "british hong kong": "Hong Kong",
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
  const hintLabels = (film.backendHints?.sectionLabels ?? []).map((value) => value.toLowerCase());

  for (const label of [...genreLabels, ...hintLabels]) {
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
  const instanceLabels = (film.backendHints?.instanceLabels ?? []).map((value) => value.toLowerCase());
  const isAnimationLike =
    animationSlugs.has(film.slug) ||
    genreLabels.some((label) => label.includes("animated") || label.includes("animation")) ||
    instanceLabels.some((label) => label.includes("animated") || label.includes("animation")) ||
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
  if (instanceLabels.some((label) => label.includes("documentary"))) {
    tags.add("documentary-footage");
  }
  if (archivalFootageSlugs.has(film.slug)) tags.add("archival-footage");

  return Array.from(tags);
}

function getFormatTags(film: FilmRecord, techniques: string[]) {
  const tags = new Set<string>();
  const genreLabels = getMetadataValues(film.metadata.genres as unknown[]).map((value) => value.toLowerCase());
  const instanceLabels = (film.backendHints?.instanceLabels ?? []).map((value) => value.toLowerCase());

  if (serialSlugs.has(film.slug)) tags.add("serial");
  if (instanceLabels.some((label) => label.includes("serial"))) tags.add("serial");
  if (featureFilmSlugs.has(film.slug) || Boolean(film.durationMinutes && film.durationMinutes >= 40)) tags.add("feature-film");
  if (instanceLabels.some((label) => label.includes("feature film"))) tags.add("feature-film");
  if (shortFilmSlugs.has(film.slug)) tags.add("short-film");
  if (instanceLabels.some((label) => label.includes("short film"))) tags.add("short-film");
  if (documentarySlugs.has(film.slug) || genreLabels.some((label) => label.includes("documentary"))) tags.add("documentary");
  if (instanceLabels.some((label) => label.includes("documentary"))) tags.add("documentary");
  if (animationShortSlugs.has(film.slug) || (techniques.includes("animation") && shortFilmSlugs.has(film.slug))) {
    tags.add("animation-short");
  }
  if (techniques.includes("animation") && instanceLabels.some((label) => label.includes("short film"))) {
    tags.add("animation-short");
  }
  if (experimentalShortSlugs.has(film.slug) || (getGenreTags(film).includes("experimental") && shortFilmSlugs.has(film.slug))) {
    tags.add("experimental-short");
  }
  if (getGenreTags(film).includes("experimental") && instanceLabels.some((label) => label.includes("short film"))) {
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

export function buildBackendMovementCollections(indexedFilms: IndexedFilm[]): DerivedMovementCollection[] {
  return BACKEND_MOVEMENT_DEFINITIONS.map((definition) => {
    const films = indexedFilms
      .filter((item) => {
        const labels = [
          ...getMetadataValues(item.film.metadata.genres as unknown[]),
          ...(item.film.backendHints?.sectionLabels ?? []),
          ...(item.film.backendHints?.instanceLabels ?? [])
        ];

        return labels.some((label) => definition.patterns.some((pattern) => pattern.test(label)));
      })
      .map((item) => item.film);

    return {
      id: definition.id,
      title: definition.title,
      description: definition.description,
      films,
      imageUrl: MOVEMENT_NAVIGATION_IMAGES[definition.id]
    };
  }).filter((collection) => collection.films.length > 0);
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
