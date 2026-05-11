import Link from "next/link";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";

const sources = [
  {
    name: "Internet Archive",
    description: "Provides video files, source item pages and embeddable players for the initial MVP catalogue."
  },
  {
    name: "Wikidata",
    description: "Will provide structured identity, year, director, genre, duration, country and language metadata."
  },
  {
    name: "Wikipedia",
    description: "Will provide textual extracts and article links where a film can be confidently matched."
  },
  {
    name: "Wikimedia Commons",
    description: "Will provide images, posters, file pages, license labels and attribution data."
  },
  {
    name: "Redesign dataset",
    description: "Normalizes source references and exposes data quality warnings, rights warnings and completeness signals."
  }
];

export default function SourcesPage() {
  return (
    <>
      <header className="bg-[#111] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Logo />
          <HeaderNav />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Link className="text-sm font-semibold text-muted hover:text-ink" href="/">
          Back to catalogue
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-normal">Sources and Data Logic</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          Internet Archive provides video files and players. Wikidata will provide structured identity and metadata.
          Wikipedia will provide textual extracts. Wikimedia Commons will provide images, posters and media license data.
          WikiFlix Redesign Concept normalizes data and exposes quality warnings.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {sources.map((source) => (
            <article className="rounded-lg border border-line bg-[#fbfaf7] p-5" key={source.name}>
              <h2 className="text-xl font-semibold">{source.name}</h2>
              <p className="mt-2 leading-7 text-muted">{source.description}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
