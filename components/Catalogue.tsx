"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp, Dices } from "lucide-react";
import { FilmCarousel, FilmGrid, MovementCarousel, NavigationCarousel, NavigationGrid } from "@/components/CatalogueCarousels";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";
import {
  buildEditorialSections,
  buildIndexedFilms,
  DECADE_NAVIGATION_IMAGES,
  FEMALE_DIRECTORS_COLLECTION,
  formatDefinitions,
  genreDefinitions,
  type FormatFilter,
  type GenreFilter,
  type IndexedFilm,
  type MovementCollection,
  MOVEMENT_COLLECTIONS,
  MOVEMENT_NAVIGATION_IMAGES,
  MOST_VIEWED_COLLECTION,
  type Option,
  PLACE_NAVIGATION_IMAGES,
  type SectionDefinition,
  soundOptions,
  sortDecades,
  type SoundFilter,
  type TechniqueFilter,
  techniqueDefinitions
} from "@/lib/catalogue-config";
import { FILM_VIEW_HISTORY_UPDATED_EVENT, getMostViewedFilms, readFilmViewStats, type FilmViewStats } from "@/lib/film-view-history";
import { filmMatchesSearch } from "@/lib/filters";
import type { FilmRecord } from "@/lib/types";

type CollectionState = {
  id: string;
  title: string;
  description?: string;
  films: FilmRecord[];
};

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

