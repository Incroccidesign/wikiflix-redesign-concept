"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function HeaderNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 640) {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav aria-label="Primary" className="relative flex items-center gap-3 text-[16px] text-white/80 sm:gap-5 sm:text-[17px]">
      <a
        aria-label="Donate to Wikimedia"
        className="inline-flex items-center gap-1.5 font-semibold text-[#D6B15E] transition hover:text-[#E7C66A] focus-visible:text-[#E7C66A] sm:gap-2"
        href="https://donate.wikimedia.org/w/index.php?title=Special:LandingPage&country=IT&uselang=en&wmf_medium=sidebar&wmf_source=donate&wmf_campaign=auth.wikimedia.org"
        rel="noopener noreferrer"
        target="_blank"
      >
        <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center">
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 14.2 6.84 13.15C2.72 9.42 0 6.95 0 3.92 0 1.45 1.94 0 4.02 0c1.17 0 2.3.54 2.98 1.4C7.68.54 8.81 0 9.98 0 12.06 0 14 1.45 14 3.92c0 3.03-2.72 5.5-6.84 9.23L8 14.2Z" />
          </svg>
        </span>
        <span>Donate</span>
      </a>

      <div className="hidden items-center gap-4 sm:flex sm:gap-5">
        <Link className="transition hover:text-white focus-visible:text-white" href="/about">
          About
        </Link>
        <Link className="transition hover:text-white focus-visible:text-white" href="/add-films">
          Add films
        </Link>
        <div className="group relative">
          <a
            aria-label="Sign in with Wikimedia"
            className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-white/10 text-white/80 transition hover:border-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            href="https://auth.wikimedia.org/mediawikiwiki/wiki/Special:UserLogin"
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
              <path d="M4.5 20c1.6-3.73 5.12-5.6 7.5-5.6s5.9 1.87 7.5 5.6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          </a>
          <div className="pointer-events-none absolute right-0 top-[calc(100%+0.55rem)] z-20 w-max max-w-[220px] translate-y-1 rounded-md border border-white/10 bg-[#161411]/95 px-3 py-2 text-[0.9375rem] leading-[1.35] text-[#D8D0C4] opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            Sign in with Wikimedia on the MediaWiki login page
          </div>
        </div>
      </div>

      <button
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-white/80 transition hover:border-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:hidden"
        onClick={() => setIsMenuOpen((current) => !current)}
        type="button"
      >
        {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {isMenuOpen ? (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] z-30 w-[220px] rounded-lg border border-white/10 bg-[#14110E] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.34)] sm:hidden">
          <div className="flex flex-col divide-y divide-white/[0.08]">
            <Link
              className="px-3 py-2.5 text-[#F6F1E8] transition hover:text-white"
              href="/about"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              className="px-3 py-2.5 text-[#F6F1E8] transition hover:text-white"
              href="/add-films"
              onClick={() => setIsMenuOpen(false)}
            >
              Add films
            </Link>
            <a
              aria-label="Sign in with Wikimedia"
              className="px-3 py-2.5 text-[#F6F1E8] transition hover:text-white"
              href="https://auth.wikimedia.org/mediawikiwiki/wiki/Special:UserLogin"
              rel="noopener noreferrer"
              target="_blank"
            >
              Sign in with Wikimedia
            </a>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
