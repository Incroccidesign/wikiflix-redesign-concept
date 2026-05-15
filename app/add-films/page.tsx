import { AddFilmsWorkspace } from "@/components/AddFilmsWorkspace";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { type CandidateFilm } from "@/lib/add-films-workflow";
import { getWikiStreamCandidateItems } from "@/lib/wikistream-client";
import { mapWikiStreamCandidateToCandidateFilm } from "@/lib/wikistream-mappers";

export const dynamic = "force-dynamic";
const PAGE_SIZE = 25;

const fallbackFilmCandidates: CandidateFilm[] = [
  {
    title: "Dead Souls",
    year: 1909,
    minutes: 19,
    sites: 19,
    wikidataId: "Q4310512",
    platformStatus: { internet_archive: "missing", commons: "missing", youtube: "missing" }
  },
  {
    title: "Drama in Moscow",
    year: 1906,
    minutes: 19,
    sites: 19,
    platformStatus: { internet_archive: "missing", commons: "missing", youtube: "missing" }
  },
  {
    title: "Cimarron",
    year: 1960,
    minutes: 147,
    sites: 18,
    platformStatus: { internet_archive: "found", commons: "missing", youtube: "missing" }
  },
  {
    title: "The Yankee Doodle Mouse",
    year: 1943,
    minutes: 8,
    sites: 18,
    platformStatus: { internet_archive: "missing", commons: "found", youtube: "missing" }
  },
  {
    title: "Lonesome Ghosts",
    year: 1937,
    minutes: 9,
    sites: 18,
    platformStatus: { internet_archive: "missing", commons: "found", youtube: "missing" }
  },
  {
    title: "Anna Karenina",
    year: 1914,
    minutes: 90,
    sites: 18,
    platformStatus: { internet_archive: "missing", commons: "found", youtube: "missing" }
  },
  {
    title: "In Old California",
    year: 1910,
    minutes: 17,
    sites: 17,
    platformStatus: { internet_archive: "missing", commons: "missing", youtube: "missing" }
  },
  {
    title: "Eugene Onegin",
    year: 1911,
    minutes: 17,
    sites: 17,
    platformStatus: { internet_archive: "missing", commons: "missing", youtube: "missing" }
  },
  {
    title: "After Many Years",
    year: 1908,
    minutes: 16,
    sites: 16,
    platformStatus: { internet_archive: "missing", commons: "missing", youtube: "missing" }
  },
  {
    title: "A Nest of Noblemen",
    year: 1914,
    minutes: 15,
    sites: 15,
    platformStatus: { internet_archive: "missing", commons: "missing", youtube: "missing" }
  }
];

async function getCandidateFilms(page: number): Promise<{ films: CandidateFilm[]; total: number }> {
  const offset = (page - 1) * PAGE_SIZE;

  try {
    const { items, total } = await getWikiStreamCandidateItems(PAGE_SIZE, offset);
    const mapped = items
      .map(mapWikiStreamCandidateToCandidateFilm)
      .filter((item) => item.title.trim() !== "" && item.year > 0);

    return {
      films: mapped.length > 0 ? mapped : fallbackFilmCandidates.slice(0, PAGE_SIZE),
      total: total > 0 ? total : fallbackFilmCandidates.length
    };
  } catch (error) {
    console.error("WikiStream candidate fetch failed, using fallback demo candidates.", error);
    return {
      films: fallbackFilmCandidates.slice(offset, offset + PAGE_SIZE),
      total: fallbackFilmCandidates.length
    };
  }
}

export default async function AddFilmsPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const rawPage = Array.isArray(resolvedSearchParams.page) ? resolvedSearchParams.page[0] : resolvedSearchParams.page;
  const parsedPage = Number.parseInt(rawPage ?? "1", 10);
  const requestedPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  let { films: filmCandidates, total } = await getCandidateFilms(requestedPage);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);

  if (currentPage !== requestedPage) {
    const result = await getCandidateFilms(currentPage);
    filmCandidates = result.films;
    total = result.total;
  }

  return (
    <>
      <header className="border-b border-white/10 bg-[#0E0D0B] text-[#F6F1E8]">
        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-12 lg:px-20">
          <Logo />
          <HeaderNav />
        </div>
      </header>

      <main className="w-full flex-1 bg-[#0E0D0B] px-6 py-8 text-[#F6F1E8] sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-6xl">
          <h1 className="text-[2.125rem] font-semibold leading-[1.1] sm:text-[3.25rem]">Add films to WikiFlix</h1>

          <div className="mt-8 max-w-4xl space-y-4 text-[1.06rem] leading-[1.75] text-[#D8D0C4]">
            <p>
              Connect missing films to reliable video sources on Wikidata. Once updated, WikiFlix will import them
              automatically and they should appear in the library within about one hour.
            </p>
            <p>Follow the steps below to add the source and complete the film record where needed.</p>
          </div>

          <AddFilmsWorkspace
            currentPage={currentPage}
            films={filmCandidates}
            totalCandidates={total}
            totalPages={totalPages}
          />
        </div>
      </main>
    </>
  );
}
