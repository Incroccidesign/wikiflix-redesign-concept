import { unstable_cache } from "next/cache";

export type WikipediaSummary = {
  title: string;
  extract?: string;
  content_urls?: {
    desktop?: {
      page?: string;
    };
  };
};

function extractWikipediaTitleFromUrl(url?: string | null) {
  if (!url) {
    return null;
  }

  try {
    const parsed = new URL(url);
    const lastSegment = parsed.pathname.split("/").filter(Boolean).pop();
    return lastSegment ? decodeURIComponent(lastSegment).replace(/_/g, " ") : null;
  } catch {
    return null;
  }
}

const fetchWikipediaSummaryCached = unstable_cache(
  async (title: string): Promise<WikipediaSummary | null> => {
  const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, {
    next: { revalidate: 60 * 60 * 24 },
    headers: {
      "User-Agent": "wikiflix-redesign-concept/0.1 enrichment script"
    }
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Wikipedia summary fetch failed for ${title}: ${response.status}`);
  }

    return (await response.json()) as WikipediaSummary;
  },
  ["wikipedia-summary"],
  { revalidate: 60 * 60 * 24 }
);

export async function fetchWikipediaSummary(title: string): Promise<WikipediaSummary | null> {
  return fetchWikipediaSummaryCached(title);
}

export async function fetchWikipediaSummaryFromUrl(url?: string | null): Promise<WikipediaSummary | null> {
  const title = extractWikipediaTitleFromUrl(url);
  if (!title) {
    return null;
  }

  return fetchWikipediaSummary(title);
}
