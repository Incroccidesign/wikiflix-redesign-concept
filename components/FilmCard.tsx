"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatDurationLabel, getFilmDisplayDurationMinutes } from "@/lib/duration";
import { getFilmCardPreview } from "@/lib/film-card-preview";
import { getFilmHref } from "@/lib/film-route";
import { getLocalizedText } from "@/lib/i18n";
import { getFilmCardImageUrl } from "@/lib/image-url";
import type { FilmRecord } from "@/lib/types";

export function FilmCard({
  film,
  onHoverChange
}: {
  film: FilmRecord;
  onHoverChange?: (isHovered: boolean) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const title = getLocalizedText(film.title);
  const imageUrl = getFilmCardImageUrl(film);
  const yearLabel = film.year ?? (film.decade && film.decade !== "unknown" ? film.decade : "Year unknown");
  const durationLabel = formatDurationLabel(getFilmDisplayDurationMinutes(film));
  const metaLabel = durationLabel ? `${yearLabel} · ${durationLabel}` : yearLabel;
  const preview = getFilmCardPreview(film);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl, film.slug]);

  const showPlaceholder = imageError || !imageUrl;

  return (
    <article
      className="group relative isolate overflow-visible"
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
    >
      <Link
        className="relative block aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-[#161411] transition-[transform,border-color,box-shadow] duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E7C66A] md:hover:z-20 md:hover:scale-[1.08] md:hover:border-white/15 md:hover:shadow-[0_34px_62px_rgba(0,0,0,0.36)]"
        href={getFilmHref(film)}
      >
        <div className="absolute inset-0 overflow-hidden">
          {!showPlaceholder ? (
            <img
              alt={`${title} source thumbnail`}
              className="h-full w-full object-cover transition duration-300 md:group-hover:scale-[1.05]"
              decoding="async"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => {
                if (!imageError) {
                  setImageError(true);
                }
              }}
              src={imageUrl}
            />
          ) : (
            <div className="flex h-full flex-col justify-end bg-[radial-gradient(circle_at_30%_20%,rgba(214,177,94,0.18),transparent_32%),linear-gradient(135deg,#1E1B17,#0E0D0B)] p-4 text-[#F6F1E8]">
              <p className="line-clamp-2 text-base font-semibold leading-tight">{title}</p>
              <p className="mt-1 text-sm text-[#F6F1E8]/80">{metaLabel}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#F6F1E8]/55">
                No image available
              </p>
            </div>
          )}
        </div>

        {!showPlaceholder ? (
          <>
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(14,13,11,0.1)_6%,rgba(14,13,11,0.3)_18%,rgba(14,13,11,0.74)_48%,rgba(14,13,11,0.99)_100%)] p-4 text-[#F6F1E8] transition-opacity duration-200 md:group-hover:opacity-0">
              <h3 className="line-clamp-2 text-[1.04rem] font-semibold leading-tight text-[#FFF7E9] [text-shadow:0_1px_3px_rgba(0,0,0,0.82)] underline-offset-4 group-hover:underline sm:text-[1.06rem]">
                {title}
              </h3>
              <p className="mt-1 text-[14.5px] text-[#F6F1E8]/86 [text-shadow:0_1px_3px_rgba(0,0,0,0.76)] sm:text-[15px]">{metaLabel}</p>
            </div>

            <div className="pointer-events-none absolute inset-0 hidden px-6 pb-6 pt-8 text-[#F6F1E8] opacity-0 transition-all duration-200 ease-out md:flex md:translate-y-1.5 md:flex-col md:justify-end md:group-hover:translate-y-0 md:group-hover:opacity-100">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,13,11,0.82)_0%,rgba(14,13,11,0.32)_24%,transparent_42%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,13,11,0.1)_0%,rgba(14,13,11,0.42)_24%,rgba(14,13,11,0.94)_100%)]" />
              <h3 className="brand-serif relative z-10 line-clamp-2 text-[1.38rem] font-semibold leading-[1.02] tracking-[0.005em] text-[#FFF7E9]">
                {title}
              </h3>
              {preview.metadataLine ? (
                <p className="relative z-10 mt-2.5 text-[14px] leading-snug tracking-[0.01em] text-[#E7DED0]/82">{preview.metadataLine}</p>
              ) : null}
              {preview.chips.length > 0 ? (
                <div className="relative z-10 mt-3.5 flex flex-wrap gap-2">
                  {preview.chips.map((chip) => (
                    <span
                      className="rounded-md border border-[#D6B15E]/16 bg-black/18 px-2.5 py-1 text-[11.5px] font-medium leading-none tracking-[0.015em] text-[#F2E9DB]/78"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              ) : null}
              {preview.teaser ? (
                <p className="relative z-10 mt-4 line-clamp-4 max-w-[34ch] text-[14px] leading-[1.62] text-[#F0E7DA]/78">
                  {preview.teaser}
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </Link>
    </article>
  );
}
