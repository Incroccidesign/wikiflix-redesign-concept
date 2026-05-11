import { mapFilmRowToFilmRecord } from "@/lib/film-mappers";
import combinedSeedData from "@/lib/seed-data.combined";
import { localCoverOverrides } from "@/lib/local-cover-overrides";
import type { FilmRecord, FilmRow } from "@/lib/types";

type DemoSeedRow = Omit<FilmRow, "id" | "created_at" | "updated_at">;

function applyLocalOverrides(row: DemoSeedRow): DemoSeedRow {
  const overrides = localCoverOverrides[row.slug];

  if (!overrides) {
    return { ...row };
  }

  const commonsPosterUrl = overrides.commons_poster_url ?? row.commons_poster_url;
  const commonsImageUrl = overrides.commons_image_url ?? row.commons_image_url;
  const commonsFilePageUrl = overrides.commons_file_page_url ?? row.commons_file_page_url;
  const wikidataUrl = overrides.wikidata_url ?? row.wikidata_url;

  return {
    ...row,
    wikidata_id: overrides.wikidata_id ?? row.wikidata_id,
    wikidata_url: wikidataUrl,
    wikidata_matched: row.wikidata_matched || Boolean(overrides.wikidata_id),
    commons_poster_url: commonsPosterUrl,
    commons_image_url: commonsImageUrl,
    commons_file_page_url: commonsFilePageUrl,
    commons_license_label: overrides.commons_license_label ?? row.commons_license_label,
    commons_attribution: overrides.commons_attribution ?? row.commons_attribution,
    commons_matched: row.commons_matched || Boolean(commonsPosterUrl || commonsImageUrl),
    has_wikidata: row.has_wikidata || Boolean(overrides.wikidata_id),
    has_image: row.has_image || Boolean(commonsPosterUrl || commonsImageUrl),
    source_links: {
      ...row.source_links,
      ...(wikidataUrl ? { wikidata: wikidataUrl } : {}),
      ...(commonsFilePageUrl ? { commons: commonsFilePageUrl } : {})
    }
  };
}

export function buildSeedRows(): DemoSeedRow[] {
  return combinedSeedData.map((row) => applyLocalOverrides(row as unknown as DemoSeedRow));
}

export function buildDemoFilms(): FilmRecord[] {
  return buildSeedRows().map((row, index) =>
    mapFilmRowToFilmRecord({
      ...row,
      id: `demo-${index + 1}`
    })
  );
}

export const seedData = buildSeedRows();

export default seedData;
