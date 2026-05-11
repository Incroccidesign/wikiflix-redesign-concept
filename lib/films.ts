import { applyPosterOverrides } from "@/lib/apply-poster-overrides";
import { mapFilmRowToFilmRecord } from "@/lib/film-mappers";
import { buildDemoFilms } from "@/lib/seed-data";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { FilmRecord } from "@/lib/types";

export async function getFilms(): Promise<FilmRecord[]> {
  const supabase = createServerSupabaseClient();

  if (!supabase) {
    return applyPosterOverrides(buildDemoFilms());
  }

  const { data, error } = await supabase.from("films").select("*").order("title");

  if (error) {
    console.error("Supabase films fetch failed, using demo seed data.", error.message);
    return applyPosterOverrides(buildDemoFilms());
  }

  return applyPosterOverrides(data.map(mapFilmRowToFilmRecord));
}

export async function getFilmBySlug(slug: string): Promise<FilmRecord | null> {
  const supabase = createServerSupabaseClient();

  if (!supabase) {
    return applyPosterOverrides(buildDemoFilms()).find((film) => film.slug === slug) ?? null;
  }

  const { data, error } = await supabase.from("films").select("*").eq("slug", slug).maybeSingle();

  if (error) {
    console.error("Supabase film fetch failed, using demo seed data.", error.message);
    return applyPosterOverrides(buildDemoFilms()).find((film) => film.slug === slug) ?? null;
  }

  return data ? applyPosterOverrides([mapFilmRowToFilmRecord(data)])[0] ?? null : null;
}
