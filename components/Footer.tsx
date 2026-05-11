import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#0E0D0B]">
      <div className="flex flex-col gap-4 px-6 py-8 text-sm text-[#B9B0A3] sm:px-12 lg:px-20">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link className="font-semibold text-[#F6F1E8] hover:underline" href="/">
            {BRAND.name}
          </Link>
          <Link className="hover:text-[#F6F1E8]" href="/about">
            About
          </Link>
          <Link className="hover:text-[#F6F1E8]" href="/sources">
            Sources
          </Link>
        </div>
        <p className="max-w-4xl leading-6">{BRAND.disclaimer}</p>
      </div>
    </footer>
  );
}
