export type Locale = "en" | "it" | "fr" | "es" | "de" | "pt";

export type LocalizedString = {
  en: string;
  it?: string;
  fr?: string;
  es?: string;
  de?: string;
  pt?: string;
};

export type EditorialCategory =
  | "must_watch_cinema"
  | "silent_films"
  | "noir_crime_mystery"
  | "horror_cult"
  | "adventure_frontier"
  | "comedy_music_entertainment"
  | "martial_arts_action"
  | "family_animation"
  | "forgotten_gems";

export type SoundType = "silent" | "sound" | "part_talkie" | "unknown";

export type RightsStatus =
  | "public_domain"
  | "freely_licensed"
  | "claimed_public_domain"
  | "needs_manual_review"
  | "unknown"
  | "restricted_or_unclear";

export type SourceType =
  | "internet_archive"
  | "wikidata"
  | "wikipedia"
  | "wikimedia_commons"
  | "manual"
  | "other";

export type VideoSourceProvider = "internet_archive" | "wikimedia_commons" | "youtube" | "other";

export type VideoSource = {
  id: string;
  provider: VideoSourceProvider;
  label: string;
  href: string;
  embedUrl?: string | null;
  isPrimary: boolean;
};

export type FilmSourceLinks = {
  internetArchive: string;
  directVideo?: string;
  wikidata?: string;
  wikipedia?: string;
  commons?: string;
  youtube?: string;
  imdb?: string;
  [key: string]: string | undefined;
};

export type FilmRecord = {
  id: string;
  slug: string;
  title: LocalizedString;
  originalTitle?: string | null;
  year?: number | null;
  decade?: string | null;
  releaseDate?: string | null;
  durationMinutes?: number | null;
  displayDurationMinutes?: number | null;
  description?: LocalizedString | null;
  editorialCategories: EditorialCategory[];
  sound: {
    type: SoundType;
    label?: string | null;
    needsVerification: boolean;
  };
  wikidata: {
    id?: string | null;
    url?: string | null;
    matched: boolean;
  };
  wikipedia: {
    title?: string | null;
    urls?: Partial<Record<Locale, string>> | null;
    extracts?: Partial<Record<Locale, string>> | null;
    matched: boolean;
  };
  commons: {
    imageUrl?: string | null;
    posterUrl?: string | null;
    filePageUrl?: string | null;
    licenseLabel?: string | null;
    attribution?: string | null;
    matched: boolean;
  };
  internetArchive: {
    itemId: string;
    fileName: string;
    sourceUrl: string;
    embedUrl: string;
    directFileUrl: string;
    thumbnailUrl?: string | null;
    format: string;
  };
  metadata: {
    genres: LocalizedString[];
    languages: LocalizedString[];
    countries: LocalizedString[];
    directors: string[];
    cast: string[];
  };
  people: {
    directors: PersonCredit[];
    cast: PersonCredit[];
  };
  playback: {
    playable: boolean;
    source: "internet_archive";
  };
  videoSources: VideoSource[];
  rights: {
    status: RightsStatus;
    label?: string | null;
    source: SourceType;
    note: string;
    needsManualReview: boolean;
  };
  quality: {
    hasVideo: boolean;
    hasWikidata: boolean;
    hasWikipediaExtract: boolean;
    hasImage: boolean;
    hasRightsClaim: boolean;
    completenessScore: number;
    warnings: string[];
  };
  sourceLinks: FilmSourceLinks;
  backendHints?: {
    sectionLabels?: string[];
    instanceLabels?: string[];
    cardImageUrl?: string | null;
  };
  createdAt?: string;
  updatedAt?: string;
};

export type PersonCredit = {
  name: string;
  character?: string | null;
  wikidataId?: string | null;
  wikipediaUrl?: string | null;
  imageUrl?: string | null;
  role?: string | null;
};

export type FilmRow = {
  id: string;
  slug: string;
  title: LocalizedString;
  original_title: string | null;
  year: number | null;
  decade: string | null;
  release_date: string | null;
  duration_minutes: number | null;
  description: LocalizedString | null;
  editorial_categories: EditorialCategory[];
  sound_type: SoundType;
  sound_label: string | null;
  sound_needs_verification: boolean;
  wikidata_id: string | null;
  wikidata_url: string | null;
  wikidata_matched: boolean;
  wikipedia_title: string | null;
  wikipedia_urls: Partial<Record<Locale, string>> | null;
  wikipedia_extracts: Partial<Record<Locale, string>> | null;
  wikipedia_matched: boolean;
  commons_image_url: string | null;
  commons_poster_url: string | null;
  commons_file_page_url: string | null;
  commons_license_label: string | null;
  commons_attribution: string | null;
  commons_matched: boolean;
  ia_item_id: string;
  ia_file_name: string;
  ia_source_url: string;
  ia_embed_url: string;
  ia_direct_file_url: string;
  ia_thumbnail_url: string | null;
  ia_format: string;
  metadata_genres: LocalizedString[];
  metadata_languages: LocalizedString[];
  metadata_countries: LocalizedString[];
  metadata_directors: string[];
  metadata_cast: string[];
  people_directors: PersonCredit[];
  people_cast: PersonCredit[];
  playable: boolean;
  playback_source: "internet_archive";
  rights_status: RightsStatus;
  rights_label: string | null;
  rights_source: SourceType;
  rights_note: string;
  rights_needs_manual_review: boolean;
  has_video: boolean;
  has_wikidata: boolean;
  has_wikipedia_extract: boolean;
  has_image: boolean;
  has_rights_claim: boolean;
  completeness_score: number;
  quality_warnings: string[];
  source_links: FilmSourceLinks;
  created_at?: string;
  updated_at?: string;
};
