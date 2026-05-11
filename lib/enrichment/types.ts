import type { FilmRow, LocalizedString, PersonCredit } from "@/lib/types";

export type WikidataEntity = {
  id: string;
  labels?: Record<string, { language: string; value: string }>;
  descriptions?: Record<string, { language: string; value: string }>;
  claims?: Record<string, WikidataClaim[]>;
  sitelinks?: Record<string, { site: string; title: string; url?: string }>;
};

export type WikidataClaim = {
  mainsnak?: {
    datavalue?: {
      value?:
        | {
            id?: string;
            "numeric-id"?: number;
            time?: string;
            amount?: string;
            unit?: string;
          }
        | string;
    };
  };
  qualifiers?: Record<string, WikidataClaim[]>;
};

export type CommonsImage = {
  url: string;
  filePageUrl: string;
  licenseLabel?: string | null;
  attribution?: string | null;
};

export type EnrichedFilmPatch = Partial<Omit<FilmRow, "id" | "created_at" | "updated_at">> & {
  people_directors?: PersonCredit[];
  people_cast?: PersonCredit[];
  metadata_genres?: LocalizedString[];
  metadata_languages?: LocalizedString[];
  metadata_countries?: LocalizedString[];
};
