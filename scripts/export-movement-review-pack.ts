import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { readGeneratedCatalogueLite } from "../lib/generated-runtime";

const OUTPUT_DIR = path.join(process.cwd(), "exports", "movement-review-pack");

const PROMPT = `You are helping curate movement-based discovery sections for an open film catalogue.

Your task is to review the attached JSON film list and identify films that are plausible candidates for the following movement-oriented homepage section:

- Avant-garde
- Experimental Film
- Surrealist Cinema
- Cinema Pur
- Absolute Film
- City Symphony Film

Important rules:

1. Be conservative.
- Do not assign a film to a movement unless there is a real stylistic, historical or critical reason.
- Prefer precision over recall.

2. Use evidence from the dataset fields.
- title
- year
- countries
- languages
- genres
- directors
- editorial categories
- backend section labels
- backend instance labels
- Wikipedia title / URL

3. Do not invent evidence.
- If the dataset is too weak, leave the film unassigned.
- If a film looks only loosely related, mark it as uncertain instead of forcing it in.

4. A film may belong to more than one movement only if that overlap is historically credible.

5. Focus on candidate discovery, not final truth claims.
- We want a shortlist for human review.

Please return your answer as valid JSON with this shape:

{
  "summary": {
    "reviewed_films": number,
    "movement_counts": {
      "avant-garde": number,
      "experimental-film": number,
      "surrealist-cinema": number,
      "cinema-pur": number,
      "absolute-film": number,
      "city-symphony-film": number
    }
  },
  "candidates": [
    {
      "slug": "string",
      "title": "string",
      "year": 1927,
      "suggested_movements": ["experimental-film"],
      "confidence": "high | medium | low",
      "reasoning": "short explanation grounded in the provided metadata",
      "needs_human_review": true
    }
  ],
  "uncertain_or_borderline": [
    {
      "slug": "string",
      "title": "string",
      "year": 1927,
      "possible_movements": ["avant-garde"],
      "reasoning": "short explanation"
    }
  ]
}

Do not include prose outside the JSON.
`;

type MovementReviewFilm = {
  slug: string;
  title: string;
  year: number | null;
  decade: string | null;
  durationMinutes: number | null;
  countries: string[];
  languages: string[];
  genres: string[];
  directors: string[];
  editorialCategories: string[];
  soundType: string;
  wikipediaTitle: string | null;
  wikipediaUrl: string | null;
  wikidataId: string | null;
  wikidataUrl: string | null;
  backendSectionLabels: string[];
  backendInstanceLabels: string[];
};

async function main() {
  const films = await readGeneratedCatalogueLite();

  if (!films || films.length === 0) {
    throw new Error("No generated catalogue was available. Regenerate runtime data before exporting the movement review pack.");
  }

  const reviewFilms: MovementReviewFilm[] = films.map((film) => ({
    slug: film.slug,
    title: film.title.en,
    year: film.year ?? null,
    decade: film.decade ?? null,
    durationMinutes: film.durationMinutes ?? null,
    countries: film.metadata.countries.map((value) => value.en),
    languages: film.metadata.languages.map((value) => value.en),
    genres: film.metadata.genres.map((value) => value.en),
    directors: film.metadata.directors,
    editorialCategories: film.editorialCategories,
    soundType: film.sound.type,
    wikipediaTitle: film.wikipedia.title ?? null,
    wikipediaUrl: film.wikipedia.urls?.en ?? null,
    wikidataId: film.wikidata.id ?? null,
    wikidataUrl: film.wikidata.url ?? null,
    backendSectionLabels: film.backendHints?.sectionLabels ?? [],
    backendInstanceLabels: film.backendHints?.instanceLabels ?? []
  }));

  await mkdir(OUTPUT_DIR, { recursive: true });

  await Promise.all([
    writeFile(path.join(OUTPUT_DIR, "movement-review-prompt.md"), PROMPT, "utf8"),
    writeFile(
      path.join(OUTPUT_DIR, "movement-review-films.json"),
      JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          filmCount: reviewFilms.length,
          fields: [
            "slug",
            "title",
            "year",
            "decade",
            "durationMinutes",
            "countries",
            "languages",
            "genres",
            "directors",
            "editorialCategories",
            "soundType",
            "wikipediaTitle",
            "wikipediaUrl",
            "wikidataId",
            "wikidataUrl",
            "backendSectionLabels",
            "backendInstanceLabels"
          ],
          films: reviewFilms
        },
        null,
        2
      ),
      "utf8"
    )
  ]);

  console.log(
    JSON.stringify(
      {
        outputDir: OUTPUT_DIR,
        filmCount: reviewFilms.length
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
