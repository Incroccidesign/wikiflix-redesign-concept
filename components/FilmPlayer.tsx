"use client";

import { useEffect, useMemo, useState } from "react";
import type { VideoSource } from "@/lib/types";

type FilmPlayerProps = {
  hideSourceSelector?: boolean;
  mobileCarouselSelector?: boolean;
  title: string;
  sources: VideoSource[];
};

export function FilmPlayer({
  hideSourceSelector = false,
  mobileCarouselSelector = false,
  title,
  sources
}: FilmPlayerProps) {
  const embeddableSources = useMemo(() => sources.filter((source) => source.embedUrl), [sources]);
  const initialSourceId =
    embeddableSources.find((source) => source.isPrimary && source.provider !== "wikimedia_commons")?.id ??
    embeddableSources.find((source) => source.provider !== "wikimedia_commons")?.id ??
    embeddableSources.find((source) => source.isPrimary)?.id ??
    embeddableSources[0]?.id ??
    null;
  const [activeSourceId, setActiveSourceId] = useState(initialSourceId);

  useEffect(() => {
    setActiveSourceId(initialSourceId);
  }, [initialSourceId]);

  const activeSource =
    embeddableSources.find((source) => source.id === activeSourceId) ?? embeddableSources[0] ?? null;
  const activeCommonsVideoUrl = useMemo(() => {
    if (!activeSource || activeSource.provider !== "wikimedia_commons") {
      return null;
    }

    const href = activeSource.href || "";
    const specialFilePathMatch = href.match(/\/wiki\/File:(.+)$/i);
    if (specialFilePathMatch?.[1]) {
      return `https://commons.wikimedia.org/wiki/Special:FilePath/${specialFilePathMatch[1]}`;
    }

    const encodedFilePathMatch = href.match(/File%3A([^?#]+)/i);
    if (encodedFilePathMatch?.[1]) {
      return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodedFilePathMatch[1]}`;
    }

    const idFileMatch = activeSource.id.match(/^commons-(.+)$/i);
    if (idFileMatch?.[1]) {
      return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(idFileMatch[1])}`;
    }

    return null;
  }, [activeSource]);

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#161411] sm:rounded-[24px]">
        {activeSource?.provider === "wikimedia_commons" && activeCommonsVideoUrl ? (
          <video
            className="aspect-video w-full bg-black"
            controls
            playsInline
            preload="metadata"
            src={activeCommonsVideoUrl}
            title={`${title} player`}
          />
        ) : activeSource?.embedUrl ? (
          <iframe
            allowFullScreen
            className="aspect-video w-full"
            src={activeSource.embedUrl}
            title={`${title} player`}
          />
        ) : (
          <div className="flex aspect-video items-center justify-center px-6 text-sm text-[#B9B0A3]">No embeddable video source available.</div>
        )}
      </div>

      {!hideSourceSelector && sources.length > 1 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {sources.map((source) => {
            const isSelected = source.id === activeSource?.id;
            const className = `inline-flex min-h-9 items-center rounded-xl border px-3 text-sm transition ${
              isSelected
                ? "border-[#E7C66A]/55 bg-[#E7C66A]/10 text-[#F6F1E8]"
                : "border-white/10 bg-transparent text-[#B9B0A3] hover:border-white/20 hover:bg-white/5 hover:text-[#F6F1E8]"
            }`;

            if (source.embedUrl) {
              return (
                <button key={source.id} className={className} onClick={() => setActiveSourceId(source.id)} type="button">
                  {source.label}
                </button>
              );
            }

            return (
              <a
                key={source.id}
                className={className}
                href={source.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {source.label}
              </a>
            );
          })}
        </div>
      ) : null}

      {mobileCarouselSelector && sources.length > 1 ? (
        <div className="carousel-scrollbar mt-4 flex w-full snap-x gap-3 overflow-x-auto pb-1 lg:hidden">
          {sources.map((source) => {
            const isSelected = source.id === activeSource?.id;
            const className = `flex min-h-[44px] min-w-[132px] max-w-[170px] flex-none snap-start items-center rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition ${
              isSelected
                ? "border-[#E7C66A]/55 bg-[#E7C66A]/10 text-[#F6F1E8]"
                : "border-white/10 bg-[#161411] text-[#F6F1E8] hover:border-white/20 hover:bg-[#1A1713]"
            }`;

            if (source.embedUrl) {
              return (
                <button key={source.id} className={className} onClick={() => setActiveSourceId(source.id)} type="button">
                  {source.label}
                </button>
              );
            }

            return (
              <a
                key={source.id}
                className={className}
                href={source.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {source.label}
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
