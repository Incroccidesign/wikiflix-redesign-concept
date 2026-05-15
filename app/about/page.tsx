import Link from "next/link";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";

export default function AboutPage() {
  return (
    <>
      <header className="border-b border-white/10 bg-[#0E0D0B] text-[#F6F1E8]">
        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-12 lg:px-20">
          <Logo />
          <HeaderNav />
        </div>
      </header>

      <main className="w-full flex-1 bg-[#0E0D0B] px-6 py-8 text-[#F6F1E8] sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-4xl">
          <Link className="text-sm font-semibold text-[#B9B0A3] underline-offset-4 hover:text-[#F6F1E8] hover:underline" href="/">
            Back to catalogue
          </Link>

          <div className="mt-6 rounded-lg border border-[#8F7650]/40 bg-[#161411] px-5 py-4 text-sm leading-6 text-[#D8D0C4]">
            {BRAND.disclaimer}
          </div>

          <h1 className="mt-6 text-[2.125rem] font-semibold leading-[1.1] sm:text-[3.25rem]">About WikiFlix</h1>

          <div className="mt-8 space-y-6 text-[1.05rem] leading-[1.75] text-[#D8D0C4]">
            <p>
              WikiFlix is an open film discovery platform for exploring public-domain and openly accessible cinema.
            </p>
            <p>
              It brings together films from different eras, countries, languages and cinematic traditions, making it easier
              to search, browse and rediscover works that are available through open knowledge and public media sources.
            </p>
            <p>
              The catalogue spans early moving images, silent cinema, animation, documentary, experimental works, genre
              films, classic features and contemporary open projects.
            </p>
          </div>

          <section className="mt-12">
            <h2 className="text-[1.618rem] font-semibold leading-tight">Discover open cinema</h2>
            <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.75] text-[#D8D0C4]">
              <p>WikiFlix is designed to make open cinema easier to navigate.</p>
              <p>
                Users can search for specific films, browse popular and recently added titles, explore cinema history by
                decade, move across countries and production contexts, or follow curated paths through movements, genres
                and landmark works.
              </p>
              <p>
                Rather than presenting films only as a database, WikiFlix offers multiple ways to enter the catalogue and
                discover connections between works, periods, places and cinematic languages.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[1.618rem] font-semibold leading-tight">Catalogue and sources</h2>
            <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.75] text-[#D8D0C4]">
              <p>
                The WikiFlix catalogue is built around film metadata and media references from open and publicly
                accessible sources.
              </p>
              <p>
                Film entries may include information such as title, year, duration, country, language, genre, director,
                source links, Wikidata references, media availability and thumbnail data.
              </p>
              <p>
                These layers help connect films to broader open knowledge ecosystems and make the catalogue easier to
                search, expand and verify.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[1.618rem] font-semibold leading-tight">Explore by paths</h2>
            <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.75] text-[#D8D0C4]">
              <p>WikiFlix supports different discovery paths for different kinds of users.</p>
              <p>
                A visitor can start from the most viewed films, check the latest additions, explore essential works,
                browse films by decade, move across places, or follow movement-based paths such as avant-garde,
                experimental film, surrealist cinema, cinema pur, absolute film and city symphony film.
              </p>
              <p>
                These paths are intended to make the catalogue accessible both to casual viewers and to people interested
                in film history, open culture and cinematic research.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[1.618rem] font-semibold leading-tight">Add films</h2>
            <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.75] text-[#D8D0C4]">
              <p>WikiFlix can grow through the addition of new films and improved metadata.</p>
              <p>
                Adding a film means connecting reliable information about the work with available media sources and open
                references. This may include checking the film title, year, Wikidata ID, source link, country, language,
                genre, duration, image availability and rights-related information.
              </p>
              <p>
                A clear loading process helps keep the catalogue understandable, transparent and easier to maintain over
                time.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
