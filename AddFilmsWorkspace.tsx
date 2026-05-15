"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  buildSourceSearchUrl,
  getCandidateWikidataHref,
  getCandidateWikipediaHref,
  type CandidateFilm
} from "@/lib/add-films-workflow";
import { extractSourceValue, getSourceOption, SOURCE_OPTIONS, type SourcePlatform } from "@/lib/source-link-parser";

type AddFilmsWorkspaceProps = {
  films: CandidateFilm[];
  currentPage: number;
  totalPages: number;
  totalCandidates: number;
};

export function AddFilmsWorkspace({ films, currentPage, totalPages, totalCandidates }: AddFilmsWorkspaceProps) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const paginationPages = useMemo(() => {
    if (totalPages <= 1) {
      return [];
    }

    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    const pages: number[] = [];

    for (let page = start; page <= end; page += 1) {
      pages.push(page);
    }

    return pages;
  }, [currentPage, totalPages]);
  const filteredFilms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return films;
    }

    return films.filter((film) => film.title.toLowerCase().includes(normalizedQuery));
  }, [films, query]);

  return (
    <section className="mt-10 space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1 text-[0.98rem] text-[#B9B0A3]">
          <p>
            Showing page {currentPage} of {Math.max(totalPages, 1)} from the current WikiFlix candidate list.
          </p>
          <p>{totalCandidates} candidate films available</p>
        </div>

        <div className="w-full sm:max-w-[320px]">
          <label className="sr-only" htmlFor="candidate-search">
            Search candidate films by name
          </label>
          <input
            className="min-h-[48px] w-full rounded-md border border-white/10 bg-[#12100D] px-4 text-[0.98rem] text-[#F6F1E8] placeholder:text-[#8F877B] transition hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A]"
            id="candidate-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search candidates by name..."
            type="search"
            value={query}
          />
        </div>
      </div>

      {filteredFilms.map((film) => {
        const key = `${film.title}-${film.year}`;
        const isOpen = expandedKey === key;

        return (
          <article className="overflow-hidden rounded-lg border border-white/10 bg-[#161411]" key={key}>
            <button
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-white/[0.02]"
              onClick={() => setExpandedKey((current) => (current === key ? null : key))}
              type="button"
            >
              <div className="min-w-0">
                <h2 className="text-[1.2rem] font-semibold leading-tight text-[#F6F1E8] sm:text-[1.34rem]">{film.title}</h2>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[1rem] text-[#B9B0A3]">
                  <span>
                    {film.year} / {film.minutes} min
                  </span>
                  <span className="group relative inline-flex items-center">
                    <span
                      aria-label="Wikimedia sitelinks count"
                      className="text-[0.92rem] text-[#9B9388] underline decoration-white/10 underline-offset-4 transition group-hover:text-[#C8BCA9] group-focus-within:text-[#C8BCA9]"
                      title="Wikimedia sitelinks: linked pages across Wikipedia and other Wikimedia projects connected to this Wikidata item."
                    >
                      {film.sites} Wikimedia sitelinks
                    </span>
                    <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden w-[250px] -translate-x-1/2 rounded-md border border-white/10 bg-[#14120F] px-3 py-2 text-[0.82rem] leading-[1.45] text-[#D8D0C4] shadow-[0_14px_34px_rgba(0,0,0,0.3)] group-hover:block group-focus-within:block">
                      Linked pages across Wikipedia and other Wikimedia projects connected to this film&apos;s Wikidata item.
                    </span>
                  </span>
                </p>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.92rem]">
                  <PlatformStatusLabel label="Internet Archive" status={film.platformStatus.internet_archive} />
                  <PlatformStatusLabel label="Wikimedia Commons" status={film.platformStatus.commons} />
                  <PlatformStatusLabel label="YouTube" status={film.platformStatus.youtube} />
                </div>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 text-[#B9B0A3]">
                {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </span>
            </button>

            {isOpen ? <ExpandedFilmPanel film={film} /> : null}
          </article>
        );
      })}

      {filteredFilms.length === 0 ? (
        <p className="rounded-lg border border-white/10 bg-[#161411] px-5 py-4 text-[0.98rem] text-[#B9B0A3]">
          No candidate films on this page match that name.
        </p>
      ) : null}

      {totalPages > 1 ? (
        <nav aria-label="Add films pagination" className="flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-6">
          <PaginationLink currentPage={currentPage} disabled={currentPage <= 1} label="Previous" page={currentPage - 1} />

          {paginationPages[0] && paginationPages[0] > 1 ? (
            <>
              <PaginationLink currentPage={currentPage} page={1} />
              {paginationPages[0] > 2 ? <span className="px-2 text-[#8F877B]">...</span> : null}
            </>
          ) : null}

          {paginationPages.map((page) => (
            <PaginationLink currentPage={currentPage} key={page} page={page} />
          ))}

          {paginationPages[paginationPages.length - 1] && paginationPages[paginationPages.length - 1] < totalPages ? (
            <>
              {paginationPages[paginationPages.length - 1] < totalPages - 1 ? (
                <span className="px-2 text-[#8F877B]">...</span>
              ) : null}
              <PaginationLink currentPage={currentPage} page={totalPages} />
            </>
          ) : null}

          <PaginationLink currentPage={currentPage} disabled={currentPage >= totalPages} label="Next" page={currentPage + 1} />
        </nav>
      ) : null}
    </section>
  );
}

function ExpandedFilmPanel({ film }: { film: CandidateFilm }) {
  const [source, setSource] = useState<SourcePlatform | "">("");
  const [inputValue, setInputValue] = useState("");
  const [copiedField, setCopiedField] = useState<"wikidata" | "property" | "value" | null>(null);

  const wikidataId = film.wikidataId ?? "";
  const selectedSource = source ? getSourceOption(source) : null;
  const extractedValue = useMemo(() => (source ? extractSourceValue(source, inputValue) : ""), [inputValue, source]);
  const wikidataHref = getCandidateWikidataHref(film);
  const wikipediaHref = getCandidateWikipediaHref(film);
  const invalidSourceLink = inputValue.trim().length > 0 && source && !extractedValue;
  const workflowCardClassName = "rounded-lg border border-white/10 bg-white/[0.02] p-5 sm:p-6";
  const sourceHint = selectedSource?.hint ?? "For Internet Archive, use the item page if possible. For Wikimedia Commons, use the file page. For YouTube, use the video URL.";

  async function copyFieldValue(field: "wikidata" | "property" | "value", value: string) {
    if (!value || typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <div className="border-t border-white/10 px-5 pb-6 pt-5">
      <div className="space-y-4">
        <section className={workflowCardClassName}>
          <h3 className="text-[1.2rem] font-semibold leading-tight text-[#D6B15E]">1. Find or upload a source</h3>
          <p className="mt-3 max-w-3xl text-[1rem] leading-[1.7] text-[#F6F1E8]">
            Find a playable version on an open platform. If you have a suitable reusable copy, upload it first, then
            link it back to Wikidata.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <SecondaryActionLink
              href={buildSourceSearchUrl("internet_archive", film.title, film.year)}
              label="Internet Archive"
              status={film.platformStatus.internet_archive}
            />
            <SecondaryActionLink
              href={buildSourceSearchUrl("commons", film.title, film.year)}
              label="Wikimedia Commons"
              status={film.platformStatus.commons}
            />
            <SecondaryActionLink
              href={buildSourceSearchUrl("youtube", film.title, film.year)}
              label="YouTube"
              status={film.platformStatus.youtube}
            />
          </div>
        </section>

        <section className={workflowCardClassName}>
          <h3 className="text-[1.2rem] font-semibold leading-tight text-[#D6B15E]">2. Select the source and paste the link</h3>
          <p className="mt-3 max-w-3xl text-[1rem] leading-[1.7] text-[#F6F1E8]">Choose the platform, then paste the source URL.</p>
          <p className="mt-2 max-w-3xl text-[0.98rem] leading-[1.65] text-[#B9B0A3]">{sourceHint}</p>

          <div className="mt-4 grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div className="space-y-2">
              <label className="block text-[0.98rem] font-medium text-[#B9B0A3]" htmlFor={`${film.title}-source`}>
                Source platform
              </label>
              <div className="relative">
                <select
                  className="min-h-[50px] w-full appearance-none rounded-lg border border-white/[0.14] bg-[#12100D] px-4 pr-11 text-[1rem] text-[#F6F1E8] transition hover:border-white/25 hover:bg-[#161411] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A]"
                  id={`${film.title}-source`}
                  onChange={(event) => setSource(event.target.value as SourcePlatform | "")}
                  value={source}
                >
                  <option value="">Select source platform</option>
                  {SOURCE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label} / {option.property}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B9B0A3]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[0.98rem] font-medium text-[#B9B0A3]" htmlFor={`${film.title}-link`}>
                Source URL
              </label>
              <input
                className="min-h-[50px] w-full rounded-lg border border-white/[0.14] bg-[#12100D] px-4 text-[1rem] text-[#F6F1E8] placeholder:text-[#8F877B] transition hover:border-white/25 hover:bg-[#161411] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A]"
                id={`${film.title}-link`}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Paste the source URL here"
                type="url"
                value={inputValue}
              />
            </div>
          </div>

          {invalidSourceLink ? (
            <p className="mt-3 text-[0.98rem] leading-[1.6] text-[#B9B0A3]">
              The pasted link does not match the selected source yet. Check the URL or switch the source type.
            </p>
          ) : null}
        </section>

        <section className={workflowCardClassName}>
          <h3 className="text-[1.2rem] font-semibold leading-tight text-[#D6B15E]">3. Update Wikidata</h3>
          <p className="mt-3 text-[1rem] leading-[1.7] text-[#F6F1E8]">
            Add the selected source to the film&apos;s Wikidata item as a{" "}
            <span className="underline decoration-white/35 underline-offset-4">new statement</span>.
          </p>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <InfoPanel
              copied={copiedField === "wikidata"}
              label="Wikidata item"
              muted={!wikidataId}
              onCopy={wikidataId ? () => copyFieldValue("wikidata", wikidataId) : undefined}
              value={wikidataId || "Open the Wikidata item above"}
            />
            <InfoPanel
              copied={copiedField === "property"}
              label="Property"
              muted={!selectedSource}
              onCopy={() => copyFieldValue("property", selectedSource?.property ?? "")}
              value={selectedSource?.property ?? "Select source platform"}
            />
            <InfoPanel
              copied={copiedField === "value"}
              label="Value"
              muted={!extractedValue}
              onCopy={() => copyFieldValue("value", extractedValue)}
              value={extractedValue || "Paste a valid source URL above"}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <SecondaryActionLink
              accent="gold"
              href={wikidataHref}
              label={film.wikidataId ? `Open ${film.wikidataId} on Wikidata` : "Open Wikidata item"}
            />
            <SecondaryActionLink href={wikipediaHref} label="Open Wikipedia article" />
          </div>

          <p className="mt-5 text-[0.98rem] leading-[1.7] text-[#F6F1E8]">This is the minimum source needed to make the film playable in Wikiflix.</p>
          <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#B9B0A3]">
            You can later complete the film details using Wikidata and the related Wikipedia article.
          </p>
        </section>
      </div>
    </div>
  );
}

function PaginationLink({
  currentPage,
  disabled = false,
  label,
  page
}: {
  currentPage: number;
  disabled?: boolean;
  label?: string;
  page: number;
}) {
  const text = label ?? String(page);

  if (disabled) {
    return (
      <span className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/10 px-4 text-[0.96rem] text-[#6F695F]">
        {text}
      </span>
    );
  }

  const selected = page === currentPage;

  return (
    <Link
      aria-current={selected ? "page" : undefined}
      className={`inline-flex min-h-10 items-center justify-center rounded-md border px-4 text-[0.96rem] transition ${
        selected
          ? "border-[#D6B15E]/55 bg-[#D6B15E]/10 text-[#F6F1E8]"
          : "border-white/10 text-[#D8D0C4] hover:border-white/20 hover:text-[#F6F1E8]"
      }`}
      href={`/add-films?page=${page}`}
      scroll
    >
      {text}
    </Link>
  );
}

function SecondaryActionLink({
  accent = "neutral",
  href,
  label,
  status
}: {
  accent?: "gold" | "neutral";
  href: string;
  label: string;
  status?: "found" | "missing";
}) {
  return (
    <a
      className={`inline-flex items-center rounded-md border px-3 py-2 text-[0.98rem] font-medium transition ${
        accent === "gold"
          ? "border-[#8f7650]/40 text-[#D6B15E] hover:border-[#D6B15E]/55 hover:text-[#E7C66A]"
          : "border-white/10 text-[#D8D0C4] hover:border-white/20 hover:text-[#F6F1E8]"
      }`}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span>{label}</span>
      {status ? (
        <span className={`ml-2 text-[0.82rem] ${status === "found" ? "text-[#73C08A]" : "text-[#C86C6C]"}`}>
          {status}
        </span>
      ) : null}
    </a>
  );
}

function PlatformStatusLabel({ label, status }: { label: string; status: "found" | "missing" }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="text-[#F6F1E8]">{label}</span>
      <span className={status === "found" ? "text-[#73C08A]" : "text-[#C86C6C]"}>{status}</span>
    </span>
  );
}

function InfoPanel({
  copied = false,
  label,
  muted = false,
  onCopy,
  value
}: {
  copied?: boolean;
  label: string;
  muted?: boolean;
  onCopy?: () => void;
  value: string;
}) {
  const isInteractive = Boolean(onCopy);
  const content = (
    <>
      <p className="text-[0.98rem] font-medium text-[#F6F1E8]">{label}</p>
      <p className={`mt-2 text-[1rem] leading-[1.55] ${muted ? "text-[#8F877B]" : "text-[#F6F1E8]"}`}>{value}</p>
      {isInteractive ? (
        <p className={`mt-3 text-[0.9rem] leading-none transition ${copied ? "text-[#D6B15E]" : "text-[#B9B0A3]"}`}>
          {copied ? "Copied to clipboard" : "Click to copy"}
        </p>
      ) : null}
    </>
  );

  if (!isInteractive) {
    return <div className="rounded-md border border-white/10 bg-[#0E0D0B] p-4 text-left">{content}</div>;
  }

  return (
    <button
      className="rounded-md border border-white/10 bg-[#0E0D0B] p-4 text-left transition hover:border-white/18 hover:bg-[#13110E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C66A]"
      onClick={onCopy}
      type="button"
    >
      {content}
    </button>
  );
}
