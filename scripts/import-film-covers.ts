import { manualWikidataMatches } from "@/data/enrichment-seeds";
import { calculateEnrichedCompletenessScore, calculateEnrichedWarnings } from "@/lib/enrichment/score";
import { createSupabaseAdminClient } from "@/lib/enrichment/supabase-admin";
import {
  fetchCommonsImage,
  fetchWikidataEntity,
  parseFilmEntity,
  resolveLikelyFilmEntity
} from "@/lib/enrichment/wikidata";
import type { FilmRow } from "@/lib/types";

type CoverPatch = Partial<FilmRow>;

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mergeSourceLinks(existing: FilmRow["source_links"], patch: Partial<FilmRow["source_links"]>) {
  return {
    ...(existing ?? {}),
    ...patch
  };
}

async function resolveEntityForFilm(film: FilmRow) {
  if (film.wikidata_id) {
    return fetchWikidataEntity(film.wikidata_id);
  }

  const manualMatch = manualWikidataMatches[film.slug as keyof typeof manualWikidataMatches];

  if (manualMatch) {
    return fetchWikidataEntity(manualMatch.wikidataId);
  }

  return resolveLikelyFilmEntity(film.original_title ?? film.title.en, film.year);
}

async function buildCoverPatch(film: FilmRow): Promise<CoverPatch | null> {
  const entity = await resolveEntityForFilm(film);

  if (!entity) {
    console.warn(`[${film.slug}] no safe Wikidata match found.`);
    return null;
  }

  const filmData = parseFilmEntity(entity);

  if (!filmData.posterFile && !filmData.imageFile) {
    console.warn(`[${film.slug}] Wikidata match ${entity.id} has no P3383/P18 image.`);
    return null;
  }

  let poster = null;
  let image = null;

  if (filmData.posterFile) {
    try {
      poster = await fetchCommonsImage(filmData.posterFile);
    } catch (error) {
      console.warn(`[${film.slug}] poster fetch failed:`, error instanceof Error ? error.message : error);
    }
  }

  if (!poster && filmData.imageFile) {
    try {
      image = await fetchCommonsImage(filmData.imageFile);
    } catch (error) {
      console.warn(`[${film.slug}] image fetch failed:`, error instanceof Error ? error.message : error);
    }
  }

  const selected = poster ?? image;

  if (!selected?.url || !selected.filePageUrl) {
    console.warn(`[${film.slug}] no reusable Commons image metadata found.`);
    return null;
  }

  const patch: CoverPatch = {
    wikidata_id: film.wikidata_id ?? entity.id,
    wikidata_url: film.wikidata_url ?? `https://www.wikidata.org/wiki/${entity.id}`,
    wikidata_matched: film.wikidata_matched || Boolean(entity.id),
    commons_poster_url: poster?.url ?? film.commons_poster_url,
    commons_image_url: image?.url ?? film.commons_image_url,
    commons_file_page_url: selected.filePageUrl,
    commons_license_label: selected.licenseLabel ?? film.commons_license_label,
    commons_attribution: selected.attribution ?? film.commons_attribution,
    commons_matched: true,
    has_image: true,
    source_links: mergeSourceLinks(film.source_links, {
      wikidata: film.source_links.wikidata ?? `https://www.wikidata.org/wiki/${entity.id}`,
      commons: selected.filePageUrl
    })
  };

  patch.completeness_score = calculateEnrichedCompletenessScore({
    ...film,
    ...patch,
    has_video: film.has_video,
    has_wikipedia_extract: film.has_wikipedia_extract,
    has_wikidata: patch.wikidata_matched ?? film.has_wikidata,
    has_image: true,
    rights_status: film.rights_status,
    rights_needs_manual_review: film.rights_needs_manual_review
  });
  patch.quality_warnings = calculateEnrichedWarnings({
    ...film,
    ...patch,
    has_video: film.has_video,
    has_wikidata: patch.wikidata_matched ?? film.has_wikidata,
    has_wikipedia_extract: film.has_wikipedia_extract,
    has_image: true,
    rights_status: film.rights_status,
    rights_needs_manual_review: film.rights_needs_manual_review
  });

  return patch;
}

async function importFilmCovers() {
  const supabase = createSupabaseAdminClient();
  const { data: films, error } = await supabase.from("films").select("*").order("title");

  if (error) {
    throw new Error(`Supabase film fetch failed: ${error.message}`);
  }

  if (!films?.length) {
    throw new Error("No films found. Run npm run seed:films first.");
  }

  let updated = 0;
  let skipped = 0;

  for (const film of films) {
    try {
      if (film.commons_poster_url || film.commons_image_url) {
        console.log(`[${film.slug}] already has image, skipping.`);
        skipped += 1;
        continue;
      }

      const patch = await buildCoverPatch(film);

      if (!patch) {
        skipped += 1;
        await delay(350);
        continue;
      }

      const { error: updateError } = await supabase.from("films").update(patch).eq("slug", film.slug);

      if (updateError) {
        throw new Error(updateError.message);
      }

      console.log(`[${film.slug}] imported cover from ${patch.commons_file_page_url}`);
      updated += 1;
      await delay(350);
    } catch (error) {
      console.warn(`[${film.slug}] skipped:`, error instanceof Error ? error.message : error);
      skipped += 1;
    }
  }

  console.log(`Cover import complete. Updated: ${updated}. Skipped: ${skipped}.`);
}

importFilmCovers().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
