import { getDisplayDurationMinutes } from "@/lib/duration";
import { buildFilmVideoSources } from "@/lib/internet-archive";
import type { FilmRecord, FilmRow, LocalizedString } from "@/lib/types";

const emptyLocalized = (fallback: string): LocalizedString => ({ en: fallback });

export function mapFilmRowToFilmRecord(row: FilmRow): FilmRecord {
  const displayDurationMinutes = getDisplayDurationMinutes({
    slug: row.slug,
    durationMinutes: row.duration_minutes
  });
  const internetArchive = {
    itemId: row.ia_item_id,
    fileName: row.ia_file_name,
    sourceUrl: row.ia_source_url,
    embedUrl: row.ia_embed_url,
    directFileUrl: row.ia_direct_file_url,
    thumbnailUrl: row.ia_thumbnail_url,
    format: row.ia_format
  };

  return {
    id: row.id,
    slug: row.slug,
    title: row.title ?? emptyLocalized(row.original_title ?? "Untitled film"),
    originalTitle: row.original_title,
    year: row.year,
    decade: row.decade,
    releaseDate: row.release_date,
    durationMinutes: row.duration_minutes,
    displayDurationMinutes,
    description: row.description,
    editorialCategories: row.editorial_categories ?? [],
    sound: {
      type: row.sound_type,
      label: row.sound_label,
      needsVerification: row.sound_needs_verification
    },
    wikidata: {
      id: row.wikidata_id,
      url: row.wikidata_url,
      matched: row.wikidata_matched
    },
    wikipedia: {
      title: row.wikipedia_title,
      urls: row.wikipedia_urls,
      extracts: row.wikipedia_extracts,
      matched: row.wikipedia_matched
    },
    commons: {
      imageUrl: row.commons_image_url,
      posterUrl: row.commons_poster_url,
      filePageUrl: row.commons_file_page_url,
      licenseLabel: row.commons_license_label,
      attribution: row.commons_attribution,
      matched: row.commons_matched
    },
    internetArchive,
    metadata: {
      genres: row.metadata_genres ?? [],
      languages: row.metadata_languages ?? [],
      countries: row.metadata_countries ?? [],
      directors: row.metadata_directors ?? [],
      cast: row.metadata_cast ?? []
    },
    people: {
      directors: row.people_directors ?? [],
      cast: row.people_cast ?? []
    },
    playback: {
      playable: row.playable,
      source: row.playback_source
    },
    videoSources: buildFilmVideoSources({
      internetArchive,
      sourceLinks: row.source_links
    }),
    rights: {
      status: row.rights_status,
      label: row.rights_label,
      source: row.rights_source,
      note: row.rights_note,
      needsManualReview: row.rights_needs_manual_review
    },
    quality: {
      hasVideo: row.has_video,
      hasWikidata: row.has_wikidata,
      hasWikipediaExtract: row.has_wikipedia_extract,
      hasImage: row.has_image,
      hasRightsClaim: row.has_rights_claim,
      completenessScore: row.completeness_score,
      warnings: row.quality_warnings ?? []
    },
    sourceLinks: row.source_links,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
