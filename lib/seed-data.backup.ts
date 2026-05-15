import type { EditorialCategory, FilmRecord, FilmRow } from "@/lib/types";
import { localCoverOverrides } from "@/lib/local-cover-overrides";

export const rightsNote =
  "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.";

export const qualityWarnings = [
  "Needs Wikidata match",
  "Needs Wikipedia extract",
  "Needs poster or image",
  "Rights status requires manual review"
];

type SeedFilm = {
  title: string;
  fileName: string;
  year?: number;
};

export const seedFilms: SeedFilm[] = [
  { title: "Beat the Devil", fileName: "Beat_the_Devil.avi", year: 1953 },
  { title: "Billy the Kid Returns", fileName: "Billy_the_Kid_Returns.avi" },
  { title: "Black Americana 1", fileName: "Black_Americana1.avi" },
  { title: "Black Americana 2", fileName: "Black_Americana2.avi" },
  { title: "Black Tights", fileName: "Black_Tights.avi" },
  { title: "Breakfast in Hollywood", fileName: "Breakfast_in_Hollywood.avi" },
  { title: "Broadway Limited", fileName: "Broadway_Limited.avi" },
  { title: "Calendar Girl", fileName: "Calendar_Girl.avi" },
  { title: "Cathy's Curse", fileName: "Cathys_Curse.avi" },
  { title: "Cry of the Innocent", fileName: "Cry_of_the_Innocent.avi" },
  { title: "Curse of Demon Mountain", fileName: "Curse_of_Demon_Mountain.avi" },
  { title: "D.O.A.", fileName: "D.O.A._1949.avi", year: 1949 },
  { title: "Day of the Wolves", fileName: "Day_of_the_Wolves.avi" },
  { title: "Death Machines", fileName: "Death_Machines.avi" },
  { title: "Deep Red", fileName: "Deep_Red.avi" },
  { title: "Devil Times Five", fileName: "Devil_Times_Five.avi" },
  { title: "Dixiana", fileName: "Dixiana.avi" },
  { title: "Fiesta", fileName: "Fiesta.avi" },
  { title: "Funeral Home", fileName: "Funeral_Home.avi" },
  { title: "Hercules and the Masked Rider", fileName: "Hercules_and_the_Masked_Rider.avi" },
  { title: "Hi-De-Ho", fileName: "Hi-De-Ho.avi" },
  { title: "Jack and the Beanstalk", fileName: "Jack_and_the_Beanstalk.avi" },
  { title: "Jane Eyre", fileName: "Jane_Eyre.avi" },
  { title: "Kid Vengeance", fileName: "Kid_Vengeance.avi" },
  { title: "Killer of Snakes / Fox of Shaolin", fileName: "Killer_of_Snakes_Fox_of_Shaolin.avi" },
  { title: "Kung Fu Arts", fileName: "Kung_Fu_Arts.avi" },
  { title: "Last of the Mohicans", fileName: "Last_of_the_Mohicans.avi" },
  { title: "Let's Get Tough", fileName: "Lets_Get_Tough.avi" },
  { title: "Let's Go Collegiate", fileName: "Lets_Go_Collegiate.avi" },
  { title: "Li'l Abner", fileName: "Lil_Abner.avi" },
  { title: "Little Lord Fauntleroy", fileName: "Little_Lord_Fauntelroy.avi" },
  { title: "Long John Silver", fileName: "Long_John_Silver.avi" },
  { title: "Lost Jungle", fileName: "Lost_Jungle.avi" },
  { title: "Malice in the Palace", fileName: "Malice_in_the_Palace.avi" },
  { title: "Man of the Frontier", fileName: "Man_of_the_Frontier.avi" },
  { title: "Managed Money", fileName: "Managed_Money.avi" },
  { title: "Manhunt", fileName: "Manhunt.avi" },
  { title: "Maniac", fileName: "Maniac.avi", year: 1934 },
  { title: "Mesa of Lost Women", fileName: "Mesa_of_Lost_Women.avi", year: 1953 },
  { title: "Messiah of Evil", fileName: "Messiah_of_Evil.avi", year: 1973 },
  { title: "Millions", fileName: "Millions.avi" },
  { title: "Minstrel Man", fileName: "Minstrel_Man.avi" },
  { title: "Monster from a Prehistoric Planet", fileName: "Monster_from_a_Prehistoric_Planet.avi" },
  { title: "Mr. Imperium", fileName: "Mr_Imperium.avi" },
  { title: "Mr. Piper: Ali Baba", fileName: "Mr_Piper_Ali_Baba.avi" },
  { title: "Mr. Piper: Brave Molly", fileName: "Mr_Piper_Brave_Molly.avi" },
  { title: "Mr. Piper: Hasty and the Princess", fileName: "Mr_Piper_Hasty_and_the_Princess.avi" },
  { title: "Mr. Piper: The Kindhearted Girl", fileName: "Mr_Piper_The_Kindhearted_Girl.avi" },
  { title: "Mr. Piper: The Magic Horn", fileName: "Mr_Piper_The_Magic_Horn.avi" },
  { title: "Mr. Piper: The Proud Princess", fileName: "Mr_Piper_The_Proud_Princess.avi" }
];

