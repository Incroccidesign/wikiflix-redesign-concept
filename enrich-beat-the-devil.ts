import { enrichFilmBySlug } from "@/scripts/enrich-films";

async function main() {
  await enrichFilmBySlug("beat-the-devil");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
