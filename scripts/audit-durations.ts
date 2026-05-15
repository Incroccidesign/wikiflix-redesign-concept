import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildSeedRows } from "@/lib/seed-data";
import { getDisplayDurationMinutes, normalizeDurationToMinutes } from "@/lib/duration";

type AuditedFilm = {
  slug: string;
  title: string;
  year: number | null;
  rawDuration: number | null;
  normalizedMinutes: number | null;
  kind: string;
};

const rows = buildSeedRows();

const auditedFilms: AuditedFilm[] = rows.map((row) => {
  const normalized = normalizeDurationToMinutes(row.duration_minutes);

  return {
    slug: row.slug,
    title: row.title.en,
    year: row.year,
    rawDuration: row.duration_minutes,
    normalizedMinutes: getDisplayDurationMinutes({
      slug: row.slug,
      durationMinutes: row.duration_minutes
    }),
    kind: normalized.kind
  };
});

const summary = auditedFilms.reduce<Record<string, number>>((accumulator, film) => {
  accumulator[film.kind] = (accumulator[film.kind] ?? 0) + 1;
  return accumulator;
}, {});

const report = {
  generatedAt: new Date().toISOString(),
  totalFilms: auditedFilms.length,
  summary,
  accepted: auditedFilms.filter((film) => film.normalizedMinutes !== null),
  rejected: auditedFilms.filter((film) => film.normalizedMinutes === null)
};

const outputPath = resolve(process.cwd(), "reports", "duration-audit-report.json");

writeFileSync(outputPath, JSON.stringify(report, null, 2));

console.log(`Duration audit written to ${outputPath}`);
console.log(`Total films: ${report.totalFilms}`);
console.log(`Accepted durations: ${report.accepted.length}`);
console.log(`Rejected or missing durations: ${report.rejected.length}`);
