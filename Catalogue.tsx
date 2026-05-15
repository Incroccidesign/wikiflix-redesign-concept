"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp, Dices } from "lucide-react";
import { FilmCarousel, FilmGrid, MovementCarousel, NavigationCarousel } from "@/components/CatalogueCarousels";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";
import type { GeneratedFilterIndex, GeneratedFilterIndexBucket } from "@/lib/generated-runtime";
import {
  buildBackendMovementCollections,
  buildIndexedFilms,
  DECADE_NAVIGATION_IMAGES,
  ESSENTIAL_CINEMA_HOMEPAGE_SLUGS,
  ESSENTIAL_CINEMA_SLUGS,
  FEMALE_DIRECTORS_COLLECTION,
  formatDefinitions,
  genreDefinitions,
  MOVEMENT_NAVIGATION_IMAGES,
  type FormatFilter,
  type GenreFilter,
  MOST_VIEWED_COLLECTION,
  type Option,
  PLACE_NAVIGATION_IMAGES,
  soundOptions,
  sortDecades,
  type SoundFilter,
  type TechniqueFilter,
  techniqueDefinitions
} from "@/lib/catalogue-config";
import { filmMatchesSearch } from "@/lib/filters";
import { getFilmHref } from "@/lib/film-route";
import type { FilmRecord } from "@/lib/types";
import type { WikiStreamHomepageSection } from "@/lib/wikistream-mappers";

type CollectionState = {
  id: string;
  title: string;
  description?: string;
  films: FilmRecord[];
};

type WikiStreamSearchResponse = {
  films: FilmRecord[];
  error?: string;
};

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

function mergeUniqueFilms(primary: FilmRecord[], secondary: FilmRecord[]) {
  const seen = new Set<string>();
  const merged: FilmRecord[] = [];

  for (const film of [...primary, ...secondary]) {
    const key = film.wikidata.id ?? film.slug;
    if (!key || seen.has(key)) {
      continue;
    }

    seen.add(key);
    merged.push(film);
  }

  return merged;
}

function hasCardImage(film: FilmRecord) {
  return Boolean(film.backendHints?.cardImageUrl ?? film.commons.posterUrl ?? film.commons.imageUrl);
}

