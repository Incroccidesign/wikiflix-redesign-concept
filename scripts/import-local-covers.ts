import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { manualWikidataMatches } from "@/data/enrichment-seeds";
import {
  fetchCommonsImage,
  fetchWikidataEntity,
  parseFilmEntity,
  resolveLikelyFilmEntity
} from "@/lib/enrichment/wikidata";
import type { LocalCoverOverride } from "@/lib/local-cover-overrides";
import { seedFilms, slugify } from "@/lib/seed-data";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function readExistingOverrides(outputPath: string) {
  try {
    const contents = await readFile(outputPath, "utf8");
    return JSON.parse(contents) as Record<string, LocalCoverOverride>;
  } catch {
    return {};
  }
}

async function withRateLimitRetry<T>(label: string, task: () => Promise<T>) {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const isRateLimited = message.includes("429") || message.toLowerCase().includes("rate");

      if (!isRateLimited || attempt === maxAttempts) {
        throw error;
      }

      const waitMs = attempt * 8000;
      console.warn(`[${label}] rate limited; waiting ${waitMs / 1000}s before retry ${attempt + 1}.`);
      await delay(waitMs);
    }
  }

  throw new Error(`[${label}] retry failed.`);
}

async function importLocalCovers() {
  const outputPath = path.join(process.cwd(), "data", "local-cover-overrides.json");
  const output = await readExistingOverrides(outputPath);
  let updated = 0;
  let skipped = 0;
  let alreadyPresent = 0;

  for (const film of seedFilms) {
    const slug = slugify(film.title);

    try {
      if (output[slug]?.commons_poster_url || output[slug]?.commons_image_url) {
        console.log(`[${slug}] local cover already present.`);
        alreadyPresent += 1;
        await delay(600);
        continue;
      }

      const manualMatch = manualWikidataMatches[slug as keyof typeof manualWikidataMatches];
      const entity = manualMatch
        ? await withRateLimitRetry(slug, () => fetchWikidataEntity(manualMatch.wikidataId))
        : await withRateLimitRetry(slug, () => resolveLikelyFilmEntity(film.title, film.year ?? null));

      if (!entity) {
        console.warn(`[${slug}] no safe Wikidata match found.`);
        skipped += 1;
        await delay(1200);
        continue;
      }

      const filmData = parseFilmEntity(entity);
      let poster = filmData.posterFile
        ? await withRateLimitRetry(slug, () => fetchCommonsImage(filmData.posterFile as string))
        : null;
      let image =
        !poster && filmData.imageFile
          ? await withRateLimitRetry(slug, () => fetchCommonsImage(filmData.imageFile as string))
          : null;
      const selected = poster ?? image;

      if (!selected?.url || !selected.filePageUrl) {
        console.warn(`[${slug}] no Commons cover/image found for ${entity.id}.`);
        skipped += 1;
        await delay(1200);
        continue;
      }

      output[slug] = {
        wikidata_id: entity.id,
        wikidata_url: `https://www.wikidata.org/wiki/${entity.id}`,
        commons_poster_url: poster?.url ?? null,
        commons_image_url: image?.url ?? null,
        commons_file_page_url: selected.filePageUrl,
        commons_license_label: selected.licenseLabel ?? null,
        commons_attribution: selected.attribution ?? null
      };

      console.log(`[${slug}] local cover imported from ${selected.filePageUrl}`);
      updated += 1;
      await delay(1200);
    } catch (error) {
      console.warn(`[${slug}] skipped:`, error instanceof Error ? error.message : error);
      skipped += 1;
      await delay(1200);
    }
  }

  await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");

  console.log(
    `Local cover import complete. Updated: ${updated}. Already present: ${alreadyPresent}. Skipped: ${skipped}.`
  );
  console.log(`Wrote ${outputPath}`);
}

importLocalCovers().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
