import { manualWikidataMatches, type ManualMatchSlug } from "@/data/enrichment-seeds";
import { calculateEnrichedCompletenessScore, calculateEnrichedWarnings } from "@/lib/enrichment/score";
import { createSupabaseAdminClient } from "@/lib/enrichment/supabase-admin";
import type { EnrichedFilmPatch } from "@/lib/enrichment/types";
import {
  entitiesToLocalizedLabels,
  entitiesToNames,
  entitiesToPeople,
  fetchCommonsImage,
  fetchWikidataEntities,
  fetchWikidataEntity,
  parseFilmEntity
} from "@/lib/enrichment/wikidata";
import { fetchWikipediaSummary } from "@/lib/enrichment/wikipedia";
import type { FilmRow } from "@/lib/types";

function getDecade(year?: number | null) {
  return year ? `${Math.floor(year / 10) * 10}s` : "unknown";
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mergeSourceLinks(existing: FilmRow["source_links"], patch: Partial<FilmRow["source_links"]>) {
  return {
    ...(existing ?? {}),
    ...patch
  };
}

async function buildEnrichmentPatch(slug: ManualMatchSlug, existing: FilmRow): Promise<EnrichedFilmPatch> {
  const manualMatch = manualWikidataMatches[slug];
  const entity = await fetchWikidataEntity(manualMatch.wikidataId);
  const filmData = parseFilmEntity(entity);
  const linkedEntities = await fetchWikidataEntities([
    ...filmData.directorIds,
    ...filmData.castIds,
    ...filmData.genreIds,
    ...filmData.countryIds,
    ...filmData.languageIds
  ]);

  const wikipediaTitle = filmData.wikipediaTitle ?? manualMatch.wikipediaTitle;
  const wikipediaSummary = wikipediaTitle ? await fetchWikipediaSummary(wikipediaTitle) : null;

  let commonsPoster = null;
  let commonsImage = null;

  try {
    commonsPoster = await fetchCommonsImage(filmData.posterFile);
  } catch (error) {
    console.warn(`[${slug}] Commons poster warning:`, error instanceof Error ? error.message : error);
  }

  try {
    commonsImage = !commonsPoster ? await fetchCommonsImage(filmData.imageFile) : null;
  } catch (error) {
    console.warn(`[${slug}] Commons image warning:`, error instanceof Error ? error.message : error);
  }

  const selectedImage = commonsPoster ?? commonsImage;
  const hasImage = Boolean(selectedImage?.licenseLabel && selectedImage.url);
  const year = filmData.year ?? existing.year;
  const sourceLinks = mergeSourceLinks(existing.source_links, {
    internetArchive: existing.source_links.internetArchive,
    wikidata: `https://www.wikidata.org/wiki/${manualMatch.wikidataId}`,
    wikipedia: wikipediaSummary?.content_urls?.desktop?.page,
    commons: selectedImage?.filePageUrl
  });

  const patch: EnrichedFilmPatch = {
    wikidata_id: manualMatch.wikidataId,
    wikidata_url: `https://www.wikidata.org/wiki/${manualMatch.wikidataId}`,
    wikidata_matched: true,
    wikipedia_title: wikipediaSummary?.title ?? wikipediaTitle.replaceAll("_", " "),
    wikipedia_urls: wikipediaSummary?.content_urls?.desktop?.page ? { en: wikipediaSummary.content_urls.desktop.page } : existing.wikipedia_urls,
    wikipedia_extracts: wikipediaSummary?.extract ? { en: wikipediaSummary.extract } : existing.wikipedia_extracts,
    wikipedia_matched: Boolean(wikipediaSummary?.extract),
    commons_poster_url: commonsPoster && hasImage ? commonsPoster.url : existing.commons_poster_url,
    commons_image_url: commonsImage && hasImage ? commonsImage.url : existing.commons_image_url,
    commons_file_page_url: selectedImage && hasImage ? selectedImage.filePageUrl : existing.commons_file_page_url,
    commons_license_label: selectedImage && hasImage ? selectedImage.licenseLabel ?? null : existing.commons_license_label,
    commons_attribution: selectedImage && hasImage ? selectedImage.attribution ?? null : existing.commons_attribution,
    commons_matched: hasImage,
    year,
    decade: getDecade(year),
    duration_minutes: filmData.durationMinutes ?? existing.duration_minutes,
    metadata_genres: entitiesToLocalizedLabels(filmData.genreIds, linkedEntities),
    metadata_languages: entitiesToLocalizedLabels(filmData.languageIds, linkedEntities),
    metadata_countries: entitiesToLocalizedLabels(filmData.countryIds, linkedEntities),
    metadata_directors: entitiesToNames(filmData.directorIds, linkedEntities),
    metadata_cast: entitiesToNames(filmData.castIds, linkedEntities),
    people_directors: entitiesToPeople(filmData.directorIds, linkedEntities, "Director"),
    people_cast: entitiesToPeople(filmData.castIds, linkedEntities),
    has_video: true,
    has_wikidata: true,
    has_wikipedia_extract: Boolean(wikipediaSummary?.extract),
    has_image: hasImage,
    has_rights_claim: true,
    rights_status: "claimed_public_domain",
    rights_label: existing.rights_label ?? "Public Domain Mark 1.0",
    rights_source: existing.rights_source ?? "internet_archive",
    rights_needs_manual_review: true,
    rights_note: "Rights status is derived from source metadata and has not been independently verified by this project.",
    source_links: sourceLinks
  };

  patch.completeness_score = calculateEnrichedCompletenessScore(patch);
  patch.quality_warnings = calculateEnrichedWarnings(patch);

  return patch;
}

export async function enrichFilmBySlug(slug: ManualMatchSlug) {
  const supabase = createSupabaseAdminClient();
  const { data: existing, error: fetchError } = await supabase.from("films").select("*").eq("slug", slug).maybeSingle();

  if (fetchError) {
    throw new Error(`[${slug}] Supabase fetch failed: ${fetchError.message}`);
  }

  if (!existing) {
    throw new Error(`[${slug}] Film row not found. Run npm run seed:films first.`);
  }

  const patch = await buildEnrichmentPatch(slug, existing);
  const { error: updateError } = await supabase.from("films").update(patch).eq("slug", slug);

  if (updateError) {
    throw new Error(`[${slug}] Supabase update failed: ${updateError.message}`);
  }

  console.log(`[${slug}] updated fields:`);
  console.log({
    wikidata_id: patch.wikidata_id,
    wikipedia_title: patch.wikipedia_title,
    year: patch.year,
    duration_minutes: patch.duration_minutes,
    directors: patch.metadata_directors,
    cast: patch.metadata_cast?.slice(0, 5),
    countries: patch.metadata_countries?.map((item) => item.en),
    languages: patch.metadata_languages?.map((item) => item.en),
    genres: patch.metadata_genres?.map((item) => item.en),
    has_image: patch.has_image,
    completeness_score: patch.completeness_score,
    quality_warnings: patch.quality_warnings
  });
}

export async function enrichAllManualMatches() {
  for (const slug of Object.keys(manualWikidataMatches) as ManualMatchSlug[]) {
    try {
      await enrichFilmBySlug(slug);
      await delay(350);
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
      process.exitCode = 1;
    }
  }
}

if (process.argv[1]?.endsWith("enrich-films.ts")) {
  enrichAllManualMatches().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
