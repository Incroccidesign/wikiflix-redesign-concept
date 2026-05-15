import { getFilms } from "@/lib/films";
import {
  buildBackendMovementCollections,
  buildIndexedFilms,
  DECADE_NAVIGATION_IMAGES,
  PLACE_NAVIGATION_IMAGES
} from "@/lib/catalogue-config";

const ACROSS_PLACES_HOMEPAGE_ORDER = [
  "United States",
  "France",
  "Germany",
  "Italy",
  "United Kingdom",
  "Soviet Union",
  "Japan",
  "Netherlands",
  "Spain",
  "Australia",
  "Canada",
  "Russia"
] as const;

async function main() {
  const films = await getFilms();
  const indexedFilms = buildIndexedFilms(films);

  const decadeNavigationItems = Object.keys(DECADE_NAVIGATION_IMAGES)
    .map((value) => ({
      value,
      count: indexedFilms.filter((item) => item.era === value).length,
      imageUrl: DECADE_NAVIGATION_IMAGES[value]
    }))
    .filter((item) => item.count > 0);

  const counts = new Map<string, number>();
  for (const item of indexedFilms) {
    for (const value of item.countries) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }

  const placeNavigationItems = ACROSS_PLACES_HOMEPAGE_ORDER
    .filter((value) => Boolean(PLACE_NAVIGATION_IMAGES[value]))
    .map((value) => ({
      value,
      count: counts.get(value) ?? 0,
      imageUrl: PLACE_NAVIGATION_IMAGES[value]
    }))
    .filter((item) => item.count > 0);

  const movementCollections = buildBackendMovementCollections(indexedFilms).map((collection) => ({
    id: collection.id,
    count: collection.films.length,
    imageUrl: collection.imageUrl ?? null
  }));

  console.log(
    JSON.stringify(
      {
        filmCount: films.length,
        decadeNavigationItems,
        placeNavigationItems,
        movementCollections
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
