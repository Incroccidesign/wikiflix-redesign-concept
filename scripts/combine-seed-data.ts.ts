import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

type AnyFilmRow = Record<string, any>;

const ROOT = process.cwd();

const SOURCES = [
  {
    label: "base_enriched",
    file: path.join(ROOT, "lib", "seed-data.enriched.ts"),
    priority: 1,
  },
  {
    label: "priority_additions",
    file: path.join(ROOT, "lib", "seed-data.priority-additions.ts"),
    priority: 2,
  },
  {
    label: "generic_additions",
    file: path.join(ROOT, "lib", "seed-data.additions.ts"),
    priority: 3,
  },
];

const EXCLUDED_TITLES = new Set(
  [
    "Hoodwinked Too! Hood vs. Evil",
  ].map(normalizeTitle)
);

const CAUTION_TITLES = new Set(
  [
    "Citizenfour",
    "Le clan des siciliens",
    "Notorious",
    "Wings",
    "The Jazz Singer",
  ].map(normalizeTitle)
);

function normalizeTitle(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function normalizeSlug(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

function normalizeUrl(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\/$/, "");
}

function getTitle(row: AnyFilmRow): string {
  const rawTitle = row.title ?? row.name ?? "";

  if (typeof rawTitle === "string") {
    return rawTitle.trim();
  }

  if (rawTitle && typeof rawTitle === "object") {
    return String(
      rawTitle.en ??
        rawTitle.it ??
        rawTitle.original ??
        rawTitle.default ??
        Object.values(rawTitle).find((value) => typeof value === "string") ??
        ""
    ).trim();
  }

  return String(rawTitle ?? "").trim();
}

function getSlug(row: AnyFilmRow): string {
  return String(row.slug ?? "").trim();
}

function getWikidataId(row: AnyFilmRow): string {
  return String(
    row.wikidata_id ??
      row.wikidataId ??
      row.manual?.wikidataId ??
      row.external_ids?.wikidataId ??
      ""
  ).trim();
}

function getDirectVideoUrl(row: AnyFilmRow): string {
  return String(
    row.direct_video_url ??
      row.video_url ??
      row.videoUrl ??
      row.sources?.directVideoUrl ??
      row.archive?.directVideoUrl ??
      ""
  ).trim();
}

function isBadQNumberTitle(row: AnyFilmRow): boolean {
  const title = getTitle(row);
  return /^Q\d+$/i.test(title);
}

function extractArrayExport(moduleExports: Record<string, any>, sourceLabel: string): AnyFilmRow[] {
  const preferredNames = [
    "seedData",
    "seedRows",
    "films",
    "movies",
    "priorityFilmAdditions",
    "filmAdditions",
    "default",
  ];

  for (const name of preferredNames) {
    if (Array.isArray(moduleExports[name])) {
      return moduleExports[name];
    }
  }

  if (typeof moduleExports.buildSeedRows === "function") {
    const rows = moduleExports.buildSeedRows();
    if (Array.isArray(rows)) return rows;
  }

  const firstArray = Object.values(moduleExports).find(Array.isArray);
  if (Array.isArray(firstArray)) return firstArray;

  throw new Error(`No array export found in ${sourceLabel}`);
}

async function loadSource(source: (typeof SOURCES)[number]) {
  if (!fs.existsSync(source.file)) {
    throw new Error(`Missing source file: ${source.file}`);
  }

  const mod = await import(pathToFileURL(source.file).href);
  const rows = extractArrayExport(mod, source.label);

  return rows.map((row) => ({
    ...row,
    __source: source.label,
  }));
}

function stableStringify(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

async function main() {
  const allRows: AnyFilmRow[] = [];

  const sourceStats: Record<string, number> = {};

  for (const source of SOURCES) {
    const rows = await loadSource(source);
    sourceStats[source.label] = rows.length;
    allRows.push(...rows);
  }

  const selected: AnyFilmRow[] = [];
  const skipped: AnyFilmRow[] = [];

  const seenSlugs = new Set<string>();
  const seenWikidataIds = new Set<string>();
  const seenDirectVideoUrls = new Set<string>();

  for (const row of allRows) {
    const title = getTitle(row);
    const normalizedTitle = normalizeTitle(title);
    const slug = normalizeSlug(getSlug(row));
    const wikidataId = getWikidataId(row);
    const directVideoUrl = normalizeUrl(getDirectVideoUrl(row));

    const reasons: string[] = [];

    if (!title) {
      reasons.push("missing_title");
    }

    if (EXCLUDED_TITLES.has(normalizedTitle)) {
      reasons.push("manual_exclusion");
    }

    if (isBadQNumberTitle(row)) {
      reasons.push("bad_q_number_title");
    }

    if (slug && seenSlugs.has(slug)) {
      reasons.push("duplicate_slug");
    }

    if (wikidataId && seenWikidataIds.has(wikidataId)) {
      reasons.push("duplicate_wikidata_id");
    }

    if (directVideoUrl && seenDirectVideoUrls.has(directVideoUrl)) {
      reasons.push("duplicate_direct_video_url");
    }

    if (reasons.length > 0) {
      skipped.push({
        title,
        slug,
        wikidataId,
        directVideoUrl,
        source: row.__source,
        reasons,
      });
      continue;
    }

    const cleanRow = { ...row };
    delete cleanRow.__source;

    if (CAUTION_TITLES.has(normalizedTitle)) {
      cleanRow.rights_status = cleanRow.rights_status ?? "needs_manual_review";
      cleanRow.rights_needs_manual_review = true;
      cleanRow.editorial_flags = Array.from(
        new Set([...(cleanRow.editorial_flags ?? []), "rights_caution"])
      );
    } else {
      cleanRow.rights_needs_manual_review = true;
    }

    selected.push(cleanRow);

    if (slug) seenSlugs.add(slug);
    if (wikidataId) seenWikidataIds.add(wikidataId);
    if (directVideoUrl) seenDirectVideoUrls.add(directVideoUrl);
  }

  const outputPath = path.join(ROOT, "lib", "seed-data.combined.ts");
  const reportPath = path.join(ROOT, "reports", "combine-seed-data-report.json");

  const output = `// Auto-generated by scripts/combine-seed-data.ts
// Demo dataset for WikiFlix redesign.
// Rights metadata is intentionally conservative.
// Every row should keep rights_needs_manual_review: true.

export const seedData = ${stableStringify(selected)} as const;

export function buildSeedRows() {
  return seedData.map((row) => ({ ...row }));
}

export default seedData;
`;

  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(outputPath, output, "utf8");

  const report = {
    generated_at: new Date().toISOString(),
    total_input_rows: allRows.length,
    total_output_rows: selected.length,
    total_skipped_rows: skipped.length,
    source_stats: sourceStats,
    excluded_titles: Array.from(EXCLUDED_TITLES),
    caution_titles: Array.from(CAUTION_TITLES),
    skipped,
  };

  fs.writeFileSync(reportPath, stableStringify(report), "utf8");

  console.log("Combined seed generated.");
  console.log(`Input rows: ${allRows.length}`);
  console.log(`Output rows: ${selected.length}`);
  console.log(`Skipped rows: ${skipped.length}`);
  console.log(`Output: ${outputPath}`);
  console.log(`Report: ${reportPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});