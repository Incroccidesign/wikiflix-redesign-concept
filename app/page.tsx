import { Catalogue } from "@/components/Catalogue";
import { getFilms } from "@/lib/films";
import {
  readGeneratedFilterIndex,
  readGeneratedHomepageSectionsResolved,
  readGeneratedManifest
} from "@/lib/generated-runtime";
import { getWikiStreamMainPageData } from "@/lib/wikistream-client";
import {
  mapWikiStreamMainPageToHomepageSections,
  type WikiStreamHomepageSection
} from "@/lib/wikistream-mappers";

export const revalidate = 3600;

export default async function Home() {
  let films = [] as Awaited<ReturnType<typeof getFilms>>;
  let homepageSections: WikiStreamHomepageSection[] = [];
  let catalogueCount = 0;
  const generatedFilterIndex = await readGeneratedFilterIndex();

  const generatedHomepageSections = await readGeneratedHomepageSectionsResolved();
  const generatedManifest = await readGeneratedManifest();

  if (generatedHomepageSections && generatedHomepageSections.length > 0) {
    homepageSections = generatedHomepageSections;
    const homepageFilmsBySlug = new Map(generatedHomepageSections.flatMap((section) => section.films).map((film) => [film.slug, film]));
    films = Array.from(homepageFilmsBySlug.values());
  }

  if (typeof generatedManifest?.filmCount === "number" && generatedManifest.filmCount > catalogueCount) {
    catalogueCount = generatedManifest.filmCount;
  }

  if (homepageSections.length > 0) {
    return (
      <Catalogue
        catalogueCount={catalogueCount}
        films={films}
        generatedFilterIndex={generatedFilterIndex ?? undefined}
        homepageSections={homepageSections}
      />
    );
  }

  films = await getFilms();
  catalogueCount = Math.max(catalogueCount, films.length);

  try {
    const mainPageData = await getWikiStreamMainPageData();
    homepageSections = mapWikiStreamMainPageToHomepageSections(mainPageData, films);
    if (catalogueCount === 0 && typeof mainPageData.entry_total === "number") {
      catalogueCount = mainPageData.entry_total;
    }
  } catch (error) {
    if (!(error instanceof Error && error.name === "AbortError")) {
      console.error("WikiStream homepage fetch failed, using local homepage sections.", error);
    }
  }

  return (
    <Catalogue
      catalogueCount={catalogueCount}
      films={films}
      generatedFilterIndex={generatedFilterIndex ?? undefined}
      homepageSections={homepageSections}
    />
  );
}
