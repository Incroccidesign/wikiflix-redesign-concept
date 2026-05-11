"use client";

import { useEffect, useMemo, useState } from "react";
import type { VideoSource } from "@/lib/types";

type FilmPlayerProps = {
  title: string;
  sources: VideoSource[];
};

export function FilmPlayer({ title, sources }: FilmPlayerProps) {
  const embeddableSources = useMemo(() => sources.filter((source) => source.embedUrl), [sources]);
  const initialSourceId = embeddableSources.find((source) => source.isPrimary)?.id ?? embeddableSources[0]?.id ?? null;
  const [activeSourceId, setActiveSourceId] = useState(initialSourceId);

  useEffect(() => {
    setActiveSourceId(initialSourceId);
  }, [initialSourceId]);

  const activeSource =
    embeddableSources.find((source) => source.id === activeSourceId) ?? embeddableSources[0] ?? null;

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#161411] sm:rounded-[24px]">
        {activeSource?.embedUrl ? (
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

      {sources.length > 1 ? (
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
    </div>
  );
}
