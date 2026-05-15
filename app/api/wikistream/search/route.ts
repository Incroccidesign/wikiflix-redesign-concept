import { NextResponse } from "next/server";
import { applyHomepageThumbnailEnrichment } from "@/lib/films";
import { mapWikiStreamEntriesToFilms } from "@/lib/wikistream-mappers";
import { searchWikiStream } from "@/lib/wikistream-client";

export const revalidate = 0;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("query")?.trim() ?? "";

  if (query.length < 2) {
    return NextResponse.json({ films: [] });
  }

  try {
    const searchResponse = await searchWikiStream(query);
    const films = applyHomepageThumbnailEnrichment(
      mapWikiStreamEntriesToFilms(searchResponse.data.entries ?? [], [])
    );

    return NextResponse.json({ films });
  } catch (error) {
    console.error("WikiStream search proxy failed.", error);
    return NextResponse.json({ films: [], error: "search_failed" }, { status: 502 });
  }
}
