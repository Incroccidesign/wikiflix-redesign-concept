import { getFilmDisplayDurationMinutes } from "@/lib/duration";
import { getLocalizedText } from "@/lib/i18n";
import type { FilmRecord } from "@/lib/types";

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

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

function extractLabel(value: unknown) {
  if (typeof value === "string") {
    return value.trim();
  }

  if (value && typeof value === "object") {
    return getLocalizedText(value as Parameters<typeof getLocalizedText>[0]);
  }

  return "";
}

function normalizeCountryLabel(label: string) {
  const normalized = label.trim().toLowerCase();
  const map: Record<string, string> = {
    uk: "United Kingdom",
    "u.k.": "United Kingdom",
    england: "United Kingdom",
    "united kingdom": "United Kingdom",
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
    netherlands: "Netherlands",
    holland: "Netherlands",
    australia: "Australia"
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

function toTitleCase(value: string) {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function compactGenreLabel(label: string) {
  return label
    .replace(/\s+film$/i, "")
    .replace(/\s+\(film and television\)$/i, "")
    .replace(/^science fiction$/i, "Sci-fi");
}

function getGenreChips(film: FilmRecord) {
  return getMetadataValues(film.metadata.genres as unknown[]).map(compactGenreLabel);
}

function getTechniqueChips(film: FilmRecord) {
  const genreLabels = getMetadataValues(film.metadata.genres as unknown[]).map((value) => value.toLowerCase());
  const tags = new Set<string>();
  const isAnimationLike =
    animationSlugs.has(film.slug) ||
    genreLabels.some((label) => label.includes("animated") || label.includes("animation")) ||
    (film.editorialCategories as string[]).includes("family_animation");

  if (isAnimationLike) tags.add("Animation");
  if (stopMotionSlugs.has(film.slug)) tags.add("Stop-motion");
  if (cutoutAnimationSlugs.has(film.slug)) tags.add("Cutout animation");
  if (silhouetteAnimationSlugs.has(film.slug)) tags.add("Silhouette animation");
  if (!isAnimationLike || film.slug === "emak-bakia" || genreLabels.some((label) => label.includes("live-action"))) {
    tags.add("Live action");
  }
  if (documentaryFootageSlugs.has(film.slug) || genreLabels.some((label) => label.includes("documentary"))) {
    tags.add("Documentary footage");
  }
  if (archivalFootageSlugs.has(film.slug)) {
    tags.add("Archival footage");
  }

  return Array.from(tags);
}

function getFormatChips(film: FilmRecord, durationMinutes: number | null, techniqueChips: string[]) {
  const tags = new Set<string>();
  const genreLabels = getMetadataValues(film.metadata.genres as unknown[]).map((value) => value.toLowerCase());

  if (serialSlugs.has(film.slug)) tags.add("Serial");
  if (featureFilmSlugs.has(film.slug) || Boolean(durationMinutes && durationMinutes >= 40)) tags.add("Feature film");
  if (shortFilmSlugs.has(film.slug)) tags.add("Short film");
  if (documentarySlugs.has(film.slug) || genreLabels.some((label) => label.includes("documentary"))) tags.add("Documentary");
  if (animationShortSlugs.has(film.slug) || (techniqueChips.includes("Animation") && shortFilmSlugs.has(film.slug))) {
    tags.add("Animation short");
  }
  if (experimentalShortSlugs.has(film.slug) || (getGenreChips(film).some((label) => /experimental|avant-garde/i.test(label)) && shortFilmSlugs.has(film.slug))) {
    tags.add("Experimental short");
  }

  return Array.from(tags);
}

export function formatHumanDuration(minutes: number | null | undefined) {
  if (!minutes || minutes < 1) {
    return null;
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes === 0 ? `${hours}h` : `${hours}h ${remainingMinutes}m`;
}

function getTeaser(film: FilmRecord) {
  const rawText = getLocalizedText(film.wikipedia.extracts ?? film.description, "en").replace(/\s+/g, " ").trim();

  if (!rawText) {
    return "";
  }

  if (rawText.length <= 280) {
    return rawText;
  }

  const trimmed = rawText.slice(0, 280);
  const lastSentenceBreak = Math.max(trimmed.lastIndexOf(". "), trimmed.lastIndexOf("; "), trimmed.lastIndexOf(": "));
  const cutIndex = lastSentenceBreak > 180 ? lastSentenceBreak + 1 : trimmed.lastIndexOf(" ");

  return `${trimmed.slice(0, Math.max(cutIndex, 220)).trim()}...`;
}

export function getFilmCardPreview(film: FilmRecord) {
  const durationMinutes = getFilmDisplayDurationMinutes(film);
  const durationLabel = formatHumanDuration(durationMinutes);
  const primaryCountry = getMetadataValues(film.metadata.countries as unknown[], normalizeCountryLabel)[0] ?? "";
  const primaryLanguage = getMetadataValues(film.metadata.languages as unknown[])[0] ?? "";
  const techniqueChips = getTechniqueChips(film);
  const formatChips = getFormatChips(film, durationMinutes, techniqueChips);
  const genreChips = getGenreChips(film);

  const chips = unique([
    genreChips[0] ?? "",
    formatChips[0] ?? "",
    primaryLanguage ? toTitleCase(primaryLanguage) : "",
    techniqueChips[0] ?? ""
  ]).slice(0, 3);

  const metadataParts = [film.year ? String(film.year) : "", primaryCountry, durationLabel ?? ""].filter(Boolean);

  return {
    metadataLine: metadataParts.join(" · "),
    chips,
    teaser: getTeaser(film)
  };
}
