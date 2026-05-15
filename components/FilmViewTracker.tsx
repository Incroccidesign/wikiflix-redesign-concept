"use client";

import { useEffect } from "react";
import { recordFilmView } from "@/lib/film-view-history";

export function FilmViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    recordFilmView(slug);
  }, [slug]);

  return null;
}
