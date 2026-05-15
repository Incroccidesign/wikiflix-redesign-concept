"use client";

import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Logo({ onActivate }: { onActivate?: () => void }) {
  return (
    <Link
      aria-label="Go to WikiFlix home"
      className="inline-flex flex-col text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      href="/"
      onClick={(event) => {
        if (onActivate) {
          event.preventDefault();
          onActivate();
        }
      }}
    >
      <span className="brand-serif text-[1.8rem] font-semibold leading-none tracking-normal sm:text-[2.125rem]">{BRAND.shortName}</span>
      <span className="mt-1.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-white/65 sm:mt-2 sm:text-[0.8125rem] sm:tracking-[0.18em]">
        {BRAND.label}
      </span>
    </Link>
  );
}
