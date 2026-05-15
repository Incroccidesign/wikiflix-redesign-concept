import { NextResponse } from "next/server";
import { readGeneratedCatalogueFilmsBySlugs, readGeneratedFilterLookup } from "@/lib/generated-runtime";

type FilterKey = "genres" | "countries" | "languages" | "eras" | "formats" | "techniques" | "sound" | "movements";

function intersectSlugSets(sets: string[][]) {
  if (sets.length === 0) {
    return [];
  }

  let current = new Set(sets[0]);
  for (const values of sets.slice(1)) {
    const next = new Set(values);
    current = new Set(Array.from(current).filter((value) => next.has(value)));
  }

  return Array.from(current);
}

export const revalidate = 3600;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const lookup = await readGeneratedFilterLookup();

  if (!lookup) {
    return NextResponse.json({ films: [], error: "lookup_unavailable" }, { status: 503 });
  }

  const requested: Array<[FilterKey, string]> = [];

  const mappings: Array<[FilterKey, string | null]> = [
    ["genres", url.searchParams.get("genre")],
    ["techniques", url.searchParams.get("technique")],
    ["sound", url.searchParams.get("sound")],
    ["eras", url.searchParams.get("era")],
    ["countries", url.searchParams.get("country")],
    ["languages", url.searchParams.get("language")],
    ["formats", url.searchParams.get("format")],
    ["movements", url.searchParams.get("movement")]
  ];

  for (const [key, value] of mappings) {
    if (value && value !== "all") {
      requested.push([key, value]);
    }
  }

  if (requested.length === 0) {
    return NextResponse.json({ films: [] });
  }

  const slugSets = requested.map(([key, value]) => lookup[key]?.[value] ?? []);
  const matchingSlugs = intersectSlugSets(slugSets);
  const films = await readGeneratedCatalogueFilmsBySlugs(matchingSlugs);

  return NextResponse.json({ films });
}
