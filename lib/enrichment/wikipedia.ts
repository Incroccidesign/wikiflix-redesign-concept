export type WikipediaSummary = {
  title: string;
  extract?: string;
  content_urls?: {
    desktop?: {
      page?: string;
    };
  };
};

export async function fetchWikipediaSummary(title: string): Promise<WikipediaSummary | null> {
  const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, {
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
}