const categoryAssignments: Record<EditorialCategory, string[]> = {
  must_watch_cinema: [
    "D.O.A.",
    "Beat the Devil",
    "Jane Eyre",
    "Little Lord Fauntleroy",
    "Last of the Mohicans",
    "Jack and the Beanstalk",
    "Maniac",
    "Mesa of Lost Women",
    "Messiah of Evil",
    "Hi-De-Ho",
    "Long John Silver",
    "Broadway Limited",
    "Breakfast in Hollywood"
  ],
  silent_films: [],
  noir_crime_mystery: ["D.O.A.", "Manhunt", "Maniac", "Cry of the Innocent", "Day of the Wolves"],
  horror_cult: [
    "Maniac",
    "Mesa of Lost Women",
    "Messiah of Evil",
    "Cathy's Curse",
    "Devil Times Five",
    "Death Machines",
    "Monster from a Prehistoric Planet",
    "Curse of Demon Mountain",
    "Funeral Home",
    "Deep Red"
  ],
  adventure_frontier: [
    "Billy the Kid Returns",
    "Man of the Frontier",
    "Long John Silver",
    "Kid Vengeance",
    "Last of the Mohicans",
    "Hercules and the Masked Rider",
    "Lost Jungle"
  ],
  comedy_music_entertainment: [
    "Breakfast in Hollywood",
    "Hi-De-Ho",
    "Dixiana",
    "Fiesta",
    "Let's Go Collegiate",
    "Let's Get Tough",
    "Calendar Girl",
    "Broadway Limited",
    "Mr. Imperium",
    "Millions"
  ],
  martial_arts_action: ["Kung Fu Arts", "Killer of Snakes / Fox of Shaolin", "Death Machines", "Kid Vengeance"],
  family_animation: [
    "Mr. Piper: Ali Baba",
    "Mr. Piper: Brave Molly",
    "Mr. Piper: Hasty and the Princess",
    "Mr. Piper: The Kindhearted Girl",
    "Mr. Piper: The Magic Horn",
    "Mr. Piper: The Proud Princess",
    "Jack and the Beanstalk",
    "Little Lord Fauntleroy"
  ],
  forgotten_gems: [
    "Mesa of Lost Women",
    "Messiah of Evil",
    "Curse of Demon Mountain",
    "Deep Red",
    "Funeral Home",
    "Black Tights",
    "Millions",
    "Minstrel Man",
    "Black Americana 1",
    "Black Americana 2"
  ]
};

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getCategories(title: string): EditorialCategory[] {
  return Object.entries(categoryAssignments)
    .filter(([, titles]) => titles.includes(title))
    .map(([category]) => category as EditorialCategory);
}

function getDecade(year?: number) {
  return year ? `${Math.floor(year / 10) * 10}s` : "unknown";
}

