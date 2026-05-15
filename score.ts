import type { EnrichedFilmPatch } from "@/lib/enrichment/types";

export function calculateEnrichedCompletenessScore(patch: EnrichedFilmPatch) {
  const score =
    (patch.has_video ? 20 : 0) +
    (patch.has_wikidata ? 20 : 0) +
    (patch.has_wikipedia_extract ? 20 : 0) +
    (patch.has_image ? 15 : 0) +
    (patch.year ? 5 : 0) +
    (patch.duration_minutes ? 5 : 0) +
    ((patch.metadata_genres?.length ?? 0) > 0 ? 5 : 0) +
    ((patch.metadata_directors?.length ?? 0) > 0 ? 5 : 0) +
    ((patch.metadata_countries?.length ?? 0) > 0 || (patch.metadata_languages?.length ?? 0) > 0 ? 5 : 0) +
    (patch.rights_status ? 5 : 0);

  return Math.min(score, 100);
}

export function calculateEnrichedWarnings(patch: EnrichedFilmPatch) {
  const warnings: string[] = [];

  if (!patch.has_wikidata) warnings.push("Needs Wikidata match");
  if (!patch.has_wikipedia_extract) warnings.push("Needs Wikipedia extract");
  if (!patch.has_image) warnings.push("Needs poster or image");
  if (patch.rights_needs_manual_review) warnings.push("Rights status requires manual review");

  return warnings;
}
