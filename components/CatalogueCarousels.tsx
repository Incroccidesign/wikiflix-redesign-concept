"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FilmCard } from "@/components/FilmCard";
import type { MovementCollection, NavigationItem } from "@/lib/catalogue-config";
import type { FilmRecord } from "@/lib/types";

function scrollCarousel(track: HTMLDivElement | null, cardCount: number) {
  if (!track) {
    return;
  }

  const firstCard = track.firstElementChild as HTMLElement | null;
  if (!firstCard) {
    return;
  }

  const styles = window.getComputedStyle(track);
  const gap = parseFloat(styles.columnGap || styles.gap || "0");
  const distance = (firstCard.offsetWidth + gap) * cardCount;

  track.scrollBy({
    left: distance,
    behavior: "smooth"
  });
}

function CarouselControls({
  onNext,
  onPrevious
}: {
  onNext: () => void;
  onPrevious: () => void;
}) {
  const buttonClassName =
    "hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-[#12100D]/82 text-[#F6F1E8]/88 opacity-0 shadow-[0_10px_26px_rgba(0,0,0,0.22)] backdrop-blur-sm transition duration-200 hover:border-[#D6B15E]/55 hover:bg-[#2A2115] hover:text-[#D6B15E] focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E7C66A] group-hover/carousel:opacity-100";

  return (
    <>
      <button
        aria-label="Scroll carousel left"
        className={`${buttonClassName} absolute left-0 top-1/2 z-20 -translate-y-1/2 -translate-x-3 lg:-translate-x-4`}
        onClick={onPrevious}
        type="button"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={2} />
      </button>
      <button
        aria-label="Scroll carousel right"
        className={`${buttonClassName} absolute right-0 top-1/2 z-20 -translate-y-1/2 translate-x-3 lg:translate-x-4`}
        onClick={onNext}
        type="button"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={2} />
      </button>
    </>
  );
}

