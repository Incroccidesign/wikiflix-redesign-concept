import Link from "next/link";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";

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

          <h1 className="mt-6 text-[2.125rem] font-semibold leading-[1.1] sm:text-[3.25rem]">About WikiFlix</h1>

          <div className="mt-8 space-y-6 text-[1.05rem] leading-[1.75] text-[#D8D0C4]">
            <p>
              WikiFlix is an open cinema catalogue that explores films through public data, archival sources and cinematic
              history.
            </p>
            <p>
              This redesign prototype combines information from Wikidata, Wikimedia Commons, Wikipedia and Internet Archive
              to make films easier to browse across eras, countries, formats and cinematic languages.
            </p>
            <p>The project focuses on discovery, editorial collections and a more visual way to navigate open cinema.</p>
            <p>
              Data and media rights are treated conservatively: posters, videos and metadata may require manual review
              before reuse.
            </p>
          </div>

          <section className="mt-10 rounded-lg border border-white/10 bg-[#161411] px-6 py-5">
            <h2 className="text-[1.618rem] font-semibold leading-tight">GitHub</h2>
            <p className="mt-3 text-[#B9B0A3]">GitHub repository coming soon.</p>
          </section>
        </div>
      </main>
    </>
  );
}