export function Catalogue({ films }: { films: FilmRecord[] }) {
  const router = useRouter();
  const indexedFilms = useMemo(() => buildIndexedFilms(films), [films]);
  const [filmViewStats, setFilmViewStats] = useState<FilmViewStats>({});
  const mostViewedFilms = useMemo(() => getMostViewedFilms(indexedFilms.map((item) => item.film), filmViewStats), [filmViewStats, indexedFilms]);
  const editorialSections = useMemo(() => buildEditorialSections(mostViewedFilms), [mostViewedFilms]);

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

  useEffect(() => {
    const syncFilmViewStats = () => {
      setFilmViewStats(readFilmViewStats());
    };

    syncFilmViewStats();
    window.addEventListener(FILM_VIEW_HISTORY_UPDATED_EVENT, syncFilmViewStats);
    window.addEventListener("storage", syncFilmViewStats);

    return () => {
      window.removeEventListener(FILM_VIEW_HISTORY_UPDATED_EVENT, syncFilmViewStats);
      window.removeEventListener("storage", syncFilmViewStats);
    };
  }, []);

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
    const available = new Set(indexedFilms.flatMap((item) => item.genres));
    return [{ value: "all", label: "All genres & subgenres" }, ...genreDefinitions.filter((option) => available.has(option.value))];
  }, [indexedFilms]);

  const availableTechniqueOptions = useMemo<Array<Option<TechniqueFilter>>>(() => {
    const available = new Set(indexedFilms.flatMap((item) => item.techniques));
    return [{ value: "all", label: "All techniques" }, ...techniqueDefinitions.filter((option) => available.has(option.value))];
  }, [indexedFilms]);

  const availableEraOptions = useMemo<Array<Option<string>>>(() => {
    const decades = unique(indexedFilms.map((item) => item.era).filter((value) => value !== "unknown")).sort(sortDecades);
    const options = [{ value: "all", label: "All eras" }, ...decades.map((value) => ({ value, label: value }))];
    if (indexedFilms.some((item) => item.era === "unknown" || !item.film.year)) {
      options.push({ value: "unknown", label: "Unknown" });
    }
    return options;
  }, [indexedFilms]);

  const availableCountryOptions = useMemo<Array<Option<string>>>(() => {
    const values = unique(indexedFilms.flatMap((item) => item.countries)).sort((a, b) => a.localeCompare(b));
    return [{ value: "all", label: "All countries & regions" }, ...values.map((value) => ({ value, label: value }))];
  }, [indexedFilms]);

  const availableLanguageOptions = useMemo<Array<Option<string>>>(() => {
    const values = unique(indexedFilms.flatMap((item) => item.languages)).sort((a, b) => a.localeCompare(b));
    return [{ value: "all", label: "All languages" }, ...values.map((value) => ({ value, label: value }))];
  }, [indexedFilms]);

  const availableFormatOptions = useMemo<Array<Option<FormatFilter>>>(() => {
    const available = new Set(indexedFilms.flatMap((item) => item.formats));
    return [{ value: "all", label: "All types & formats" }, ...formatDefinitions.filter((option) => available.has(option.value))];
  }, [indexedFilms]);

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

  const filteredFilms = useMemo(() => {
    return indexedFilms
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
  }, [country, era, format, genre, indexedFilms, language, query, sound, technique]);

  const decadeNavigationItems = useMemo(
    () =>
      unique(indexedFilms.map((item) => item.era).filter((value) => value !== "unknown"))
        .sort(sortDecades)
        .map((value) => ({
          value,
          label: `The ${value}`,
          count: indexedFilms.filter((item) => item.era === value).length,
          imageUrl: DECADE_NAVIGATION_IMAGES[value]
        }))
        .filter((item) => item.count > 0),
    [indexedFilms]
  );

  const placeNavigationItems = useMemo(
    () =>
      unique(indexedFilms.flatMap((item) => item.countries))
        .sort((a, b) => a.localeCompare(b))
        .map((value) => ({
          value,
          label: value,
          count: indexedFilms.filter((item) => item.countries.includes(value)).length,
          imageUrl: PLACE_NAVIGATION_IMAGES[value]
        }))
        .filter((item) => item.count > 0),
    [indexedFilms]
  );

  const movementItems = useMemo<Array<MovementCollection & { films: FilmRecord[]; imageUrl?: string }>>(
    () =>
      MOVEMENT_COLLECTIONS.reduce<Array<MovementCollection & { films: FilmRecord[]; imageUrl?: string }>>(
        (collections, movement) => {
          const movementFilms = movement.slugs
            .map((slug) => indexedFilms.find((item) => item.film.slug === slug)?.film)
            .filter((film): film is FilmRecord => Boolean(film));

          if (movementFilms.length === 0) {
            return collections;
          }

          collections.push({
            ...movement,
            films: movementFilms,
            imageUrl: MOVEMENT_NAVIGATION_IMAGES[movement.id]
          });

          return collections;
        },
        []
      ),
    [indexedFilms]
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
    () => films.filter((film) => Boolean(film.title?.en && film.slug && film.year)),
    [films]
  );
  const validFilteredFilms = useMemo(
    () => filteredFilms.filter((film) => Boolean(film.title?.en && film.slug && film.year)),
    [filteredFilms]
  );
  const shuffleFilms = searching || filtersActive ? (validFilteredFilms.length > 0 ? validFilteredFilms : validFilms) : validFilms;
  const shuffleDisabled = shuffleFilms.length === 0;
  const activeFilterCount = activeFilterLabels.length;
  const mobileFilterToggleLabel = activeFilterCount > 0 ? `Filter search (${activeFilterCount})` : "Filter search";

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
      {availableCountryOptions.length > 1 ? (
        <FilterSelect
          ariaLabel="Countries"
          defaultLabel="Countries"
          onChange={setCountry}
          options={availableCountryOptions}
          value={country}
        />
      ) : null}
      {availableLanguageOptions.length > 1 ? (
        <FilterSelect
          ariaLabel="Languages"
          defaultLabel="Languages"
          onChange={setLanguage}
          options={availableLanguageOptions}
          value={language}
        />
      ) : null}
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
      {availableFormatOptions.length > 1 ? (
        <FilterSelect
          ariaLabel="Formats"
          defaultLabel="Formats"
          onChange={(value) => setFormat(value as FormatFilter)}
          options={availableFormatOptions}
          value={format}
        />
      ) : null}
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
    if (typeof window !== "undefined") {
      const nextUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function showCollection(id: string, title: string, description: string, collectionFilms: FilmRecord[]) {
    clearFilters();
    setQuery("");
    setSelectedCollection({ id, title, description, films: collectionFilms });
  }

  function openRandomFilm() {
    if (shuffleDisabled) {
      return;
    }

    const randomFilm = shuffleFilms[Math.floor(Math.random() * shuffleFilms.length)];

    if (!randomFilm) {
      return;
    }

    router.push(`/film/${randomFilm.slug}`);
  }

  const topEditorialGroup = editorialSections.filter((section) =>
    ["recently_added", MOST_VIEWED_COLLECTION.id, "essential_cinema"].includes(section.id)
  );
  const betweenTimeAndPlacesGroup = editorialSections.filter((section) => section.id === FEMALE_DIRECTORS_COLLECTION.id);
  const betweenPlacesAndMovementsGroup = editorialSections.filter((section) => section.id === "family_animation");
  const postMovementGroup = editorialSections.filter((section) => section.id === "forgotten_gems");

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
              Explore over 130 films across eras, countries and cinematic languages.
            </p>
          </div>
          <label className="sr-only" htmlFor="site-search">
            Search films
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-[#B9B0A3] after:absolute after:-bottom-1 after:-right-1 after:h-2 after:w-0.5 after:rotate-[-45deg] after:bg-[#B9B0A3]" />
            <input
              className="min-h-16 w-full rounded-md border-2 border-[#8f7650]/75 bg-[#1E1B17] py-4 pl-14 pr-[8.15rem] text-[16px] text-[#F6F1E8] placeholder:text-[#B9B0A3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A] sm:pr-[10.5rem] sm:text-[18px]"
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
            <EditorialSections onOpenCollection={showCollection} sections={topEditorialGroup} indexedFilms={indexedFilms} />
              {decadeNavigationItems.length > 0 ? (
                <NavigationCarousel
                description="Move through the catalogue across decades, from silent-era records to genre and cult cinema."
                items={decadeNavigationItems}
                onOpenCollection={() =>
                  showCollection(
                    "across-time",
                    "Across Time",
                    "Move through the catalogue across decades, from silent-era records to genre and cult cinema.",
                    indexedFilms.filter((item) => item.era !== "unknown").map((item) => item.film)
                  )
                }
                onSelect={(value) => setEra(value)}
                  title="Across Time"
                />
              ) : null}
              <EditorialSections onOpenCollection={showCollection} sections={betweenTimeAndPlacesGroup} indexedFilms={indexedFilms} />
              {placeNavigationItems.length > 0 ? (
                <NavigationGrid
                description="Explore films through countries, production contexts and film geographies."
                items={placeNavigationItems}
                onOpenCollection={() =>
                  showCollection(
                    "across-places",
                    "Across Places",
                    "Explore films through countries, production contexts and film geographies.",
                    indexedFilms.filter((item) => item.countries.length > 0).map((item) => item.film)
                  )
                }
                onSelect={(value) => setCountry(value)}
                title="Across Places"
              />
            ) : null}
            <EditorialSections
              onOpenCollection={showCollection}
              sections={betweenPlacesAndMovementsGroup}
              indexedFilms={indexedFilms}
            />
            {movementItems.length > 0 ? (
              <MovementCarousel
                collections={movementItems}
                onOpenCollection={showCollection}
                title="Movements"
                description="Editorial pathways through avant-garde, surrealist and experimental cinema."
              />
            ) : null}
            <EditorialSections onOpenCollection={showCollection} sections={postMovementGroup} indexedFilms={indexedFilms} />
          </div>
        )}
      </main>
    </>
  );
}

function EditorialSections({
  indexedFilms,
  onOpenCollection,
  sections
}: {
  indexedFilms: IndexedFilm[];
  onOpenCollection: (id: string, title: string, description: string, films: FilmRecord[]) => void;
  sections: SectionDefinition[];
}) {
  return (
    <>
      {sections.map((section) => {
        const sectionFilms = section.getFilms(indexedFilms);

        if (sectionFilms.length === 0) {
          return null;
        }

        return (
          <section className="space-y-5" key={section.id}>
            <div>
              <h2 className="text-[2.125rem] font-semibold leading-[1.1]" id={section.id}>
                <button
                  className="text-left underline-offset-4 hover:underline"
                  onClick={() => onOpenCollection(section.id, section.label, section.description, sectionFilms)}
                  type="button"
                >
                  {section.label}
                </button>
              </h2>
                <p className="mt-2 max-w-4xl text-[1.1875rem] leading-[1.64] text-[#B9B0A3] sm:text-[1.25rem]">{section.description}</p>
            </div>
            <FilmCarousel films={sectionFilms} labelledBy={section.id} />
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