export function NavigationCarousel({
  description,
  items,
  onOpenCollection,
  onSelect,
  title
}: {
  description: string;
  items: NavigationItem[];
  onOpenCollection?: () => void;
  onSelect: (value: string) => void;
  title: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-[2.125rem] font-semibold leading-[1.1]">
          {onOpenCollection ? (
            <button className="text-left underline-offset-4 hover:underline" onClick={onOpenCollection} type="button">
              {title}
            </button>
          ) : (
            title
          )}
        </h2>
        <p className="mt-2 max-w-4xl text-[1.1875rem] leading-[1.64] text-[#B9B0A3] sm:text-[1.25rem]">
          {description}
        </p>
      </div>
      <div className="group/carousel relative">
        <CarouselControls onNext={() => scrollCarousel(trackRef.current, 1)} onPrevious={() => scrollCarousel(trackRef.current, -1)} />
        <div className="carousel-scrollbar full-bleed-carousel flex snap-x gap-4 overflow-x-auto pb-2 pr-4 sm:pr-6 lg:pr-8" ref={trackRef}>
          {items.map((item) => (
            <div className="w-[252px] flex-none snap-start sm:w-[276px] lg:w-[304px]" key={item.value}>
              <button
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-white/10 bg-[#161411] p-5 text-left transition hover:border-[#D6B15E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E7C66A]"
                onClick={() => onSelect(item.value)}
                type="button"
              >
                <span className="sr-only">{`${item.label} (${item.count} films)`}</span>
                {item.imageUrl ? (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition duration-200 group-hover:scale-105"
                      style={{ backgroundImage: `url(${item.imageUrl})` }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(214,177,94,0.12),transparent_34%),linear-gradient(180deg,rgba(14,13,11,0.06),rgba(14,13,11,0.12))]" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(214,177,94,0.2),transparent_34%),linear-gradient(150deg,#1E1B17,#0E0D0B)] transition group-hover:scale-105" />
                )}
                {!item.imageUrl ? (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0B]/95 via-[#0E0D0B]/62 to-transparent p-5">
                    <span className="brand-serif block text-[1.618rem] font-semibold leading-tight text-[#F6F1E8] group-hover:underline">
                      {item.label}
                    </span>
                    <span className="mt-2 block text-sm text-[#B9B0A3]">{item.count} films</span>
                  </div>
                ) : null}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NavigationGrid({
  description,
  items,
  onOpenCollection,
  onSelect,
  title
}: {
  description: string;
  items: NavigationItem[];
  onOpenCollection?: () => void;
  onSelect: (value: string) => void;
  title: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-[2.125rem] font-semibold leading-[1.1]">
          {onOpenCollection ? (
            <button className="text-left underline-offset-4 hover:underline" onClick={onOpenCollection} type="button">
              {title}
            </button>
          ) : (
            title
          )}
        </h2>
        <p className="mt-2 max-w-4xl text-[1.1875rem] leading-[1.64] text-[#B9B0A3] sm:text-[1.25rem]">
          {description}
        </p>
      </div>
      <div className="group/carousel relative">
        <CarouselControls onNext={() => scrollCarousel(trackRef.current, 1)} onPrevious={() => scrollCarousel(trackRef.current, -1)} />
        <div className="carousel-scrollbar full-bleed-carousel flex snap-x gap-4 overflow-x-auto pb-2 pr-4 sm:pr-6 lg:pr-8" ref={trackRef}>
          {items.map((item) => (
            <div className="w-[244px] flex-none snap-start sm:w-[268px] lg:w-[292px]" key={item.value}>
              <button
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-white/10 bg-[#161411] p-5 text-left transition hover:border-[#D6B15E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E7C66A]"
                onClick={() => onSelect(item.value)}
                type="button"
              >
                <span className="sr-only">{`${item.label} (${item.count} films)`}</span>
                {item.imageUrl ? (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition duration-200 group-hover:scale-105"
                      style={{ backgroundImage: `url(${item.imageUrl})` }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(214,177,94,0.12),transparent_34%),linear-gradient(180deg,rgba(14,13,11,0.06),rgba(14,13,11,0.12))]" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(214,177,94,0.2),transparent_34%),linear-gradient(150deg,#1E1B17,#0E0D0B)] transition group-hover:scale-105" />
                )}
                {!item.imageUrl ? (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0B]/95 via-[#0E0D0B]/62 to-transparent p-5">
                    <span className="brand-serif block text-[1.618rem] font-semibold leading-tight text-[#F6F1E8] group-hover:underline">
                      {item.label}
                    </span>
                    <span className="mt-2 block text-sm text-[#B9B0A3]">{item.count} films</span>
                  </div>
                ) : null}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MovementCarousel({
  collections,
  description,
  onOpenCollection,
  title
}: {
  collections: Array<MovementCollection & { films: FilmRecord[]; imageUrl?: string }>;
  description: string;
  onOpenCollection: (id: string, title: string, description: string, films: FilmRecord[]) => void;
  title: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-[2.125rem] font-semibold leading-[1.1]">{title}</h2>
        <p className="mt-2 max-w-4xl text-[1.1875rem] leading-[1.64] text-[#B9B0A3] sm:text-[1.25rem]">
          {description}
        </p>
      </div>
      <div className="group/carousel relative">
        <CarouselControls onNext={() => scrollCarousel(trackRef.current, 1)} onPrevious={() => scrollCarousel(trackRef.current, -1)} />
        <div className="carousel-scrollbar full-bleed-carousel flex snap-x gap-4 overflow-x-auto pb-2" ref={trackRef}>
          {collections.map((movement) => (
            <div className="w-[256px] flex-none snap-start sm:w-[292px] lg:w-[336px]" key={movement.id}>
              <button
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-white/10 bg-[#161411] p-5 text-left transition hover:border-[#D6B15E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E7C66A]"
                onClick={() => onOpenCollection(movement.id, movement.title, movement.description, movement.films)}
                type="button"
              >
                <span className="sr-only">{`${movement.title} (${movement.films.length} films)`}</span>
                {movement.imageUrl ? (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition duration-200 group-hover:scale-105"
                      style={{ backgroundImage: `url(${movement.imageUrl})` }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(214,177,94,0.12),transparent_34%),linear-gradient(180deg,rgba(14,13,11,0.06),rgba(14,13,11,0.12))]" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(214,177,94,0.2),transparent_34%),linear-gradient(150deg,#1E1B17,#0E0D0B)] transition group-hover:scale-105" />
                )}
                {!movement.imageUrl ? (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0B]/95 via-[#0E0D0B]/62 to-transparent p-5">
                    <span className="brand-serif block text-[1.5rem] font-semibold leading-tight text-[#F6F1E8] group-hover:underline">
                      {movement.title}
                    </span>
                    <span className="mt-2 block text-sm text-[#B9B0A3]">{movement.films.length} films</span>
                  </div>
                ) : null}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FilmCarousel({ films, labelledBy }: { films: FilmRecord[]; labelledBy: string }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  if (films.length === 0) {
    return <p className="rounded-lg border border-white/10 bg-[#161411] p-6 text-[#B9B0A3]">No films match these filters.</p>;
  }

  return (
    <div className="group/carousel relative">
      <CarouselControls onNext={() => scrollCarousel(trackRef.current, 3)} onPrevious={() => scrollCarousel(trackRef.current, -3)} />
      <div
        aria-labelledby={labelledBy}
        className="carousel-scrollbar full-bleed-carousel flex snap-x gap-4 overflow-x-auto overflow-y-visible px-1 pb-8 pt-5 pr-4 sm:pr-6 lg:pr-8"
        onMouseLeave={() => setHoveredIndex(null)}
        ref={trackRef}
      >
        {films.map((film, index) => {
          const delta = hoveredIndex === null ? 0 : index - hoveredIndex;
          const shiftClass =
            hoveredIndex === null || delta === 0
              ? ""
              : delta === -1
                ? "md:-translate-x-3"
                : delta === 1
                  ? "md:translate-x-3"
                  : delta < -1
                    ? "md:-translate-x-1.5"
                    : "md:translate-x-1.5";

          return (
            <div
              className={`w-[76vw] max-w-[360px] flex-none snap-start transition-transform duration-200 ease-out sm:w-[320px] lg:w-[340px] ${shiftClass}`}
              key={film.id}
            >
              <FilmCard
                film={film}
                onHoverChange={(isHovered) => setHoveredIndex(isHovered ? index : hoveredIndex === index ? null : hoveredIndex)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FilmGrid({ films, labelledBy }: { films: FilmRecord[]; labelledBy: string }) {
  if (films.length === 0) {
    return <p className="rounded-lg border border-white/10 bg-[#161411] p-6 text-[#B9B0A3]">No films found</p>;
  }

  return (
    <div aria-labelledby={labelledBy} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {films.map((film) => (
        <div key={film.id}>
          <FilmCard film={film} />
        </div>
      ))}
    </div>
  );
}