export function buildSeedRows(): Array<Omit<FilmRow, "id" | "created_at" | "updated_at">> {
  return seedFilms.map((film) => {
    const slug = slugify(film.title);
    const sourceUrl = "https://archive.org/details/publicmovies212";
    const directFileUrl = `https://archive.org/download/publicmovies212/${film.fileName}`;

    return {
      slug,
      title: { en: film.title },
      original_title: film.title,
      year: film.year ?? null,
      decade: getDecade(film.year),
      release_date: null,
      duration_minutes: null,
      description: null,
      editorial_categories: getCategories(film.title),
      sound_type: "unknown",
      sound_label: "Sound status unknown",
      sound_needs_verification: true,
      wikidata_id: null,
      wikidata_url: null,
      wikidata_matched: false,
      wikipedia_title: null,
      wikipedia_urls: null,
      wikipedia_extracts: null,
      wikipedia_matched: false,
      commons_image_url: null,
      commons_poster_url: null,
      commons_file_page_url: null,
      commons_license_label: null,
      commons_attribution: null,
      commons_matched: false,
      ia_item_id: "publicmovies212",
      ia_file_name: film.fileName,
      ia_source_url: sourceUrl,
      ia_embed_url: "https://archive.org/embed/publicmovies212",
      ia_direct_file_url: directFileUrl,
      ia_thumbnail_url: "https://archive.org/services/img/publicmovies212",
      ia_format: "avi",
      metadata_genres: [],
      metadata_languages: [],
      metadata_countries: [],
      metadata_directors: [],
      metadata_cast: [],
      people_directors: [],
      people_cast: [],
      playable: true,
      playback_source: "internet_archive",
      rights_status: "claimed_public_domain",
      rights_label: "Public Domain Mark 1.0",
      rights_source: "internet_archive",
      rights_note: rightsNote,
      rights_needs_manual_review: true,
      has_video: true,
      has_wikidata: false,
      has_wikipedia_extract: false,
      has_image: false,
      has_rights_claim: true,
      completeness_score: film.year ? 25 : 13,
      quality_warnings: qualityWarnings,
      source_links: {
        internetArchive: sourceUrl
      }
    };
  });
}

export function buildDemoFilms(): FilmRecord[] {
  return buildSeedRows().map((row, index) => ({
    id: `demo-${index + 1}`,
    slug: row.slug,
    title: row.title,
    originalTitle: row.original_title,
    year: row.year,
    decade: row.decade,
    releaseDate: row.release_date,
    durationMinutes: row.duration_minutes,
    description: row.description,
    editorialCategories: row.editorial_categories,
    sound: {
      type: row.sound_type,
      label: row.sound_label,
      needsVerification: row.sound_needs_verification
    },
    wikidata: {
      id: localCoverOverrides[row.slug]?.wikidata_id ?? row.wikidata_id,
      url: localCoverOverrides[row.slug]?.wikidata_url ?? row.wikidata_url,
      matched: row.wikidata_matched || Boolean(localCoverOverrides[row.slug]?.wikidata_id)
    },
    wikipedia: {
      title: row.wikipedia_title,
      urls: row.wikipedia_urls,
      extracts: row.wikipedia_extracts,
      matched: row.wikipedia_matched
    },
    commons: {
      imageUrl: localCoverOverrides[row.slug]?.commons_image_url ?? row.commons_image_url,
      posterUrl: localCoverOverrides[row.slug]?.commons_poster_url ?? row.commons_poster_url,
      filePageUrl: localCoverOverrides[row.slug]?.commons_file_page_url ?? row.commons_file_page_url,
      licenseLabel: localCoverOverrides[row.slug]?.commons_license_label ?? row.commons_license_label,
      attribution: localCoverOverrides[row.slug]?.commons_attribution ?? row.commons_attribution,
      matched: row.commons_matched || Boolean(localCoverOverrides[row.slug]?.commons_poster_url || localCoverOverrides[row.slug]?.commons_image_url)
    },
    internetArchive: {
      itemId: row.ia_item_id,
      fileName: row.ia_file_name,
      sourceUrl: row.ia_source_url,
      embedUrl: row.ia_embed_url,
      directFileUrl: row.ia_direct_file_url,
      thumbnailUrl: row.ia_thumbnail_url,
      format: row.ia_format
    },
    metadata: {
      genres: row.metadata_genres,
      languages: row.metadata_languages,
      countries: row.metadata_countries,
      directors: row.metadata_directors,
      cast: row.metadata_cast
    },
    people: {
      directors: row.people_directors,
      cast: row.people_cast
    },
    playback: {
      playable: row.playable,
      source: row.playback_source
    },
    rights: {
      status: row.rights_status,
      label: row.rights_label,
      source: row.rights_source,
      note: row.rights_note,
      needsManualReview: row.rights_needs_manual_review
    },
    quality: {
      hasVideo: row.has_video,
      hasWikidata: row.has_wikidata || Boolean(localCoverOverrides[row.slug]?.wikidata_id),
      hasWikipediaExtract: row.has_wikipedia_extract,
      hasImage: row.has_image || Boolean(localCoverOverrides[row.slug]?.commons_poster_url || localCoverOverrides[row.slug]?.commons_image_url),
      hasRightsClaim: row.has_rights_claim,
      completenessScore: row.completeness_score,
      warnings: row.quality_warnings
    },
    sourceLinks: {
      ...row.source_links,
      wikidata: localCoverOverrides[row.slug]?.wikidata_url,
      commons: localCoverOverrides[row.slug]?.commons_file_page_url
    }
  }));
}