function curateHomepageFilms(films: FilmRecord[], limit = 12) {
  const seen = new Set<string>();
  const uniqueFilms = films.filter((film) => {
    const key = film.wikidata.id ?? film.slug;
    if (!key || seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });

  const withImages = uniqueFilms.filter(hasCardImage);
  const withoutImages = uniqueFilms.filter((film) => !hasCardImage(film));

  return [...withImages, ...withoutImages].slice(0, limit);
}

function getSectionByIdOrLabel(sections: WikiStreamHomepageSection[], targets: string[]) {
  const normalizedTargets = targets.map((target) => target.toLowerCase());

  return sections.find((section) => {
    const id = section.id.toLowerCase();
    const label = section.label.toLowerCase();
    return normalizedTargets.includes(id) || normalizedTargets.includes(label);
  });
}

function selectFilmsBySlugOrder(indexedFilms: ReturnType<typeof buildIndexedFilms>, slugs: readonly string[]) {
  const byCanonicalSlug = new Map(
    indexedFilms.map((item) => [item.film.slug.replace(/--q\d+$/i, ""), item.film])
  );

  return slugs
    .map((slug) => indexedFilms.find((item) => item.film.slug === slug)?.film ?? byCanonicalSlug.get(slug))
    .filter((film): film is FilmRecord => Boolean(film));
}

function scrollPageToTop() {
  if (typeof window === "undefined") {
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

const ACROSS_PLACES_HOMEPAGE_ORDER = [
  "France",
  "Italy",
  "Japan",
  "India",
  "United States",
  "Soviet Union",
  "Mexico",
  "Germany",
  "British Raj",
  "United Kingdom",
  "Spain",
  "Netherlands",
  "Russia",
  "Australia",
  "Canada"
] as const;

const MOVEMENT_FALLBACK_COLLECTIONS = [
  {
    id: "avant-garde",
    title: "Avant-garde",
    description: "Radical forms, dream logic and early experiments that pushed cinema beyond conventional storytelling.",
    slugs: [
      "meshes-of-the-afternoon--q1922418",
      "ballet-mecanique--q805227",
      "entracte--q1345290",
      "emak-bakia--q1334558",
      "the-seashell-and-the-clergyman--q934068"
    ]
  },
  {
    id: "experimental-film",
    title: "Experimental Film",
    description: "Films that test rhythm, montage, abstraction and the limits of cinematic form.",
    slugs: [
      "man-with-a-movie-camera--q829250",
      "limite--q6549483",
      "tusalava--q69462439",
      "rhythmus-21--q59725808",
      "eaux-dartifice--q1839217"
    ]
  },
  {
    id: "surrealist-cinema",
    title: "Surrealist Cinema",
    description: "Dreams, irrational images and strange visual associations from the open catalogue.",
    slugs: [
      "un-chien-andalou--q190575",
      "swing-you-sinners--q25999830",
      "the-seashell-and-the-clergyman--q934068"
    ]
  },
  {
    id: "cinema-pur",
    title: "Cinéma Pur",
    description: "A small path through pure visual rhythm, abstract movement and non-narrative film form.",
    slugs: [
      "cinq-minutes-de-cinema-pur--q39072296",
      "ballet-mecanique--q805227",
      "entracte--q1345290",
      "emak-bakia--q1334558",
      "rhythmus-21--q59725808"
    ]
  },
  {
    id: "absolute-film",
    title: "Absolute Film",
    description: "A path through abstract animation, visual music and films built from rhythm, shape and motion.",
    slugs: [
      "rhythmus-23--q64698141",
      "synchromy-no-2--q68925786",
      "lichtspiel-opus-1--q61068365",
      "symphonie-diagonale--q19001",
      "opus-iv--q60791953"
    ]
  },
  {
    id: "city-symphony-film",
    title: "City Symphony Film",
    description: "A path through urban rhythms, modern life and documentary views of the city.",
    slugs: [
      "berlin-symphony-of-a-metropolis--q632362",
      "manhatta--q2098642",
      "a-bronx-morning--q2341501",
      "moscow-clad-in-snow--q3324719"
    ]
  }
] as const;

const FIXED_ACROSS_TIME_ORDER = Object.keys(DECADE_NAVIGATION_IMAGES);

function bucketsToOptions(buckets: GeneratedFilterIndexBucket[], allLabel: string) {
  return [{ value: "all", label: allLabel }, ...buckets.map((bucket) => ({ value: bucket.value, label: bucket.value }))];
}

function resolveMovementFallbackFilms(
  indexedFilms: ReturnType<typeof buildIndexedFilms>,
  movementId: string
) {
  const fallback = MOVEMENT_FALLBACK_COLLECTIONS.find((collection) => collection.id === movementId);
  if (!fallback) {
    return [];
  }

  return selectFilmsBySlugOrder(indexedFilms, fallback.slugs);
}

function getDirectSectionPreviewFilms(section: WikiStreamHomepageSection) {
  if (section.id === "essential-cinema") {
    const ordered = selectFilmsBySlugOrder(buildIndexedFilms(section.films), ESSENTIAL_CINEMA_HOMEPAGE_SLUGS);
    return ordered.length > 0 ? ordered : section.films.slice(0, 18);
  }

  return curateHomepageFilms(section.films);
}

export function Catalogue({
  catalogueCount,
  films,
  generatedFilterIndex,
  homepageSections = []
}: {
  catalogueCount?: number;
  films: FilmRecord[];
  generatedFilterIndex?: GeneratedFilterIndex;
  homepageSections?: WikiStreamHomepageSection[];
}) {
  const router = useRouter();
  const [catalogueFilms, setCatalogueFilms] = useState(films);
  const [fullCatalogueState, setFullCatalogueState] = useState<"idle" | "loading" | "ready" | "error">(
    generatedFilterIndex && films.length < (catalogueCount ?? films.length) ? "idle" : "ready"
  );
  const indexedFilms = useMemo(() => buildIndexedFilms(catalogueFilms), [catalogueFilms]);

  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<GenreFilter>("all");
  const [technique, setTechnique] = useState<TechniqueFilter>("all");
  const [sound, setSound] = useState<SoundFilter>("all");
  const [era, setEra] = useState("all");
  const [country, setCountry] = useState("all");
  const [language, setLanguage] = useState("all");
  const [format, setFormat] = useState<FormatFilter>("all");
  const [selectedCollection, setSelectedCollection] = useState<CollectionState | null>(null);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  const [liveSearchFilms, setLiveSearchFilms] = useState<FilmRecord[] | null>(null);
  const [liveSearchState, setLiveSearchState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [targetedFilterFilms, setTargetedFilterFilms] = useState<FilmRecord[] | null>(null);
  const [targetedFilterState, setTargetedFilterState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const hasFullCatalogue = fullCatalogueState === "ready" || !generatedFilterIndex;

  useEffect(() => {
    setCatalogueFilms(films);
    setFullCatalogueState(generatedFilterIndex && films.length < (catalogueCount ?? films.length) ? "idle" : "ready");
  }, [catalogueCount, films, generatedFilterIndex]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const syncLayout = (event?: MediaQueryListEvent) => {
      const matches = event ? event.matches : mediaQuery.matches;
      setIsMobileLayout(matches);
      if (!matches) {
        setShowMobileFilters(false);
      }
    };

    syncLayout();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", syncLayout);
      return () => mediaQuery.removeEventListener("change", syncLayout);
    }

    mediaQuery.addListener(syncLayout);
    return () => mediaQuery.removeListener(syncLayout);
  }, []);

  const availableGenreOptions = useMemo<Array<Option<GenreFilter>>>(() => {
    if (!hasFullCatalogue && generatedFilterIndex) {
      const available = new Set(generatedFilterIndex.genres.map((bucket) => bucket.value));
      return [{ value: "all", label: "All genres & subgenres" }, ...genreDefinitions.filter((option) => available.has(option.value))];
    }

    const available = new Set(indexedFilms.flatMap((item) => item.genres));
    return [{ value: "all", label: "All genres & subgenres" }, ...genreDefinitions.filter((option) => available.has(option.value))];
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const availableTechniqueOptions = useMemo<Array<Option<TechniqueFilter>>>(() => {
    if (!hasFullCatalogue && generatedFilterIndex) {
      const available = new Set(generatedFilterIndex.techniques.map((bucket) => bucket.value));
      return [{ value: "all", label: "All techniques" }, ...techniqueDefinitions.filter((option) => available.has(option.value))];
    }

    const available = new Set(indexedFilms.flatMap((item) => item.techniques));
    return [{ value: "all", label: "All techniques" }, ...techniqueDefinitions.filter((option) => available.has(option.value))];
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const availableEraOptions = useMemo<Array<Option<string>>>(() => {
    if (!hasFullCatalogue && generatedFilterIndex) {
      return bucketsToOptions([...generatedFilterIndex.eras].sort((a, b) => sortDecades(a.value, b.value)), "All eras");
    }

    const decades = unique(indexedFilms.map((item) => item.era).filter((value) => value !== "unknown")).sort(sortDecades);
    const options = [{ value: "all", label: "All eras" }, ...decades.map((value) => ({ value, label: value }))];
    if (indexedFilms.some((item) => item.era === "unknown" || !item.film.year)) {
      options.push({ value: "unknown", label: "Unknown" });
    }
    return options;
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const availableCountryOptions = useMemo<Array<Option<string>>>(() => {
    if (!hasFullCatalogue && generatedFilterIndex) {
      return bucketsToOptions(generatedFilterIndex.countries, "All countries & regions");
    }

    const values = unique(indexedFilms.flatMap((item) => item.countries)).sort((a, b) => a.localeCompare(b));
    return [{ value: "all", label: "All countries & regions" }, ...values.map((value) => ({ value, label: value }))];
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const availableLanguageOptions = useMemo<Array<Option<string>>>(() => {
    if (!hasFullCatalogue && generatedFilterIndex) {
      return bucketsToOptions(generatedFilterIndex.languages, "All languages");
    }

    const values = unique(indexedFilms.flatMap((item) => item.languages)).sort((a, b) => a.localeCompare(b));
    return [{ value: "all", label: "All languages" }, ...values.map((value) => ({ value, label: value }))];
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const availableFormatOptions = useMemo<Array<Option<FormatFilter>>>(() => {
    if (!hasFullCatalogue && generatedFilterIndex) {
      const available = new Set(generatedFilterIndex.formats.map((bucket) => bucket.value));
      return [{ value: "all", label: "All types & formats" }, ...formatDefinitions.filter((option) => available.has(option.value))];
    }

    const available = new Set(indexedFilms.flatMap((item) => item.formats));
    return [{ value: "all", label: "All types & formats" }, ...formatDefinitions.filter((option) => available.has(option.value))];
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const searching = query.trim().length > 0;
  const filtersActive =
    genre !== "all" ||
    technique !== "all" ||
    sound !== "all" ||
    era !== "all" ||
    country !== "all" ||
    language !== "all" ||
    format !== "all";

  useEffect(() => {
    if (searching || filtersActive) {
      setSelectedCollection(null);
    }
  }, [country, era, filtersActive, format, genre, language, searching, sound, technique]);

  useEffect(() => {
    const normalizedQuery = query.trim();

    if (normalizedQuery.length < 2) {
      setLiveSearchFilms(null);
      setLiveSearchState("idle");
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        setLiveSearchState("loading");

        const response = await fetch(`/api/wikistream/search?query=${encodeURIComponent(normalizedQuery)}`, {
          signal: controller.signal,
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error(`Search failed with ${response.status}`);
        }

        const payload = (await response.json()) as WikiStreamSearchResponse;
        setLiveSearchFilms(payload.films);
        setLiveSearchState("ready");
      } catch (error) {
        if ((error as Error).name === "AbortError") {
          return;
        }

        console.error("WikiStream live search failed, using local search fallback.", error);
        setLiveSearchFilms(null);
        setLiveSearchState("error");
      }
    }, 280);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const ensureFullCatalogueLoaded = useCallback(async () => {
    if (hasFullCatalogue) {
      return catalogueFilms;
    }

    if (fullCatalogueState === "loading") {
      return catalogueFilms;
    }

    setFullCatalogueState("loading");

    try {
      const response = await fetch("/api/catalogue/runtime", {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Runtime catalogue fetch failed with ${response.status}`);
      }

      const payload = (await response.json()) as { films?: FilmRecord[] };
      const nextFilms = Array.isArray(payload.films) ? payload.films : [];

      if (nextFilms.length > 0) {
        setCatalogueFilms(nextFilms);
        setFullCatalogueState("ready");
        return nextFilms;
      }

      setFullCatalogueState("error");
      return catalogueFilms;
    } catch (error) {
      console.error("Failed to load generated runtime catalogue.", error);
      setFullCatalogueState("error");
      return catalogueFilms;
    }
  }, [catalogueFilms, fullCatalogueState, hasFullCatalogue]);

  const fetchTargetedFilms = useCallback(async (params: Record<string, string>) => {
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
      if (value) {
        searchParams.set(key, value);
      }
    }

    const response = await fetch(`/api/catalogue/filter?${searchParams.toString()}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Targeted collection fetch failed with ${response.status}`);
    }

    const payload = (await response.json()) as { films?: FilmRecord[] };
    return Array.isArray(payload.films) ? payload.films : [];
  }, []);

  useEffect(() => {
    if (!filtersActive || searching || hasFullCatalogue) {
      setTargetedFilterFilms(null);
      setTargetedFilterState("idle");
      return;
    }

    const params = new URLSearchParams();
    if (genre !== "all") params.set("genre", genre);
    if (technique !== "all") params.set("technique", technique);
    if (sound !== "all") params.set("sound", sound);
    if (era !== "all") params.set("era", era);
    if (country !== "all") params.set("country", country);
    if (language !== "all") params.set("language", language);
    if (format !== "all") params.set("format", format);

    const controller = new AbortController();

    void (async () => {
      try {
        setTargetedFilterState("loading");
        const response = await fetch(`/api/catalogue/filter?${params.toString()}`, {
          cache: "no-store",
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Targeted filter fetch failed with ${response.status}`);
        }

        const payload = (await response.json()) as { films?: FilmRecord[] };
        setTargetedFilterFilms(Array.isArray(payload.films) ? payload.films : []);
        setTargetedFilterState("ready");
      } catch (error) {
        if ((error as Error).name === "AbortError") {
          return;
        }

        console.error("Targeted filter fetch failed.", error);
        setTargetedFilterFilms(null);
        setTargetedFilterState("error");
      }
    })();

    return () => controller.abort();
  }, [country, era, filtersActive, format, genre, hasFullCatalogue, language, searching, sound, technique]);

  const searchIndexedFilms = useMemo(() => {
    if (searching && query.trim().length >= 2 && liveSearchState === "ready") {
      return buildIndexedFilms(mergeUniqueFilms(indexedFilms.map((item) => item.film), liveSearchFilms ?? []));
    }

    return indexedFilms;
  }, [indexedFilms, liveSearchFilms, liveSearchState, query, searching]);

  const filteredFilms = useMemo(() => {
    if (filtersActive && !searching && !hasFullCatalogue) {
      return targetedFilterFilms ?? [];
    }

    return searchIndexedFilms
      .filter((item) => filmMatchesSearch(item.film, query))
      .filter((item) => genre === "all" || item.genres.includes(genre))
      .filter((item) => technique === "all" || item.techniques.includes(technique))
      .filter((item) => {
        if (sound === "all") return true;
        if (sound === "silent_films") {
          return item.film.sound.type === "silent" || item.film.editorialCategories.includes("silent_films");
        }
        return item.film.sound.type === sound;
      })
      .filter((item) => {
        if (era === "all") return true;
        if (era === "unknown") return item.era === "unknown" || !item.film.year;
        return item.era === era;
      })
      .filter((item) => country === "all" || item.countries.includes(country))
      .filter((item) => language === "all" || item.languages.includes(language))
      .filter((item) => format === "all" || item.formats.includes(format))
      .map((item) => item.film);
  }, [country, era, filtersActive, format, genre, hasFullCatalogue, language, query, searchIndexedFilms, searching, sound, targetedFilterFilms, technique]);

  const decadeNavigationItems = useMemo(
    () => {
      const countsFromIndex = !hasFullCatalogue && generatedFilterIndex
        ? new Map(generatedFilterIndex.eras.map((bucket) => [bucket.value, bucket.count]))
        : null;

      return FIXED_ACROSS_TIME_ORDER.map((value) => ({
        value,
        label: `The ${value}`,
        count: countsFromIndex ? countsFromIndex.get(value) ?? 0 : indexedFilms.filter((item) => item.era === value).length,
        imageUrl: DECADE_NAVIGATION_IMAGES[value]
      })).filter((item) => item.count > 0);
    },
    [generatedFilterIndex, hasFullCatalogue, indexedFilms]
  );

  const placeNavigationItems = useMemo(() => {
    const counts = new Map<string, number>();
    if (!hasFullCatalogue && generatedFilterIndex) {
      for (const bucket of generatedFilterIndex.countries) {
        counts.set(bucket.value, bucket.count);
      }
    } else {
      for (const item of indexedFilms) {
        for (const value of item.countries) {
          counts.set(value, (counts.get(value) ?? 0) + 1);
        }
      }
    }

    const items = Array.from(counts.entries())
      .map(([value, count]) => ({
        value,
        label: value,
        count
      }))
      .filter((item) => item.count > 0);

    const remainingItems = items
      .filter((item) => !ACROSS_PLACES_HOMEPAGE_ORDER.includes(item.value as (typeof ACROSS_PLACES_HOMEPAGE_ORDER)[number]))
      .sort((a, b) => {
        const aHasImage = Boolean(PLACE_NAVIGATION_IMAGES[a.value]);
        const bHasImage = Boolean(PLACE_NAVIGATION_IMAGES[b.value]);

        if (aHasImage !== bHasImage) {
          return aHasImage ? -1 : 1;
        }

        if (a.count !== b.count) {
          return b.count - a.count;
        }

        return a.label.localeCompare(b.label);
      });

    const fixedItems = ACROSS_PLACES_HOMEPAGE_ORDER
      .map((value) => ({
        value,
        label: value,
        count: counts.get(value) ?? 0
      }))
      .filter((item) => item.count > 0);

    return [...fixedItems, ...remainingItems];
  }, [generatedFilterIndex, hasFullCatalogue, indexedFilms]);

  const movementCollections = useMemo(
    () => (hasFullCatalogue ? buildBackendMovementCollections(indexedFilms) : []),
    [hasFullCatalogue, indexedFilms]
  );
  const curatedMovementCollections = useMemo(
    () => {
      if (!hasFullCatalogue && generatedFilterIndex) {
        const movementCounts = new Map(
          (generatedFilterIndex.movements ?? []).map((bucket) => [bucket.value, { label: bucket.label, count: bucket.count }])
        );

        return MOVEMENT_FALLBACK_COLLECTIONS.map((collection) => {
          const match = movementCounts.get(collection.id);
          return {
            id: collection.id,
            title: collection.title,
            description: collection.description,
            films: [],
            count: Math.max(match?.count ?? 0, collection.slugs.length),
            imageUrl: MOVEMENT_NAVIGATION_IMAGES[collection.id]
          };
        }).filter((collection) => Boolean(collection.imageUrl) && collection.count > 0);
      }

      const movementById = new Map(movementCollections.map((collection) => [collection.id, collection]));

      return MOVEMENT_FALLBACK_COLLECTIONS.map((collection) => {
        const backendMatch = movementById.get(collection.id);
        const curatedFilms = resolveMovementFallbackFilms(indexedFilms, collection.id);
        return {
          id: collection.id,
          title: collection.title,
          description: collection.description,
          films: curatedFilms.length > 0 ? curatedFilms : backendMatch?.films ?? [],
          imageUrl: MOVEMENT_NAVIGATION_IMAGES[collection.id]
        };
      }).filter((collection) => Boolean(collection.imageUrl) && collection.films.length > 0);
    },
    [generatedFilterIndex, hasFullCatalogue, indexedFilms, movementCollections]
  );
  const curatedAcrossTimeItems = useMemo(
    () => decadeNavigationItems.filter((item) => Boolean(item.imageUrl)),
    [decadeNavigationItems]
  );
  const curatedAcrossPlaceItems = useMemo(
    () =>
      placeNavigationItems
        .map((item) => ({ ...item, imageUrl: PLACE_NAVIGATION_IMAGES[item.value] }))
        .slice(0, 16),
    [placeNavigationItems]
  );

  const activeFilterLabels = [
    genre !== "all" ? `Genre: ${availableGenreOptions.find((option) => option.value === genre)?.label}` : null,
    technique !== "all" ? `Technique: ${availableTechniqueOptions.find((option) => option.value === technique)?.label}` : null,
    sound !== "all" ? `Sound: ${soundOptions.find((option) => option.value === sound)?.label}` : null,
    era !== "all" ? `Era: ${availableEraOptions.find((option) => option.value === era)?.label}` : null,
    country !== "all" ? `Country: ${country}` : null,
    language !== "all" ? `Language: ${language}` : null,
    format !== "all" ? `Format: ${availableFormatOptions.find((option) => option.value === format)?.label}` : null
  ].filter(Boolean) as string[];

  const resultFilms = selectedCollection ? selectedCollection.films : filteredFilms;
  const singleResultMode = searching || filtersActive || Boolean(selectedCollection);
  const resultTitle = selectedCollection
    ? selectedCollection.title
    : searching
      ? "Search results"
      : activeFilterLabels.length === 1
        ? activeFilterLabels[0].replace(/^(Genre|Technique|Sound|Era|Country|Language|Format): /, "")
        : "Results";
  const resultDescription = selectedCollection?.description;
  const validFilms = useMemo(
    () => catalogueFilms.filter((film) => Boolean(film.title?.en && film.slug && film.year)),
    [catalogueFilms]
  );
  const validFilteredFilms = useMemo(
    () => filteredFilms.filter((film) => Boolean(film.title?.en && film.slug && film.year)),
    [filteredFilms]
  );
  const shuffleFilms = searching || filtersActive ? (validFilteredFilms.length > 0 ? validFilteredFilms : validFilms) : validFilms;
  const shuffleDisabled = shuffleFilms.length === 0;
  const activeFilterCount = activeFilterLabels.length;
  const mobileFilterToggleLabel = activeFilterCount > 0 ? `Filter search (${activeFilterCount})` : "Filter search";
  const resolvedCatalogueCount = Math.max(catalogueCount ?? 0, catalogueFilms.length);
  const catalogueCountLabel = `${resolvedCatalogueCount.toLocaleString("en-US")} films`;
  const showSearchStatus = searching && query.trim().length >= 2;
  const searchStatusLabel =
    liveSearchState === "loading"
      ? "Searching the live WikiFlix catalogue..."
      : targetedFilterState === "loading" && filtersActive && !searching && !hasFullCatalogue
        ? "Loading matching films for these filters..."
      : fullCatalogueState === "loading" && !searching
        ? "Loading the full catalogue..."
      : liveSearchState === "error"
        ? "Live search unavailable. Showing local catalogue matches."
        : liveSearchState === "ready"
          ? "Showing live WikiFlix search results."
          : targetedFilterState === "error" && filtersActive && !searching
            ? "Targeted filter lookup unavailable. Loading the full catalogue may be required."
          : null;

  const primaryFilterControls = (
    <>
      <FilterSelect
        ariaLabel="Genres"
        defaultLabel="Genres"
        onChange={(value) => setGenre(value as GenreFilter)}
        options={availableGenreOptions}
        value={genre}
      />
      <FilterSelect ariaLabel="Eras" defaultLabel="Eras" onChange={setEra} options={availableEraOptions} value={era} />
      <FilterSelect
        ariaLabel="Countries"
        defaultLabel="Countries"
        onChange={setCountry}
        options={availableCountryOptions}
        value={country}
      />
      <FilterSelect
        ariaLabel="Languages"
        defaultLabel="Languages"
        onChange={setLanguage}
        options={availableLanguageOptions}
        value={language}
      />
    </>
  );

  const secondaryFilterControls = (
    <>
      <FilterSelect
        ariaLabel="Techniques"
        defaultLabel="Techniques"
        onChange={(value) => setTechnique(value as TechniqueFilter)}
        options={availableTechniqueOptions}
        value={technique}
      />
      <FilterSelect
        ariaLabel="Sound type"
        defaultLabel="Sound type"
        onChange={(value) => setSound(value as SoundFilter)}
        options={soundOptions}
        value={sound}
      />
      <FilterSelect
        ariaLabel="Formats"
        defaultLabel="Types & formats"
        onChange={(value) => setFormat(value as FormatFilter)}
        options={availableFormatOptions}
        value={format}
      />
    </>
  );

  function clearFilters() {
    setGenre("all");
    setTechnique("all");
    setSound("all");
    setEra("all");
    setCountry("all");
    setLanguage("all");
    setFormat("all");
  }

  function resetView() {
    setQuery("");
    clearFilters();
    setSelectedCollection(null);
    scrollPageToTop();
    if (typeof window !== "undefined") {
      const nextUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function showCollection(id: string, title: string, description: string, collectionFilms: FilmRecord[]) {
    clearFilters();
    setQuery("");
    setSelectedCollection({ id, title, description, films: collectionFilms });
    scrollPageToTop();
  }

  async function openAcrossTimeCollection(value?: string) {
    if (!value) {
      const sourceFilms = hasFullCatalogue ? catalogueFilms : await ensureFullCatalogueLoaded();
      const sourceIndexedFilms = buildIndexedFilms(sourceFilms);
      showCollection(
        "across-time",
        "Across Time",
        "Move through film history by decade, from the first moving images to contemporary open cinema.",
        sourceIndexedFilms.filter((item) => item.era !== "unknown").map((item) => item.film)
      );
      return;
    }

    const targetedFilms = await fetchTargetedFilms({ era: value });
    showCollection(
      `across-time-${value}`,
      `The ${value}`,
      "Move through film history by decade, from the first moving images to contemporary open cinema.",
      targetedFilms
    );
  }

  async function openAcrossPlacesCollection(value?: string) {
    if (!value) {
      const sourceFilms = hasFullCatalogue ? catalogueFilms : await ensureFullCatalogueLoaded();
      const sourceIndexedFilms = buildIndexedFilms(sourceFilms);
      showCollection(
        "across-places",
        "Across Places",
        "Browse the catalogue through places, film cultures and production contexts.",
        sourceIndexedFilms.filter((item) => item.countries.length > 0).map((item) => item.film)
      );
      return;
    }

    const targetedFilms = await fetchTargetedFilms({ country: value });
    showCollection(
      `across-places-${value.toLowerCase().replace(/\s+/g, "-")}`,
      value,
      "Browse the catalogue through places, film cultures and production contexts.",
      targetedFilms
    );
  }

  async function openMovementCollection(movementId: string, movementTitle: string, movementDescription: string, movementFilms: FilmRecord[]) {
    const sourceFilms = hasFullCatalogue ? catalogueFilms : await ensureFullCatalogueLoaded();
    const sourceIndexedFilms = buildIndexedFilms(sourceFilms);
    const curatedFilms = resolveMovementFallbackFilms(sourceIndexedFilms, movementId);

    if (curatedFilms.length > 0) {
      showCollection(
        movementId,
        movementTitle,
        movementDescription,
        curatedFilms
      );
      return;
    }

    if (movementFilms.length > 0 && hasFullCatalogue) {
      showCollection(movementId, movementTitle, movementDescription, movementFilms);
      return;
    }

    const targetedFilms = await fetchTargetedFilms({ movement: movementId });
    if (targetedFilms.length > 0) {
      showCollection(movementId, movementTitle, movementDescription, targetedFilms);
    }
  }

  function openRandomFilm() {
    if (shuffleDisabled) {
      return;
    }

    const randomFilm = shuffleFilms[Math.floor(Math.random() * shuffleFilms.length)];

    if (!randomFilm) {
      return;
    }

    router.push(getFilmHref(randomFilm));
  }

  const mostViewedSection = useMemo(() => {
    const section = getSectionByIdOrLabel(homepageSections, ["most-viewed", "popular_entries", "most viewed"]);
    if (section) {
      return {
          ...section,
          label: "Most Viewed",
          description: "The films users are opening and exploring the most.",
          films: section.films
      };
    }

    const fallbackFilms = selectFilmsBySlugOrder(indexedFilms, MOST_VIEWED_COLLECTION.slugs);
    return fallbackFilms.length > 0
      ? {
          id: "most-viewed",
          label: "Most Viewed",
          description: "The films users are opening and exploring the most.",
          films: fallbackFilms
        }
      : null;
  }, [homepageSections, indexedFilms]);

  const recentlyAddedSection = useMemo(() => {
    const section = getSectionByIdOrLabel(homepageSections, ["recently_added", "recently added", "recently_edited"]);
    if (section) {
      return {
          ...section,
          label: "Recently Added",
          description: "The latest additions to the live WikiFlix catalogue.",
          films: section.films
      };
    }

    const fallbackFilms = [...indexedFilms]
      .map((item) => item.film)
      .sort((a, b) => {
        const yearDiff = (b.year ?? 0) - (a.year ?? 0);
        if (yearDiff !== 0) {
          return yearDiff;
        }

        return a.title.en.localeCompare(b.title.en);
      });

    return fallbackFilms.length > 0
      ? {
          id: "recently-added",
          label: "Recently Added",
          description: "The latest additions to the live WikiFlix catalogue.",
          films: fallbackFilms
        }
      : null;
  }, [homepageSections, indexedFilms]);

  const essentialCinemaSection = useMemo(() => {
    const section = getSectionByIdOrLabel(homepageSections, ["highly_ranked", "highly ranked"]);
    if (section) {
      return {
          ...section,
          id: "essential-cinema",
          label: "Essential Cinema",
          description: "Landmark films and widely recognized entry points into the current WikiFlix catalogue.",
          films: section.films
      };
    }

    const fallbackFilms = selectFilmsBySlugOrder(indexedFilms, ESSENTIAL_CINEMA_SLUGS);
    return fallbackFilms.length > 0
      ? {
          id: "essential-cinema",
          label: "Essential Cinema",
          description: "Landmark films and widely recognized entry points into the current WikiFlix catalogue.",
          films: fallbackFilms
        }
      : null;
  }, [homepageSections, indexedFilms]);

  const womenBehindCameraSection = useMemo(() => {
    const section = getSectionByIdOrLabel(homepageSections, ["female-directors", "female directors"]);
    if (section) {
      return {
          ...section,
          id: "women-behind-the-camera",
          label: "Women Behind the Camera",
          description: "Films directed or co-directed by women in the current WikiFlix catalogue.",
          films: section.films
      };
    }

    const fallbackFilms = selectFilmsBySlugOrder(indexedFilms, FEMALE_DIRECTORS_COLLECTION.slugs);
    return fallbackFilms.length > 0
      ? {
          id: "women-behind-the-camera",
          label: "Women Behind the Camera",
          description: "Films directed or co-directed by women in the current WikiFlix catalogue.",
          films: fallbackFilms
        }
      : null;
  }, [homepageSections, indexedFilms]);

  const horrorCultSection = useMemo(() => {
    const horrorSections = ["horror-film", "ghost-film", "satanic-film", "dystopian-film"]
      .map((target) => getSectionByIdOrLabel(homepageSections, [target, target.replace(/-/g, " ")]))
      .filter((section): section is WikiStreamHomepageSection => Boolean(section));

    if (horrorSections.length === 0) {
      const fallbackFilms = indexedFilms
        .filter((item) => {
          const labels = [
            ...item.genres,
            ...(item.film.backendHints?.sectionLabels ?? []).map((value) => value.toLowerCase())
          ];
          return labels.some((label) =>
            /horror|ghost|satanic|dystopian|occult|supernatural|gothic/.test(label)
          );
        })
        .map((item) => item.film);

      if (fallbackFilms.length === 0) {
        return null;
      }

      return {
        id: "horror-cult",
        label: "Horror & Cult",
        description: "Gothic visions, undead cinema, strange experiments and cult titles from the catalogue.",
        films: fallbackFilms
      };
    }

    return {
      id: "horror-cult",
      label: "Horror & Cult",
      description: "Gothic visions, undead cinema, strange experiments and cult titles from the catalogue.",
      films: horrorSections.flatMap((section) => section.films)
    };
  }, [homepageSections, indexedFilms]);

  const musicalsSection = useMemo(() => {
    const section = getSectionByIdOrLabel(homepageSections, ["musical-film", "musical film"]);
    if (section) {
      return {
        ...section,
        id: "musicals",
        label: "Musicals",
        description: "Songs, performances and sound-era spectacles from the open film catalogue.",
        films: section.films
      };
    }

    const fallbackFilms = indexedFilms.filter((item) => item.genres.includes("musical")).map((item) => item.film);
    return fallbackFilms.length > 0
      ? {
          id: "musicals",
          label: "Musicals",
          description: "Songs, performances and sound-era spectacles from the open film catalogue.",
          films: fallbackFilms
        }
      : null;
  }, [homepageSections, indexedFilms]);

  return (
    <>
      <header className="border-b border-white/10 bg-[#0E0D0B] text-[#F6F1E8]">
        <div className="flex w-full items-center justify-between gap-4 px-6 py-5 sm:px-12 lg:px-20">
          <Logo onActivate={resetView} />
          <HeaderNav />
        </div>
      </header>

      <main className="w-full flex-1 bg-[#0E0D0B] px-6 pb-12 pt-7 text-[#F6F1E8] sm:px-12 lg:px-20">
        <section className="mx-auto max-w-[1080px]" aria-label="Catalogue search and filters">
          <div className="mb-9 px-4 text-center sm:mb-10">
            <p className="brand-serif text-[1.38rem] font-semibold leading-[1.36] tracking-[0.01em] text-[#F6F1E8] sm:text-[1.56rem] lg:text-[1.72rem]">
              Explore {catalogueCountLabel} across eras, countries and cinematic languages.
            </p>
          </div>
          <label className="sr-only" htmlFor="site-search">
            Search films
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-[#B9B0A3] after:absolute after:-bottom-1 after:-right-1 after:h-2 after:w-0.5 after:rotate-[-45deg] after:bg-[#B9B0A3]" />
            <input
              className="min-h-16 w-full rounded-md border-2 border-[#D6B15E]/55 bg-[#1E1B17] py-4 pl-14 pr-[8.15rem] text-[16px] text-[#F6F1E8] placeholder:text-[#B9B0A3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A] sm:pr-[10.5rem] sm:text-[18px]"
              id="site-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={isMobileLayout ? "Search films" : "Search films, directors, years, genres..."}
              type="search"
              value={query}
            />
            <div className="absolute inset-y-2 right-2 flex items-center">
              <div aria-hidden="true" className="mr-2 h-8 w-px bg-white/12" />
              <button
                aria-label="Open a random film"
                className={`inline-flex h-[calc(100%-2px)] min-h-[46px] items-center gap-2 rounded-[10px] px-2.5 text-[14px] font-medium transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A] sm:gap-2.5 sm:px-4 sm:text-[16.5px] ${
                  shuffleDisabled
                    ? "cursor-not-allowed text-[#B9B0A3]/55"
                    : "text-[#F6F1E8]/82 hover:bg-white/[0.05] hover:text-[#F6F1E8]"
                }`}
                disabled={shuffleDisabled}
                onClick={openRandomFilm}
                title="Open a random film"
                type="button"
              >
                <Dices aria-hidden="true" className="h-[20px] w-[20px] shrink-0 sm:h-[23px] sm:w-[23px]" strokeWidth={1.9} />
                <span>Shuffle</span>
              </button>
            </div>
          </div>
          {showSearchStatus && searchStatusLabel ? (
            <p className="mt-2 text-center text-[0.94rem] leading-[1.45] text-[#B9B0A3]">{searchStatusLabel}</p>
          ) : null}

          <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5" aria-label="Catalogue filters">
            <div className="sm:hidden">
              <div className="flex justify-center pt-0.5">
                <button
                  aria-controls="mobile-filters-panel"
                  aria-expanded={showMobileFilters}
                  aria-label={showMobileFilters ? "Hide filters" : "Show filters"}
                  className="inline-flex items-center gap-2.5 bg-transparent px-3 py-1.5 text-[15.5px] font-medium text-[#B9B0A3]/92 transition-colors duration-150 hover:text-[#D8D0C4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A]"
                  onClick={() => setShowMobileFilters((current) => !current)}
                  type="button"
                >
                  <span>{mobileFilterToggleLabel}</span>
                  {showMobileFilters ? (
                    <ChevronUp aria-hidden="true" className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} />
                  ) : (
                    <ChevronDown aria-hidden="true" className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} />
                  )}
                </button>
              </div>

              {showMobileFilters ? (
                <div className="mt-4 grid gap-3" id="mobile-filters-panel">
                  {primaryFilterControls}
                  {secondaryFilterControls}
                </div>
              ) : null}
            </div>

            <div className="hidden sm:block">
              <div>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{primaryFilterControls}</div>
              </div>

              {showMoreFilters ? (
                <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4" id="more-filters-panel">
                  <div className="md:col-span-2 xl:col-span-4">
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{secondaryFilterControls}</div>
                  </div>
                </div>
              ) : null}

              <div className="flex justify-center pt-1">
                <button
                  aria-controls="more-filters-panel"
                  aria-expanded={showMoreFilters}
                  aria-label={showMoreFilters ? "Hide more filters" : "Show more filters"}
                  className="inline-flex items-center gap-2.5 bg-transparent px-3 py-1.5 text-[15.5px] font-medium text-[#B9B0A3]/92 transition-colors duration-150 hover:text-[#D8D0C4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A] sm:text-[16px]"
                  onClick={() => setShowMoreFilters((current) => !current)}
                  type="button"
                >
                  <span>More filters</span>
                  {showMoreFilters ? (
                    <ChevronUp aria-hidden="true" className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} />
                  ) : (
                    <ChevronDown aria-hidden="true" className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {filtersActive ? (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#B9B0A3]">
              {activeFilterLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
              <button className="font-semibold text-[#E7C66A] underline-offset-4 hover:underline" onClick={clearFilters} type="button">
                Clear filters
              </button>
            </div>
          ) : null}
        </section>

        <section className="mt-5 rounded-lg border border-white/10 bg-[#161411] px-6 py-5 sm:px-8">
          <h2 className="sr-only">{BRAND.name}</h2>
          <p className="max-w-6xl text-[1rem] leading-[1.55] text-[#F6F1E8]">
            WikiFlix Redesign Concept is an independent open-source UX/UI proposal inspired by the existing WikiFlix
            project. The goal is not to replace the original project,
            <br className="hidden sm:block" /> but to explore how its interface could become more accessible, editorial and
            transparent for a wider public.
          </p>
        </section>

        {singleResultMode ? (
          <section className="mt-10 space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-[2.125rem] font-semibold leading-[1.1]" id="filtered-results">
                  {resultTitle}
                </h1>
                {resultDescription ? (
                  <p className="mt-2 max-w-3xl text-[1rem] leading-[1.618] text-[#B9B0A3]">{resultDescription}</p>
                ) : null}
                <p className="mt-2 text-[1rem] leading-[1.618] text-[#B9B0A3]">
                  {resultFilms.length === 0
                    ? "No films found"
                    : `${resultFilms.length} film${resultFilms.length === 1 ? "" : "s"} found`}
                </p>
              </div>
              <div className="flex gap-3">
                {singleResultMode ? (
                  <button
                    className="text-sm font-semibold text-[#E7C66A] underline-offset-4 hover:underline"
                    onClick={resetView}
                    type="button"
                  >
                    Back to home
                  </button>
                ) : null}
              </div>
            </div>
            <FilmGrid films={resultFilms} labelledBy="filtered-results" />
          </section>
        ) : (
            <div className="mt-12 space-y-14">
              {mostViewedSection ? <DirectSections onOpenCollection={showCollection} sections={[mostViewedSection]} /> : null}
              {recentlyAddedSection ? <DirectSections onOpenCollection={showCollection} sections={[recentlyAddedSection]} /> : null}
              {curatedMovementCollections.length > 0 ? (
                <MovementCarousel
                  collections={curatedMovementCollections}
                  description="Trace cinematic movements, experimental currents and formal traditions represented in the catalogue."
                  onOpenCollection={openMovementCollection}
                  title="Movements"
                />
              ) : (
                <FixedHomepageBlock
                  description="Trace cinematic movements, experimental currents and formal traditions represented in the catalogue."
                  title="Movements"
                >
                  <UnavailableHomepageSection copy="Movement groupings are not available from the current catalogue response." />
                </FixedHomepageBlock>
              )}
              {essentialCinemaSection ? <DirectSections onOpenCollection={showCollection} sections={[essentialCinemaSection]} /> : null}
              {womenBehindCameraSection ? <DirectSections onOpenCollection={showCollection} sections={[womenBehindCameraSection]} /> : null}
              {curatedAcrossTimeItems.length > 0 ? (
                <NavigationCarousel
                  description="Move through film history by decade, from the first moving images to contemporary open cinema."
                  items={curatedAcrossTimeItems}
                  onOpenCollection={() => void openAcrossTimeCollection()}
                  onSelect={(value) => void openAcrossTimeCollection(value)}
                  title="Across Time"
                />
              ) : (
                <FixedHomepageBlock
                  description="Move through film history by decade, from the first moving images to contemporary open cinema."
                  title="Across Time"
                >
                  <UnavailableHomepageSection copy="Decade navigation is not available from the current catalogue response." />
                </FixedHomepageBlock>
              )}
              {horrorCultSection ? <DirectSections onOpenCollection={showCollection} sections={[horrorCultSection]} /> : null}
              {curatedAcrossPlaceItems.length > 0 ? (
                <NavigationCarousel
                  description="Browse the catalogue through places, film cultures and production contexts."
                  items={curatedAcrossPlaceItems}
                  onOpenCollection={() => void openAcrossPlacesCollection()}
                  onSelect={(value) => void openAcrossPlacesCollection(value)}
                  title="Across Places"
                />
              ) : (
                <FixedHomepageBlock
                  description="Browse the catalogue through places, film cultures and production contexts."
                  title="Across Places"
                >
                  <UnavailableHomepageSection copy="Place-based navigation is not available from the current catalogue response." />
                </FixedHomepageBlock>
              )}
              {musicalsSection ? <DirectSections onOpenCollection={showCollection} sections={[musicalsSection]} /> : null}
          </div>
        )}
      </main>
    </>
  );
}

function FixedHomepageBlock({
  children,
  description,
  title
}: {
  children: React.ReactNode;
  description: string;
  title: string;
}) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-[2.125rem] font-semibold leading-[1.1]">{title}</h2>
        <p className="mt-2 max-w-4xl text-[1.1875rem] leading-[1.64] text-[#B9B0A3] sm:text-[1.25rem]">{description}</p>
      </div>
      {children}
    </section>
  );
}

function UnavailableHomepageSection({ copy }: { copy: string }) {
  return <p className="rounded-lg border border-white/10 bg-[#161411] p-6 text-[#B9B0A3]">{copy}</p>;
}

function DirectSections({
  onOpenCollection,
  sections
}: {
  onOpenCollection: (id: string, title: string, description: string, films: FilmRecord[]) => void;
  sections: WikiStreamHomepageSection[];
}) {
  return (
    <>
      {sections.map((section) => {
        if (section.films.length === 0) {
          return null;
        }

        return (
          <section className="space-y-5" key={section.id}>
            <div>
              <h2 className="text-[2.125rem] font-semibold leading-[1.1]" id={section.id}>
                <button
                  className="text-left underline-offset-4 hover:underline"
                  onClick={() => onOpenCollection(section.id, section.label, section.description, section.films)}
                  type="button"
                >
                  {section.label}
                </button>
              </h2>
              <p className="mt-2 max-w-4xl text-[1.1875rem] leading-[1.64] text-[#B9B0A3] sm:text-[1.25rem]">
                {section.description}
              </p>
            </div>
            <FilmCarousel films={getDirectSectionPreviewFilms(section)} labelledBy={section.id} />
          </section>
        );
      })}
    </>
  );
}

function FilterSelect({
  ariaLabel,
  defaultLabel,
  value,
  options,
  onChange
}: {
  ariaLabel: string;
  defaultLabel: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();
  const selectedOption = options.find((option) => option.value === value) ?? options[0];
  const displayLabel = value === "all" ? defaultLabel : selectedOption.label;

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (!buttonRef.current?.contains(target) && !listRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  function choose(nextValue: string) {
    onChange(nextValue);
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div className="relative min-w-0 overflow-visible">
      <button
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        className={`flex min-h-[50px] w-full min-w-0 items-center justify-between gap-4 rounded-lg border px-5 text-left text-[15px] leading-none transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A] ${
          open
            ? defaultLabel === "Techniques" || defaultLabel === "Sound type" || defaultLabel === "Formats"
              ? "border-[#D6B15E]/45 bg-[#161411]/80 text-[#F6F1E8]"
              : "border-[#D6B15E]/55 bg-[#161411] text-[#F6F1E8]"
            : value !== "all"
              ? defaultLabel === "Techniques" || defaultLabel === "Sound type" || defaultLabel === "Formats"
                ? "border-[#8f7650]/60 bg-transparent text-[#F6F1E8] hover:border-[#D6B15E]/40 hover:bg-[#161411]/55"
                : "border-[#8f7650]/70 bg-[#161411] text-[#F6F1E8] hover:border-[#D6B15E]/45"
              : defaultLabel === "Techniques" || defaultLabel === "Sound type" || defaultLabel === "Formats"
                ? "border-white/[0.14] bg-transparent text-[#F6F1E8] hover:border-white/22 hover:bg-[#161411]/45"
                : "border-white/[0.14] bg-[#12100D] text-[#F6F1E8] hover:border-white/25 hover:bg-[#161411]"
        }`}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
        ref={buttonRef}
        type="button"
      >
        <span className="truncate pr-2">{displayLabel}</span>
        <span
          aria-hidden="true"
          className={`h-2.5 w-2.5 shrink-0 rotate-45 border-b border-r transition-transform duration-150 ${
            open ? "translate-y-0.5 rotate-[225deg] border-[#E7C66A]" : "-translate-y-0.5 border-[#B9B0A3]"
          }`}
        />
      </button>

      {open ? (
        <div
          className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-lg border border-white/15 bg-[#1E1B17] py-1 text-[14px] shadow-[0_14px_32px_rgba(0,0,0,0.22)]"
          id={listboxId}
          ref={listRef}
          role="listbox"
          tabIndex={-1}
        >
          {options.map((option) => {
            const selected = option.value === value;

            return (
              <button
                aria-selected={selected}
                className={`flex min-h-10 w-full items-center justify-between px-4 text-left transition-colors duration-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-inset focus-visible:outline-[#E7C66A] ${
                  selected ? "bg-[#D6B15E]/10 text-[#E7C66A]" : "text-[#F6F1E8] hover:bg-white/[0.06]"
                }`}
                key={option.value}
                onClick={() => choose(option.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setOpen(false);
                    buttonRef.current?.focus();
                  }
                }}
                role="option"
                type="button"
              >
                <span>{option.label}</span>
                {selected ? (
                  <span aria-hidden="true" className="text-xs text-[#E7C66A]">
                    Selected
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
    );
  }

