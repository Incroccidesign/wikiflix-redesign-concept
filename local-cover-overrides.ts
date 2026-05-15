import coverOverrides from "@/data/local-cover-overrides.json";

export type LocalCoverOverride = {
  commons_poster_url?: string | null;
  commons_image_url?: string | null;
  commons_file_page_url?: string | null;
  commons_license_label?: string | null;
  commons_attribution?: string | null;
  wikidata_id?: string | null;
  wikidata_url?: string | null;
};

export const localCoverOverrides = coverOverrides as Record<string, LocalCoverOverride>;
