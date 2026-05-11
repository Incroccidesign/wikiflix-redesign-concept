import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/Badge";
import { FilmPlayer } from "@/components/FilmPlayer";
import { FilmViewTracker } from "@/components/FilmViewTracker";
import { HeaderNav } from "@/components/HeaderNav";
import { Logo } from "@/components/Logo";
import { getFilmDisplayDurationMinutes } from "@/lib/duration";
import { formatHumanDuration } from "@/lib/film-card-preview";
import { getFilmBySlug, getFilms } from "@/lib/films";
import { getLocalizedText } from "@/lib/i18n";
import type { FilmRecord } from "@/lib/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type Person = {
  name: string;
  character?: string;
  imageUrl?: string;
  wikipediaUrl?: string;
};

function labelFromValue(value?: string | null) {
  if (!value) return "Unknown";
  if (value === "claimed_public_domain") return "Claimed public domain";
  if (value === "needs_manual_review") return "Needs manual review";
  if (value === "internet_archive") return "Internet Archive";
  if (value === "unknown") return "Sound unknown";
  return value.replace(/_/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function directorItems(film: FilmRecord): Person[] {
  if (film.people.directors.length > 0) {
    return film.people.directors.map((person) => ({
      name: person.name,
      imageUrl: person.imageUrl ?? undefined,
      wikipediaUrl: person.wikipediaUrl ?? undefined
    }));
  }

  return film.metadata.directors.map((name) => ({ name }));
}

function castItems(film: FilmRecord): Person[] {
  if (film.people.cast.length > 0) {
    return film.people.cast.map((person) => ({
      name: person.name,
      character: person.character ?? undefined,
      imageUrl: person.imageUrl ?? undefined,
      wikipediaUrl: person.wikipediaUrl ?? undefined
    }));
  }

  return film.metadata.cast.map((name) => ({ name }));
}

function getFilmArticleUrl(film: FilmRecord) {
  return film.wikipedia.urls?.en ?? film.sourceLinks.wikipedia ?? undefined;
}

export async function generateStaticParams() {
  const films = await getFilms();

  return films.map((film) => ({ slug: film.slug }));
}

export default async function FilmDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const film = await getFilmBySlug(slug);

  if (!film) {
    notFound();
  }

  const title = getLocalizedText(film.title);
  const yearLabel = film.year?.toString() ?? "Year unknown";
  const wikipediaExtract = film.wikipedia.extracts?.en;
  const articleUrl = getFilmArticleUrl(film);
  const directors = directorItems(film);
  const cast = castItems(film);
  const showSound = film.sound.type !== "unknown";
  const durationLabel = formatHumanDuration(getFilmDisplayDurationMinutes(film));

  return (
    <>
      <header className="border-b border-white/10 bg-[#0E0D0B] text-[#F6F1E8]">
        <div className="flex items-center justify-between gap-4 px-6 py-7 sm:px-12 lg:px-20">
          <Logo />
          <HeaderNav />
        </div>
      </header>

      <main className="w-full flex-1 bg-[#0E0D0B] px-6 py-6 text-[#F6F1E8] sm:px-12 lg:px-20">
        <FilmViewTracker slug={film.slug} />
        <section className="mx-auto w-full max-w-[760px] lg:w-[58vw]">
          <FilmPlayer sources={film.videoSources} title={title} />
        </section>

        <section className="mx-auto mt-6 w-full max-w-[1280px] lg:w-[84vw]">
          <h1 className="text-[1.75rem] font-semibold leading-[1.1] sm:text-[2.6rem]">{title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#B9B0A3]">
            <span>{durationLabel ? `${yearLabel} · ${durationLabel}` : yearLabel}</span>
            <span aria-hidden="true">·</span>
            <Badge>{labelFromValue(film.playback.source)}</Badge>
            <Badge tone="warning">{labelFromValue(film.rights.status)}</Badge>
            {showSound ? <Badge>{labelFromValue(film.sound.type)}</Badge> : null}
          </div>

          <div className="mt-6 max-w-3xl text-[1.0625rem] leading-[1.7] text-[#D8D0C4]">
            {wikipediaExtract ? (
              <>
                <p>{wikipediaExtract}</p>
                {articleUrl ? (
                  <a
                    className="mt-3 inline-flex items-center gap-2 text-[1rem] font-semibold text-[#D8D0C4] underline-offset-4 transition hover:text-[#F6F1E8] hover:underline"
                    href={articleUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Read the full article
                    <ExternalLink aria-hidden="true" size={16} strokeWidth={1.9} />
                  </a>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-[#B9B0A3]">No verified Wikipedia extract has been matched yet.</p>
            )}
          </div>

          <PeopleSection cast={cast} directors={directors} />
        </section>

        <section className="mx-auto mt-8 grid w-full max-w-[1400px] gap-8 lg:w-[90vw] lg:grid-cols-2">
          <SourceAvailability film={film} />
          <RightsReuse film={film} />
        </section>
      </main>
    </>
  );
}

function PeopleSection({ cast, directors }: { cast: Person[]; directors: Person[] }) {
  const hasPeople = directors.length > 0 || cast.length > 0;

  return (
    <section className="mt-9">
      <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[#B9B0A3]">People</h2>
      {hasPeople ? (
        <div className="mt-4 space-y-6">
          {directors.length > 0 ? (
            <div>
              <h3 className="font-sans text-base font-semibold text-[#F6F1E8]">Directed by</h3>
              <div className="mt-3 flex flex-wrap gap-5">
                {directors.map((person) => (
                  <PersonCard key={person.name} person={person} roleLabel="Director" sizeClass="h-16 w-16" />
                ))}
              </div>
            </div>
          ) : null}
          {cast.length > 0 ? (
            <div>
              <h3 className="font-sans text-base font-semibold text-[#F6F1E8]">Cast</h3>
              <div className="mt-3 flex gap-5 overflow-x-auto pb-2">
                {cast.map((person) => (
                  <PersonCard key={person.name} person={person} roleLabel={person.character} sizeClass="h-20 w-20" />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="mt-3 text-sm text-[#B9B0A3]">People data has not been matched yet.</p>
      )}
    </section>
  );
}

function PersonCard({ person, roleLabel, sizeClass }: { person: Person; roleLabel?: string; sizeClass: string }) {
  const content = (
    <>
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#161411] text-sm font-semibold text-[#B9B0A3]`}
      >
        {person.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="h-full w-full object-cover" src={person.imageUrl} />
        ) : (
          initials(person.name)
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-[#F6F1E8]">{person.name}</p>
        {roleLabel ? <p className="mt-1 text-sm text-[#B9B0A3]">{roleLabel}</p> : null}
      </div>
    </>
  );

  const className = "flex min-w-[180px] items-center gap-3 text-left";

  if (person.wikipediaUrl) {
    return (
      <a className={`${className} underline-offset-4 hover:underline`} href={person.wikipediaUrl} rel="noopener noreferrer" target="_blank">
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

function SourceAvailability({ film }: { film: FilmRecord }) {
  return (
    <section className="border-t border-white/10 pt-6">
      <h2 className="text-[1.618rem] font-semibold leading-tight">Sources & availability</h2>
      <div className="mt-5 space-y-6 text-sm">
        <div>
          <h3 className="font-sans text-base font-semibold text-[#F6F1E8]">Available from</h3>
          <div className="mt-3 space-y-3">
            <SourceRow href={film.sourceLinks.internetArchive} label="Internet Archive item" value="Open source page" />
            <SourceRow href={film.internetArchive.directFileUrl} label="Direct video file" value="Open AVI file" />
          </div>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[#F6F1E8]">Linked data</h3>
          <div className="mt-3 space-y-3">
            <SourceRow href={film.wikidata.url} label="Wikidata" value="Open record" />
            <SourceRow href={film.wikipedia.urls?.en} label="Wikipedia" value="Open article" />
            <SourceRow href={film.commons.filePageUrl} label="Wikimedia Commons" value="Open media page" />
          </div>
        </div>
      </div>
    </section>
  );
}

function RightsReuse({ film }: { film: FilmRecord }) {
  const needsManualReview = film.rights.status === "needs_manual_review";

  return (
    <section className="border-t border-white/10 pt-6">
      <h2 className="text-[1.618rem] font-semibold leading-tight">Rights & reuse</h2>
      <p className="mt-4 text-base font-semibold text-[#F6F1E8]">{labelFromValue(film.rights.status)}</p>
      <p className="mt-4 text-sm leading-6 text-[#B9B0A3]">
        {needsManualReview
          ? "This record needs manual rights review. Check the original source before reuse."
          : "The source marks this item as public domain. This project has not independently verified the rights status. Check the original source before reuse."}
      </p>
      <dl className="mt-5 space-y-3 text-sm">
        <DetailRow label="Source" value={labelFromValue(film.rights.source)} />
        <DetailRow label="Label" value={film.rights.label ?? "Not matched yet"} />
        <DetailRow label="Commons license" value={film.commons.licenseLabel ?? "Not matched yet"} />
        <DetailRow label="Attribution" value={film.commons.attribution ?? "Not matched yet"} />
      </dl>
    </section>
  );
}

function SourceRow({ href, label, value }: { href?: string | null; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="font-medium text-[#B9B0A3]">{label}</span>
      {href ? (
        <a className="font-semibold text-[#E7C66A] underline-offset-4 hover:underline" href={href} rel="noopener noreferrer" target="_blank">
          {value}
        </a>
      ) : (
        <span className="text-[#B9B0A3]">Not matched yet</span>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between">
      <dt className="font-medium text-[#B9B0A3]">{label}</dt>
      <dd className="text-[#F6F1E8] sm:text-right">{value}</dd>
    </div>
  );
}
