import type { FilmRow } from "@/lib/types";

// Combined dataset generated from seed-data.enriched.ts, seed-data.priority-additions.ts and seed-data.additions.ts.
// Dedupe priority: enriched base rows > priority additions > generic additions.
// Dedupe keys: slug, wikidata_id, direct video URL. IA item alone is not used because a single Archive.org item can contain multiple films.

export const combinedSeedRows = [
  {
    "slug": "beat-the-devil",
    "title": {
      "en": "Beat the Devil"
    },
    "original_title": "Beat the Devil",
    "year": 1953,
    "decade": "1950s",
    "release_date": "1953-01-01",
    "duration_minutes": 1,
    "description": {
      "en": "Beat the Devil is a 1953 adventure comedy film directed by John Huston and starring Humphrey Bogart, Jennifer Jones and Gina Lollobrigida in her American debut. Huston and Truman Capote wrote the screenplay, loosely based upon the 1951 novel of the same name by British journalist Claud Cockburn writing under the pseudonym James Helvick. Huston intended the film as a sort of loose parody of his 1941 film The Maltese Falcon, which also starred Bogart. Capote said, \"John [Huston] and I decided to kid the story, to treat it as a parody. Instead of another Maltese Falcon, we turned it into a... [spoof] on this type of film.\""
    },
    "editorial_categories": [
      "must_watch_cinema"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q1470370",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1470370",
    "wikidata_matched": true,
    "wikipedia_title": "Beat the Devil (film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Beat_the_Devil_(film)"
    },
    "wikipedia_extracts": {
      "en": "Beat the Devil is a 1953 adventure comedy film directed by John Huston and starring Humphrey Bogart, Jennifer Jones and Gina Lollobrigida in her American debut. Huston and Truman Capote wrote the screenplay, loosely based upon the 1951 novel of the same name by British journalist Claud Cockburn writing under the pseudonym James Helvick. Huston intended the film as a sort of loose parody of his 1941 film The Maltese Falcon, which also starred Bogart. Capote said, \"John [Huston] and I decided to kid the story, to treat it as a parody. Instead of another Maltese Falcon, we turned it into a... [spoof] on this type of film.\""
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": "https://upload.wikimedia.org/wikipedia/commons/6/63/Beat-the-Devil-1953-poster.jpg",
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3ABeat-the-Devil-1953-poster.jpg",
    "commons_license_label": "Public domain",
    "commons_attribution": "https://www.openculture.com/2014/02/beat-the-devil.html",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Beat_the_Devil.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Beat_the_Devil.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "adventure film"
        },
        "wikidataId": "Q319221",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Adventure_film"
      },
      {
        "label": {
          "en": "parody film"
        },
        "wikidataId": "Q622548",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Parody_film"
      },
      {
        "label": {
          "en": "action film"
        },
        "wikidataId": "Q188473",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Action_film"
      },
      {
        "label": {
          "en": "crime film"
        },
        "wikidataId": "Q959790",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Crime_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      },
      {
        "label": {
          "en": "Italy"
        },
        "wikidataId": "Q38",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Italy"
      },
      {
        "label": {
          "en": "United Kingdom"
        },
        "wikidataId": "Q145",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_Kingdom"
      }
    ],
    "metadata_directors": [
      "John Huston"
    ],
    "metadata_cast": [
      "Humphrey Bogart",
      "Jennifer Jones",
      "Gina Lollobrigida",
      "Peter Lorre"
    ],
    "people_directors": [
      {
        "name": "John Huston",
        "role": "Director",
        "wikidataId": "Q51575",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/John_Huston",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bc/JohnHustoninPV.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bc/JohnHustoninPV.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AJohnHustoninPV.jpg",
        "imageLicenseLabel": "CC BY-SA 3.0",
        "imageLicenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
        "imageAttribution": "Carptrash"
      }
    ],
    "people_cast": [
      {
        "name": "Humphrey Bogart",
        "role": "Actor",
        "wikidataId": "Q16390",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Humphrey_Bogart",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/44/Humphrey_Bogart_1945.JPG",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/4/44/Humphrey_Bogart_1945.JPG",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AHumphrey%20Bogart%201945.JPG",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "WCCO (AM), a CBS affiliate--the network where the program originated. This local affiliate intended to use the photo in its local ads for the Minneapolis-St. Paul area it serves."
      },
      {
        "name": "Jennifer Jones",
        "role": "Actor",
        "wikidataId": "Q189895",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Jennifer_Jones",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/08/JENNIFERjonesz_%28cropped%29.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/08/JENNIFERjonesz_%28cropped%29.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AJENNIFERjonesz%20(cropped).jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Studio Publicity"
      },
      {
        "name": "Gina Lollobrigida",
        "role": "Actor",
        "wikidataId": "Q56009",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Gina_Lollobrigida",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Gina_Lollobrigida_-_Publicity_still_%281956%29.png",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Gina_Lollobrigida_-_Publicity_still_%281956%29.png/960px-Gina_Lollobrigida_-_Publicity_still_%281956%29.png",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AGina%20Lollobrigida%20-%20Publicity%20still%20(1956).png",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Evening star newspaper, August 12, 1956 Evening star"
      },
      {
        "name": "Peter Lorre",
        "role": "Actor",
        "wikidataId": "Q78505",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Peter_Lorre",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f0/PeterLorre.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f0/PeterLorre.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3APeterLorre.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Library and Archives Canada does not allow free use of its copyrighted works. See Category:Images from Library and Archives Canada."
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 88,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Beat_the_Devil.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q1470370",
      "wikipedia": "https://en.wikipedia.org/wiki/Beat_the_Devil_(film)",
      "commons": "https://commons.wikimedia.org/wiki/File%3ABeat-the-Devil-1953-poster.jpg",
      "imdb": "https://www.imdb.com/title/tt0046414/"
    },
    "color_type": "unknown",
    "wikidata_description": {
      "en": "1953 film by John Huston"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "John Huston"
          },
          "wikidataId": "Q51575",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/John_Huston",
          "role": "Screenwriter"
        },
        {
          "label": {
            "en": "Truman Capote"
          },
          "wikidataId": "Q134180",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Truman_Capote",
          "role": "Screenwriter"
        }
      ],
      "producers": [
        {
          "label": {
            "en": "John Huston"
          },
          "wikidataId": "Q51575",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/John_Huston",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Franco Mannino"
          },
          "wikidataId": "Q3082382",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Franco_Mannino",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Oswald Morris"
          },
          "wikidataId": "Q721174",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Oswald_Morris",
          "role": "Cinematographer"
        },
        {
          "label": {
            "en": "Robert Capa"
          },
          "wikidataId": "Q152524",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Robert_Capa",
          "role": "Cinematographer"
        }
      ],
      "editors": [
        {
          "label": {
            "en": "Ralph Kemplen"
          },
          "wikidataId": "Q1625282",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Ralph_Kemplen",
          "role": "Editor"
        }
      ]
    },
    "production_companies": [
      {
        "label": {
          "en": "John and James Woolf"
        },
        "wikidataId": "Q3791677",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/John_and_James_Woolf"
      }
    ],
    "distribution_companies": [
      {
        "label": {
          "en": "British Lion Films"
        },
        "wikidataId": "Q2925731",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/British_Lion_Films"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [
      {
        "label": {
          "en": "Italy"
        },
        "wikidataId": "Q38",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Italy"
      }
    ],
    "media_assets": {
      "poster": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/63/Beat-the-Devil-1953-poster.jpg",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Beat-the-Devil-1953-poster.jpg/960px-Beat-the-Devil-1953-poster.jpg",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ABeat-the-Devil-1953-poster.jpg",
        "title": "File:Beat-the-Devil-1953-poster.jpg",
        "source": "Beat-the-Devil-1953-poster",
        "licenseLabel": "Public domain",
        "author": "Romulus Films / Santana Pictures Corporation",
        "attribution": "https://www.openculture.com/2014/02/beat-the-devil.html",
        "attributionDisplay": "https://www.openculture.com/2014/02/beat-the-devil.html"
      },
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/b/bc/JohnHustoninPV.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bc/JohnHustoninPV.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AJohnHustoninPV.jpg",
          "licenseLabel": "CC BY-SA 3.0",
          "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
          "attribution": "Carptrash"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Humphrey_Bogart_1945.JPG",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/4/44/Humphrey_Bogart_1945.JPG",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AHumphrey%20Bogart%201945.JPG",
          "licenseLabel": "Public domain",
          "attribution": "WCCO (AM), a CBS affiliate--the network where the program originated. This local affiliate intended to use the photo in its local ads for the Minneapolis-St. Paul area it serves."
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/08/JENNIFERjonesz_%28cropped%29.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/08/JENNIFERjonesz_%28cropped%29.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AJENNIFERjonesz%20(cropped).jpg",
          "licenseLabel": "Public domain",
          "attribution": "Studio Publicity"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Gina_Lollobrigida_-_Publicity_still_%281956%29.png",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Gina_Lollobrigida_-_Publicity_still_%281956%29.png/960px-Gina_Lollobrigida_-_Publicity_still_%281956%29.png",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AGina%20Lollobrigida%20-%20Publicity%20still%20(1956).png",
          "licenseLabel": "Public domain",
          "attribution": "Evening star newspaper, August 12, 1956 Evening star"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/PeterLorre.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f0/PeterLorre.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3APeterLorre.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Library and Archives Canada does not allow free use of its copyrighted works. See Category:Images from Library and Archives Canada."
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0046414",
      "wikidataId": "Q1470370",
      "commonsCategory": "Beat the Devil (film)"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:10:49.470Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "billy-the-kid-returns",
    "title": {
      "en": "Billy the Kid Returns"
    },
    "original_title": "Billy the Kid Returns",
    "year": 1938,
    "decade": "unknown",
    "release_date": "1938-01-01",
    "duration_minutes": 1,
    "description": {
      "en": "Billy the Kid Returns  is a 1938 American Western film directed by Joseph Kane and starring Roy Rogers."
    },
    "editorial_categories": [
      "adventure_frontier"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q4913531",
    "wikidata_url": "https://www.wikidata.org/wiki/Q4913531",
    "wikidata_matched": true,
    "wikipedia_title": "Billy the Kid Returns",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Billy_the_Kid_Returns"
    },
    "wikipedia_extracts": {
      "en": "Billy the Kid Returns  is a 1938 American Western film directed by Joseph Kane and starring Roy Rogers."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Billy_the_Kid_Returns.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Billy_the_Kid_Returns.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "Western film"
        },
        "wikidataId": "Q172980",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Western_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Joseph Kane"
    ],
    "metadata_cast": [
      "Roy Rogers",
      "Lloyd Ingraham",
      "George Montgomery",
      "Frank O'Connor"
    ],
    "people_directors": [
      {
        "name": "Joseph Kane",
        "role": "Director",
        "wikidataId": "Q555092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Joseph_Kane",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Joseph_Kane%2C_Boxoffice_Barometer%2C_1939.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Joseph_Kane%2C_Boxoffice_Barometer%2C_1939.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AJoseph%20Kane%2C%20Boxoffice%20Barometer%2C%201939.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Boxoffice Barometer, 1939"
      }
    ],
    "people_cast": [
      {
        "name": "Roy Rogers",
        "role": "Actor",
        "wikidataId": "Q367129",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Roy_Rogers",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Roy_Rogers%2C_NPG_2000_21_%28cropped%29.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Roy_Rogers%2C_NPG_2000_21_%28cropped%29.jpg/960px-Roy_Rogers%2C_NPG_2000_21_%28cropped%29.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ARoy%20Rogers%2C%20NPG%202000%2021%20(cropped).jpg",
        "imageLicenseLabel": "CC0",
        "imageLicenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "imageAttribution": "National Portrait Gallery, Smithsonian Institution"
      },
      {
        "name": "Lloyd Ingraham",
        "role": "Actor",
        "wikidataId": "Q3257530",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Lloyd_Ingraham",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/86/Intolerance_%281916%29_-_Judge.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Intolerance_%281916%29_-_Judge.jpg/960px-Intolerance_%281916%29_-_Judge.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AIntolerance%20(1916)%20-%20Judge.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Intolerance (1916) at the Internet Archive"
      },
      {
        "name": "George Montgomery",
        "role": "Actor",
        "wikidataId": "Q953336",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/George_Montgomery_(actor)",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/George_Montgomery_-_still.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/George_Montgomery_-_still.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AGeorge%20Montgomery%20-%20still.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "J. Willis Sayre Collection of Theatrical Photographs"
      },
      {
        "name": "Frank O'Connor",
        "role": "Actor",
        "wikidataId": "Q3082744",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Frank_O'Connor_(director)",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Frank_O%27Connor_-_Oct_1921_EH.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Frank_O%27Connor_-_Oct_1921_EH.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AFrank%20O'Connor%20-%20Oct%201921%20EH.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Exhibitors Herald (Oct. - Dec. 1921) on the Internet Archive"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Billy_the_Kid_Returns.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q4913531",
      "wikipedia": "https://en.wikipedia.org/wiki/Billy_the_Kid_Returns",
      "imdb": "https://www.imdb.com/title/tt0029915/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1938 film by Joseph Kane"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Jack Natteford"
          },
          "wikidataId": "Q6114284",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Jack_Natteford",
          "role": "Screenwriter"
        }
      ],
      "producers": [
        {
          "label": {
            "en": "Charles E. Ford"
          },
          "wikidataId": "Q5077092",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Charles_E._Ford",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "William Lava"
          },
          "wikidataId": "Q2621011",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/William_Lava",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Ernest Miller"
          },
          "wikidataId": "Q1356454",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Ernest_Miller_(cinematographer)",
          "role": "Cinematographer"
        }
      ]
    },
    "production_companies": [
      {
        "label": {
          "en": "Republic Pictures"
        },
        "wikidataId": "Q774682",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Republic_Pictures"
      }
    ],
    "distribution_companies": [
      {
        "label": {
          "en": "Republic Pictures"
        },
        "wikidataId": "Q774682",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Republic_Pictures"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [
      {
        "label": {
          "en": "New Mexico"
        },
        "wikidataId": "Q1522",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/New_Mexico"
      }
    ],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Joseph_Kane%2C_Boxoffice_Barometer%2C_1939.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Joseph_Kane%2C_Boxoffice_Barometer%2C_1939.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AJoseph%20Kane%2C%20Boxoffice%20Barometer%2C%201939.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Boxoffice Barometer, 1939"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Roy_Rogers%2C_NPG_2000_21_%28cropped%29.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Roy_Rogers%2C_NPG_2000_21_%28cropped%29.jpg/960px-Roy_Rogers%2C_NPG_2000_21_%28cropped%29.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ARoy%20Rogers%2C%20NPG%202000%2021%20(cropped).jpg",
          "licenseLabel": "CC0",
          "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
          "attribution": "National Portrait Gallery, Smithsonian Institution"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/8/86/Intolerance_%281916%29_-_Judge.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Intolerance_%281916%29_-_Judge.jpg/960px-Intolerance_%281916%29_-_Judge.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AIntolerance%20(1916)%20-%20Judge.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Intolerance (1916) at the Internet Archive"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/8/80/George_Montgomery_-_still.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/George_Montgomery_-_still.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AGeorge%20Montgomery%20-%20still.jpg",
          "licenseLabel": "Public domain",
          "attribution": "J. Willis Sayre Collection of Theatrical Photographs"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Frank_O%27Connor_-_Oct_1921_EH.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Frank_O%27Connor_-_Oct_1921_EH.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AFrank%20O'Connor%20-%20Oct%201921%20EH.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Exhibitors Herald (Oct. - Dec. 1921) on the Internet Archive"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0029915",
      "wikidataId": "Q4913531",
      "commonsCategory": "Billy the Kid Returns"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:10:57.524Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "black-americana-1",
    "title": {
      "en": "Black Americana 1"
    },
    "original_title": "Black Americana 1",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Black_Americana1.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Black_Americana1.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "black-americana-2",
    "title": {
      "en": "Black Americana 2"
    },
    "original_title": "Black Americana 2",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Black_Americana2.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Black_Americana2.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "black-tights",
    "title": {
      "en": "Black Tights"
    },
    "original_title": "Black Tights",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Black_Tights.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Black_Tights.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "breakfast-in-hollywood",
    "title": {
      "en": "Breakfast in Hollywood"
    },
    "original_title": "Breakfast in Hollywood",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "must_watch_cinema",
      "comedy_music_entertainment"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Breakfast_in_Hollywood.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Breakfast_in_Hollywood.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "broadway-limited",
    "title": {
      "en": "Broadway Limited"
    },
    "original_title": "Broadway Limited",
    "year": 1941,
    "decade": "unknown",
    "release_date": "1941-01-01",
    "duration_minutes": 1,
    "description": {
      "en": "Broadway Limited is a 1941 American comedy film directed by Gordon Douglas and starring Victor McLaglen, Dennis O'Keefe and ZaSu Pitts. The film takes its name from the Broadway Limited train that the Pennsylvania Railroad used to run between New York and Chicago."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "comedy_music_entertainment"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q4972468",
    "wikidata_url": "https://www.wikidata.org/wiki/Q4972468",
    "wikidata_matched": true,
    "wikipedia_title": "Broadway Limited (film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Broadway_Limited_(film)"
    },
    "wikipedia_extracts": {
      "en": "Broadway Limited is a 1941 American comedy film directed by Gordon Douglas and starring Victor McLaglen, Dennis O'Keefe and ZaSu Pitts. The film takes its name from the Broadway Limited train that the Pennsylvania Railroad used to run between New York and Chicago."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Broadway_Limited.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Broadway_Limited.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "romantic comedy film"
        },
        "wikidataId": "Q118612349",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Romantic_comedy_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Gordon Douglas"
    ],
    "metadata_cast": [
      "Victor McLaglen"
    ],
    "people_directors": [
      {
        "name": "Gordon Douglas",
        "role": "Director",
        "wikidataId": "Q1479869",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Gordon_Douglas_(director)"
      }
    ],
    "people_cast": [
      {
        "name": "Victor McLaglen",
        "role": "Actor",
        "wikidataId": "Q329577",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Victor_McLaglen",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/be/Victor_McLaglen%2C_1935.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Victor_McLaglen%2C_1935.jpg/960px-Victor_McLaglen%2C_1935.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AVictor%20McLaglen%2C%201935.jpg",
        "imageLicenseLabel": "CC BY 4.0",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "imageAttribution": "https://digital.library.ucla.edu/catalog/ark:/21198/zz002dfrtx"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Broadway_Limited.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q4972468",
      "wikipedia": "https://en.wikipedia.org/wiki/Broadway_Limited_(film)",
      "imdb": "https://www.imdb.com/title/tt0033435/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1941 film by Gordon Douglas"
    },
    "credits": {
      "producers": [
        {
          "label": {
            "en": "Hal Roach"
          },
          "wikidataId": "Q72792",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Hal_Roach",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Charles Previn"
          },
          "wikidataId": "Q1065815",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Charles_Previn",
          "role": "Composer"
        }
      ]
    },
    "production_companies": [
      {
        "label": {
          "en": "Hal Roach Studios"
        },
        "wikidataId": "Q3125893",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Hal_Roach_Studios"
      }
    ],
    "distribution_companies": [
      {
        "label": {
          "en": "United Artists"
        },
        "wikidataId": "Q219400",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_Artists"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/b/be/Victor_McLaglen%2C_1935.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Victor_McLaglen%2C_1935.jpg/960px-Victor_McLaglen%2C_1935.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AVictor%20McLaglen%2C%201935.jpg",
          "licenseLabel": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
          "attribution": "https://digital.library.ucla.edu/catalog/ark:/21198/zz002dfrtx"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0033435",
      "wikidataId": "Q4972468",
      "commonsCategory": "Broadway Limited (film)"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:12:09.881Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "calendar-girl",
    "title": {
      "en": "Calendar Girl"
    },
    "original_title": "Calendar Girl",
    "year": 1947,
    "decade": "unknown",
    "release_date": "1947-01-01",
    "duration_minutes": null,
    "description": {
      "en": "Calendar Girl is a 1947 American historical romantic musical film directed by Allan Dwan and starring Jane Frazee, William Marshall and Gail Patrick. The movie was written by Lee Loeb, Mary Loos, and Richard Sale, The supporting cast featured Kenny Baker, Victor McLaglen and Irene Rich. This was Patrick's last film before retiring from acting in the wake of her marriage. It was produced and distributed by Republic Pictures. It was later reissued under the alternative title Star Dust and Sweet Music."
    },
    "editorial_categories": [
      "comedy_music_entertainment"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q5019485",
    "wikidata_url": "https://www.wikidata.org/wiki/Q5019485",
    "wikidata_matched": true,
    "wikipedia_title": "Calendar Girl (1947 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Calendar_Girl_(1947_film)"
    },
    "wikipedia_extracts": {
      "en": "Calendar Girl is a 1947 American historical romantic musical film directed by Allan Dwan and starring Jane Frazee, William Marshall and Gail Patrick. The movie was written by Lee Loeb, Mary Loos, and Richard Sale, The supporting cast featured Kenny Baker, Victor McLaglen and Irene Rich. This was Patrick's last film before retiring from acting in the wake of her marriage. It was produced and distributed by Republic Pictures. It was later reissued under the alternative title Star Dust and Sweet Music."
    },
    "wikipedia_matched": true,
    "commons_image_url": "https://upload.wikimedia.org/wikipedia/commons/2/23/Calendar_Girl_lobby_card.jpg",
    "commons_poster_url": null,
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3ACalendar%20Girl%20lobby%20card.jpg",
    "commons_license_label": "Public domain",
    "commons_attribution": "eBay card",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Calendar_Girl.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Calendar_Girl.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "musical film"
        },
        "wikidataId": "Q842256",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Musical_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Allan Dwan"
    ],
    "metadata_cast": [
      "Jane Frazee",
      "William Marshall",
      "Gail Patrick",
      "Kenny Baker"
    ],
    "people_directors": [
      {
        "name": "Allan Dwan",
        "role": "Director",
        "wikidataId": "Q959677",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Allan_Dwan",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Allan_Dwan_-_Sep_1920_EH.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Allan_Dwan_-_Sep_1920_EH.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AAllan%20Dwan%20-%20Sep%201920%20EH.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Exhibitors Herald (Sep. 1920) on the Internet Archive"
      }
    ],
    "people_cast": [
      {
        "name": "Jane Frazee",
        "role": "Actor",
        "wikidataId": "Q6152241",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Jane_Frazee",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Jane_Frazee_in_Under_California_Stars_1948.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Jane_Frazee_in_Under_California_Stars_1948.jpg/960px-Jane_Frazee_in_Under_California_Stars_1948.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AJane%20Frazee%20in%20Under%20California%20Stars%201948.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "archive"
      },
      {
        "name": "William Marshall",
        "role": "Actor",
        "wikidataId": "Q3568810",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/William_Marshall_(bandleader)",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/William_Marshall_in_Calendar_Girl_%281947%29.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/William_Marshall_in_Calendar_Girl_%281947%29.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AWilliam%20Marshall%20in%20Calendar%20Girl%20(1947).jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "https://archive.org/details/calendar_girl"
      },
      {
        "name": "Gail Patrick",
        "role": "Actor",
        "wikidataId": "Q289991",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Gail_Patrick",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Gail-Patrick-1942.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Gail-Patrick-1942.jpg/960px-Gail-Patrick-1942.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AGail-Patrick-1942.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Self scan from original black-and-white glossy"
      },
      {
        "name": "Kenny Baker",
        "role": "Actor",
        "wikidataId": "Q6390966",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Kenny_Baker_(American_performer)",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/KennyBakerStageDoorCanteen.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/KennyBakerStageDoorCanteen.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AKennyBakerStageDoorCanteen.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Stage Door Canteen film"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Calendar_Girl.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q5019485",
      "wikipedia": "https://en.wikipedia.org/wiki/Calendar_Girl_(1947_film)",
      "commons": "https://commons.wikimedia.org/wiki/File%3ACalendar%20Girl%20lobby%20card.jpg",
      "imdb": "https://www.imdb.com/title/tt0039236/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1947 film by Allan Dwan"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Mary Loos"
          },
          "wikidataId": "Q3850483",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Mary_Loos",
          "role": "Screenwriter"
        }
      ],
      "producers": [
        {
          "label": {
            "en": "Allan Dwan"
          },
          "wikidataId": "Q959677",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Allan_Dwan",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Nathan Scott"
          },
          "wikidataId": "Q6969334",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Nathan_Scott_(composer)",
          "role": "Composer"
        }
      ],
      "editors": [
        {
          "label": {
            "en": "Fred Allen"
          },
          "wikidataId": "Q5494433",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Fred_Allen_(film_editor)",
          "role": "Editor"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [
      {
        "label": {
          "en": "Republic Pictures"
        },
        "wikidataId": "Q774682",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Republic_Pictures"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "mainImage": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/23/Calendar_Girl_lobby_card.jpg",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Calendar_Girl_lobby_card.jpg/960px-Calendar_Girl_lobby_card.jpg",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ACalendar%20Girl%20lobby%20card.jpg",
        "title": "File:Calendar Girl lobby card.jpg",
        "source": "Calendar Girl lobby card",
        "licenseLabel": "Public domain",
        "author": "Republic",
        "attribution": "eBay card",
        "attributionDisplay": "eBay card"
      },
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Allan_Dwan_-_Sep_1920_EH.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Allan_Dwan_-_Sep_1920_EH.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AAllan%20Dwan%20-%20Sep%201920%20EH.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Exhibitors Herald (Sep. 1920) on the Internet Archive"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Jane_Frazee_in_Under_California_Stars_1948.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Jane_Frazee_in_Under_California_Stars_1948.jpg/960px-Jane_Frazee_in_Under_California_Stars_1948.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AJane%20Frazee%20in%20Under%20California%20Stars%201948.jpg",
          "licenseLabel": "Public domain",
          "attribution": "archive"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/William_Marshall_in_Calendar_Girl_%281947%29.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/William_Marshall_in_Calendar_Girl_%281947%29.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AWilliam%20Marshall%20in%20Calendar%20Girl%20(1947).jpg",
          "licenseLabel": "Public domain",
          "attribution": "https://archive.org/details/calendar_girl"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Gail-Patrick-1942.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Gail-Patrick-1942.jpg/960px-Gail-Patrick-1942.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AGail-Patrick-1942.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Self scan from original black-and-white glossy"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/03/KennyBakerStageDoorCanteen.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/KennyBakerStageDoorCanteen.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AKennyBakerStageDoorCanteen.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Stage Door Canteen film"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0039236",
      "wikidataId": "Q5019485",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:12:17.932Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "cathy-s-curse",
    "title": {
      "en": "Cathy's Curse"
    },
    "original_title": "Cathy's Curse",
    "year": 1977,
    "decade": "unknown",
    "release_date": "1977-00-00",
    "duration_minutes": 1,
    "description": {
      "en": "Cathy's Curse is a 1977 supernatural horror film co-written, produced and directed by Eddy Matalon and starring Alan Scarfe, Beverly Murray, and Randi Allen. The film follows a young girl who is possessed by the spirit of her deceased aunt. A co-production between Canada and France, it was shot on location in Westmount and Montreal, Quebec."
    },
    "editorial_categories": [
      "horror_cult"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q29836951",
    "wikidata_url": "https://www.wikidata.org/wiki/Q29836951",
    "wikidata_matched": true,
    "wikipedia_title": "Cathy's Curse",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Cathy's_Curse"
    },
    "wikipedia_extracts": {
      "en": "Cathy's Curse is a 1977 supernatural horror film co-written, produced and directed by Eddy Matalon and starring Alan Scarfe, Beverly Murray, and Randi Allen. The film follows a young girl who is possessed by the spirit of her deceased aunt. A co-production between Canada and France, it was shot on location in Westmount and Montreal, Quebec."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Cathys_Curse.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Cathys_Curse.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "horror film"
        },
        "wikidataId": "Q200092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horror_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "France"
        },
        "wikidataId": "Q142",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/France"
      },
      {
        "label": {
          "en": "Canada"
        },
        "wikidataId": "Q16",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Canada"
      }
    ],
    "metadata_directors": [
      "Eddy Matalon"
    ],
    "metadata_cast": [
      "Alan Scarfe",
      "Peter MacNeill"
    ],
    "people_directors": [
      {
        "name": "Eddy Matalon",
        "role": "Director",
        "wikidataId": "Q3047341"
      }
    ],
    "people_cast": [
      {
        "name": "Alan Scarfe",
        "role": "Actor",
        "wikidataId": "Q510654",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Alan_Scarfe",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/47/Alan_Scarfe.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Alan_Scarfe.jpg/960px-Alan_Scarfe.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AAlan%20Scarfe.jpg",
        "imageLicenseLabel": "CC BY 2.0",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "imageAttribution": "Random Speaker (001)"
      },
      {
        "name": "Peter MacNeill",
        "role": "Actor",
        "wikidataId": "Q516483",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Peter_MacNeill",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Peter_MacNeill_in_Toronto.png",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Peter_MacNeill_in_Toronto.png",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3APeter%20MacNeill%20in%20Toronto.png",
        "imageLicenseLabel": "CC BY 2.0",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "imageAttribution": "Flickr"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Cathys_Curse.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q29836951",
      "wikipedia": "https://en.wikipedia.org/wiki/Cathy's_Curse",
      "imdb": "https://www.imdb.com/title/tt0075820/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1977 film by Eddy Matalon"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Eddy Matalon"
          },
          "wikidataId": "Q3047341",
          "role": "Screenwriter"
        }
      ],
      "producers": [
        {
          "label": {
            "en": "Eddy Matalon"
          },
          "wikidataId": "Q3047341",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Didier Vasseur"
          },
          "wikidataId": "Q3027215",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Jean-Jacques Tarbès"
          },
          "wikidataId": "Q3166426",
          "role": "Cinematographer"
        }
      ],
      "editors": [
        {
          "label": {
            "en": "Laurent Quaglio"
          },
          "wikidataId": "Q3219467",
          "role": "Editor"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [
      {
        "label": {
          "en": "Lionsgate Home Entertainment"
        },
        "wikidataId": "Q6555926"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [
      {
        "label": {
          "en": "Montreal"
        },
        "wikidataId": "Q340",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Montreal"
      }
    ],
    "narrative_locations": [
      {
        "label": {
          "en": "Montreal"
        },
        "wikidataId": "Q340",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Montreal"
      }
    ],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/4/47/Alan_Scarfe.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Alan_Scarfe.jpg/960px-Alan_Scarfe.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AAlan%20Scarfe.jpg",
          "licenseLabel": "CC BY 2.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
          "attribution": "Random Speaker (001)"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Peter_MacNeill_in_Toronto.png",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Peter_MacNeill_in_Toronto.png",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3APeter%20MacNeill%20in%20Toronto.png",
          "licenseLabel": "CC BY 2.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
          "attribution": "Flickr"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0075820",
      "wikidataId": "Q29836951",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:12:26.008Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "cry-of-the-innocent",
    "title": {
      "en": "Cry of the Innocent"
    },
    "original_title": "Cry of the Innocent",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "noir_crime_mystery"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Cry_of_the_Innocent.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Cry_of_the_Innocent.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "curse-of-demon-mountain",
    "title": {
      "en": "Curse of Demon Mountain"
    },
    "original_title": "Curse of Demon Mountain",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "horror_cult",
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Curse_of_Demon_Mountain.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Curse_of_Demon_Mountain.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "d-o-a",
    "title": {
      "en": "D.O.A."
    },
    "original_title": "D.O.A.",
    "year": 1949,
    "decade": "1940s",
    "release_date": "1950-01-01",
    "duration_minutes": 1,
    "description": {
      "en": "D.O.A. is a 1950 American film noir directed by Rudolph Maté, starring Edmond O'Brien and Pamela Britton. It is considered a classic of the genre. A fatally poisoned man tries to find out who has poisoned him and why. It was the film debuts of Beverly Garland and Laurette Luez. In 2004, D.O.A. was selected for preservation in the United States National Film Registry by the Library of Congress as being \"culturally, historically, or aesthetically significant\"."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "noir_crime_mystery"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q585983",
    "wikidata_url": "https://www.wikidata.org/wiki/Q585983",
    "wikidata_matched": true,
    "wikipedia_title": "D.O.A. (1950 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/D.O.A._(1950_film)"
    },
    "wikipedia_extracts": {
      "en": "D.O.A. is a 1950 American film noir directed by Rudolph Maté, starring Edmond O'Brien and Pamela Britton. It is considered a classic of the genre. A fatally poisoned man tries to find out who has poisoned him and why. It was the film debuts of Beverly Garland and Laurette Luez. In 2004, D.O.A. was selected for preservation in the United States National Film Registry by the Library of Congress as being \"culturally, historically, or aesthetically significant\"."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": "https://upload.wikimedia.org/wikipedia/commons/9/9e/D.O.A._%281950_poster%29.jpg",
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3AD.O.A.%20(1950%20poster).jpg",
    "commons_license_label": "Public domain",
    "commons_attribution": "Scan via Heritage Auctions. Cropped from original image, retouched by uploader; see unretouched original in upload history.",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "D.O.A._1949.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/D.O.A._1949.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "film noir"
        },
        "wikidataId": "Q185867",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Film_noir"
      },
      {
        "label": {
          "en": "crime thriller film"
        },
        "wikidataId": "Q19367312"
      },
      {
        "label": {
          "en": "drama film"
        },
        "wikidataId": "Q130232",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Drama_(film_and_television)"
      },
      {
        "label": {
          "en": "mystery film"
        },
        "wikidataId": "Q1200678",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Mystery_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Rudolph Maté"
    ],
    "metadata_cast": [
      "Edmond O'Brien",
      "Pamela Britton",
      "Luther Adler",
      "Neville Brand"
    ],
    "people_directors": [
      {
        "name": "Rudolph Maté",
        "role": "Director",
        "wikidataId": "Q1668173",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Rudolph_Mat%C3%A9"
      }
    ],
    "people_cast": [
      {
        "name": "Edmond O'Brien",
        "role": "Actor",
        "wikidataId": "Q119935",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Edmond_O'Brien",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/EdmondOBrien.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/EdmondOBrien.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AEdmondOBrien.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Transferred from en.wikipedia to Commons."
      },
      {
        "name": "Pamela Britton",
        "role": "Actor",
        "wikidataId": "Q3361772",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Pamela_Britton",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Pamela_Britton_in_DOA_1.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Pamela_Britton_in_DOA_1.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3APamela%20Britton%20in%20DOA%201.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "D.O.A. film"
      },
      {
        "name": "Luther Adler",
        "role": "Actor",
        "wikidataId": "Q1425739",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Luther_Adler",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Luther_Adler_in_DOA.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Luther_Adler_in_DOA.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ALuther%20Adler%20in%20DOA.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "D.O.A. film"
      },
      {
        "name": "Neville Brand",
        "role": "Actor",
        "wikidataId": "Q1982288",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Neville_Brand",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/31/Neville_Brand_1966.JPG",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/31/Neville_Brand_1966.JPG",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ANeville%20Brand%201966.JPG",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "eBay item photo front photo back"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/D.O.A._1949.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q585983",
      "wikipedia": "https://en.wikipedia.org/wiki/D.O.A._(1950_film)",
      "commons": "https://commons.wikimedia.org/wiki/File%3AD.O.A.%20(1950%20poster).jpg",
      "imdb": "https://www.imdb.com/title/tt0042369/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1950 film by Rudolph Maté"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Russell Rouse"
          },
          "wikidataId": "Q2176956",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Russell_Rouse",
          "role": "Screenwriter"
        },
        {
          "label": {
            "en": "Clarence Horton Greene"
          },
          "wikidataId": "Q1095428",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Clarence_Horton_Greene",
          "role": "Screenwriter"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Dimitri Tiomkin"
          },
          "wikidataId": "Q317033",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Dimitri_Tiomkin",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Ernest Laszlo"
          },
          "wikidataId": "Q1356226",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Ernest_Laszlo",
          "role": "Cinematographer"
        }
      ],
      "editors": [
        {
          "label": {
            "en": "Arthur H. Nadel"
          },
          "wikidataId": "Q709633",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Arthur_H._Nadel",
          "role": "Editor"
        }
      ]
    },
    "production_companies": [
      {
        "label": {
          "en": "United Artists"
        },
        "wikidataId": "Q219400",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_Artists"
      }
    ],
    "distribution_companies": [
      {
        "label": {
          "en": "United Artists"
        },
        "wikidataId": "Q219400",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_Artists"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [
      {
        "label": {
          "en": "San Francisco"
        },
        "wikidataId": "Q62",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/San_Francisco"
      }
    ],
    "narrative_locations": [
      {
        "label": {
          "en": "Los Angeles"
        },
        "wikidataId": "Q65",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Los_Angeles"
      },
      {
        "label": {
          "en": "San Francisco"
        },
        "wikidataId": "Q62",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/San_Francisco"
      },
      {
        "label": {
          "en": "Palm Springs"
        },
        "wikidataId": "Q488004",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Palm_Springs%2C_California"
      }
    ],
    "media_assets": {
      "poster": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/9e/D.O.A._%281950_poster%29.jpg",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/D.O.A._%281950_poster%29.jpg/960px-D.O.A._%281950_poster%29.jpg",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AD.O.A.%20(1950%20poster).jpg",
        "title": "File:D.O.A. (1950 poster).jpg",
        "source": "D.O.A. (1950 poster)",
        "licenseLabel": "Public domain",
        "author": "\"Copyright 1950 – United Artists Corporation.\"",
        "attribution": "Scan via Heritage Auctions. Cropped from original image, retouched by uploader; see unretouched original in upload history.",
        "attributionDisplay": "Scan via Heritage Auctions. Cropped from original image, retouched by uploader; see unretouched original in upload history."
      },
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/3/3f/EdmondOBrien.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/EdmondOBrien.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AEdmondOBrien.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Transferred from en.wikipedia to Commons."
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Pamela_Britton_in_DOA_1.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Pamela_Britton_in_DOA_1.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3APamela%20Britton%20in%20DOA%201.jpg",
          "licenseLabel": "Public domain",
          "attribution": "D.O.A. film"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/Luther_Adler_in_DOA.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Luther_Adler_in_DOA.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ALuther%20Adler%20in%20DOA.jpg",
          "licenseLabel": "Public domain",
          "attribution": "D.O.A. film"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/3/31/Neville_Brand_1966.JPG",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/31/Neville_Brand_1966.JPG",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ANeville%20Brand%201966.JPG",
          "licenseLabel": "Public domain",
          "attribution": "eBay item photo front photo back"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0042369",
      "wikidataId": "Q585983",
      "commonsCategory": "D.O.A. (film)"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:12:34.088Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "day-of-the-wolves",
    "title": {
      "en": "Day of the Wolves"
    },
    "original_title": "Day of the Wolves",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "noir_crime_mystery"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Day_of_the_Wolves.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Day_of_the_Wolves.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "death-machines",
    "title": {
      "en": "Death Machines"
    },
    "original_title": "Death Machines",
    "year": 1976,
    "decade": "unknown",
    "release_date": "1976-06-00",
    "duration_minutes": null,
    "description": {
      "en": "Crown International Pictures (CIP) was an independent film studio and distribution company formed in 1959 by Newton P. Jacobs."
    },
    "editorial_categories": [
      "horror_cult",
      "martial_arts_action"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q134577700",
    "wikidata_url": "https://www.wikidata.org/wiki/Q134577700",
    "wikidata_matched": true,
    "wikipedia_title": "Crown International Pictures",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Crown_International_Pictures"
    },
    "wikipedia_extracts": {
      "en": "Crown International Pictures (CIP) was an independent film studio and distribution company formed in 1959 by Newton P. Jacobs."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Death_Machines.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Death_Machines.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "action film"
        },
        "wikidataId": "Q188473",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Action_film"
      },
      {
        "label": {
          "en": "thriller film"
        },
        "wikidataId": "Q2484376",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Thriller_film"
      },
      {
        "label": {
          "en": "gangster film"
        },
        "wikidataId": "Q7444356",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Gangster_film"
      },
      {
        "label": {
          "en": "martial arts film"
        },
        "wikidataId": "Q1033891",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Martial_arts_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Paul Kyriazi"
    ],
    "metadata_cast": [
      "Ron Marchini",
      "Michael Chong",
      "Joshua Johnson",
      "Mari Honjo"
    ],
    "people_directors": [
      {
        "name": "Paul Kyriazi",
        "role": "Director",
        "wikidataId": "Q114239686"
      }
    ],
    "people_cast": [
      {
        "name": "Ron Marchini",
        "role": "Actor",
        "wikidataId": "Q19649876",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Ron_Marchini"
      },
      {
        "name": "Michael Chong",
        "role": "Actor",
        "wikidataId": "Q134577747"
      },
      {
        "name": "Joshua Johnson",
        "role": "Actor",
        "wikidataId": "Q134577766"
      },
      {
        "name": "Mari Honjo",
        "role": "Actor",
        "wikidataId": "Q134577779"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 88,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Death_Machines.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q134577700",
      "wikipedia": "https://en.wikipedia.org/wiki/Crown_International_Pictures",
      "imdb": "https://www.imdb.com/title/tt0074383/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1976 film by Paul Kyriazi"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Paul Kyriazi"
          },
          "wikidataId": "Q114239686",
          "role": "Screenwriter"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "peopleImages": []
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0074383",
      "wikidataId": "Q134577700",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:13:14.550Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "deep-red",
    "title": {
      "en": "Deep Red"
    },
    "original_title": "Deep Red",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "horror_cult",
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Deep_Red.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Deep_Red.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "devil-times-five",
    "title": {
      "en": "Devil Times Five"
    },
    "original_title": "Devil Times Five",
    "year": 1974,
    "decade": "unknown",
    "release_date": "1974-01-01",
    "duration_minutes": null,
    "description": {
      "en": "Peopletoys is a 1974 American slasher film directed by Sean MacGregor and an uncredited David Sheldon and starring Sorrell Booke, Gene Evans, Shelley Morrison, and Leif Garrett, along with Garrett's real-life sister, Dawn Lyn and their mother, Carolyn Stellar. The film follows a group of four sociopathic, homicidal children who, accompanied by a mysterious nun, seek refuge with a number of snobbish vacationers at a lakeside chalet, only to systematically murder them one by one."
    },
    "editorial_categories": [
      "horror_cult"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q7166091",
    "wikidata_url": "https://www.wikidata.org/wiki/Q7166091",
    "wikidata_matched": true,
    "wikipedia_title": "People Toys",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/People_Toys"
    },
    "wikipedia_extracts": {
      "en": "Peopletoys is a 1974 American slasher film directed by Sean MacGregor and an uncredited David Sheldon and starring Sorrell Booke, Gene Evans, Shelley Morrison, and Leif Garrett, along with Garrett's real-life sister, Dawn Lyn and their mother, Carolyn Stellar. The film follows a group of four sociopathic, homicidal children who, accompanied by a mysterious nun, seek refuge with a number of snobbish vacationers at a lakeside chalet, only to systematically murder them one by one."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Devil_Times_Five.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Devil_Times_Five.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "horror film"
        },
        "wikidataId": "Q200092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horror_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "David Sheldon",
      "Sean MacGregor"
    ],
    "metadata_cast": [
      "Sorrell Booke",
      "Gene Evans",
      "Shelley Morrison",
      "Leif Garrett"
    ],
    "people_directors": [
      {
        "name": "David Sheldon",
        "role": "Director",
        "wikidataId": "Q113654376"
      },
      {
        "name": "Sean MacGregor",
        "role": "Director",
        "wikidataId": "Q114729385"
      }
    ],
    "people_cast": [
      {
        "name": "Sorrell Booke",
        "role": "Actor",
        "wikidataId": "Q1368537",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Sorrell_Booke",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Sorrell-booke-trailer.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Sorrell-booke-trailer.jpg/960px-Sorrell-booke-trailer.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ASorrell-booke-trailer.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Trailer for \"Devil Times Five\" (1974) https://www.youtube.com/watch?v=MSov_1URxH0"
      },
      {
        "name": "Gene Evans",
        "role": "Actor",
        "wikidataId": "Q966420",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Gene_Evans",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gene_Evans_in_Bonanza_%28The_Fear_Merchants%29.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gene_Evans_in_Bonanza_%28The_Fear_Merchants%29.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AGene%20Evans%20in%20Bonanza%20(The%20Fear%20Merchants).jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "YouTube"
      },
      {
        "name": "Shelley Morrison",
        "role": "Actor",
        "wikidataId": "Q272594",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Shelley_Morrison",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Shelley_Morrison.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Shelley_Morrison.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AShelley%20Morrison.jpg",
        "imageLicenseLabel": "CC BY-SA 3.0",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "imageAttribution": "Wikipedia:Contact us/Photo submission"
      },
      {
        "name": "Leif Garrett",
        "role": "Actor",
        "wikidataId": "Q708123",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Leif_Garrett",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Leif_Garrett_2017.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Leif_Garrett_2017.jpg/960px-Leif_Garrett_2017.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ALeif%20Garrett%202017.jpg",
        "imageLicenseLabel": "CC BY-SA 4.0",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "imageAttribution": "Toglenn"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 88,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Devil_Times_Five.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q7166091",
      "wikipedia": "https://en.wikipedia.org/wiki/People_Toys",
      "imdb": "https://www.imdb.com/title/tt0071413/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1974 film by Sean MacGregor"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Dylan Jones"
          },
          "wikidataId": "Q5318731",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Dylan_Jones",
          "role": "Screenwriter"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "William Loose"
          },
          "wikidataId": "Q3568798",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/William_Loose",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Paul Hipp"
          },
          "wikidataId": "Q34585979",
          "role": "Cinematographer"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Sorrell-booke-trailer.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Sorrell-booke-trailer.jpg/960px-Sorrell-booke-trailer.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ASorrell-booke-trailer.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Trailer for \"Devil Times Five\" (1974) https://www.youtube.com/watch?v=MSov_1URxH0"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gene_Evans_in_Bonanza_%28The_Fear_Merchants%29.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gene_Evans_in_Bonanza_%28The_Fear_Merchants%29.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AGene%20Evans%20in%20Bonanza%20(The%20Fear%20Merchants).jpg",
          "licenseLabel": "Public domain",
          "attribution": "YouTube"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Shelley_Morrison.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Shelley_Morrison.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AShelley%20Morrison.jpg",
          "licenseLabel": "CC BY-SA 3.0",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
          "attribution": "Wikipedia:Contact us/Photo submission"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Leif_Garrett_2017.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Leif_Garrett_2017.jpg/960px-Leif_Garrett_2017.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ALeif%20Garrett%202017.jpg",
          "licenseLabel": "CC BY-SA 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
          "attribution": "Toglenn"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0071413",
      "wikidataId": "Q7166091",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:13:22.604Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "dixiana",
    "title": {
      "en": "Dixiana"
    },
    "original_title": "Dixiana",
    "year": 1930,
    "decade": "unknown",
    "release_date": "1930-01-01",
    "duration_minutes": null,
    "description": {
      "en": "Dixiana may refer to:Dixiana (band), an American country music band, or their self-titled debut album\nDixiana (film), a 1930 American film\nDixiana, Alabama, an unincorporated community in Jefferson County, Alabama, United States\nDixiana, South Carolina, a small rural community located southwest of Columbia, South Carolina, in Lexington County\nDixiana Farm, historic horse breeding farm, Lexington, Kentucky.\nDixiana, a steam locomotive operated by Roaring Camp"
    },
    "editorial_categories": [
      "comedy_music_entertainment"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q5284777",
    "wikidata_url": "https://www.wikidata.org/wiki/Q5284777",
    "wikidata_matched": true,
    "wikipedia_title": "Dixiana",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Dixiana"
    },
    "wikipedia_extracts": {
      "en": "Dixiana may refer to:Dixiana (band), an American country music band, or their self-titled debut album\nDixiana (film), a 1930 American film\nDixiana, Alabama, an unincorporated community in Jefferson County, Alabama, United States\nDixiana, South Carolina, a small rural community located southwest of Columbia, South Carolina, in Lexington County\nDixiana Farm, historic horse breeding farm, Lexington, Kentucky.\nDixiana, a steam locomotive operated by Roaring Camp"
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Dixiana_poster.jpg",
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3ADixiana%20poster.jpg",
    "commons_license_label": "Public domain",
    "commons_attribution": "Derived from a digital capture (photo/scan) of the Film Poster / VHS or DVD Cover.",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Dixiana.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Dixiana.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "musical film"
        },
        "wikidataId": "Q842256",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Musical_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Luther Reed"
    ],
    "metadata_cast": [
      "Bebe Daniels",
      "Everett Marshall",
      "Wheeler & Woolsey",
      "Joseph Cawthorn"
    ],
    "people_directors": [
      {
        "name": "Luther Reed",
        "role": "Director",
        "wikidataId": "Q3840917",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Luther_Reed",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/Luther_A_Reed.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/Luther_A_Reed.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ALuther%20A%20Reed.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Photoplay (Jul - Dec 1921) (1921) at the Internet Archive"
      }
    ],
    "people_cast": [
      {
        "name": "Bebe Daniels",
        "role": "Actor",
        "wikidataId": "Q255577",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Bebe_Daniels",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Film_actress_Bebe_Daniels_%28SAYRE_22767%29.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Film_actress_Bebe_Daniels_%28SAYRE_22767%29.jpg/960px-Film_actress_Bebe_Daniels_%28SAYRE_22767%29.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AFilm%20actress%20Bebe%20Daniels%20(SAYRE%2022767).jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "J. Willis Sayre Collection of Theatrical Photographs"
      },
      {
        "name": "Everett Marshall",
        "role": "Actor",
        "wikidataId": "Q5417032",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Everett_Marshall"
      },
      {
        "name": "Wheeler & Woolsey",
        "role": "Actor",
        "wikidataId": "Q2899217",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Wheeler_%26_Woolsey",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bert_Wheeler_Robert_Woolsey_Peach_O_Reno_1931.JPG",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bert_Wheeler_Robert_Woolsey_Peach_O_Reno_1931.JPG",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ABert%20Wheeler%20Robert%20Woolsey%20Peach%20O%20Reno%201931.JPG",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Photo from eBay, front, back"
      },
      {
        "name": "Joseph Cawthorn",
        "role": "Actor",
        "wikidataId": "Q3184724",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Joseph_Cawthorn",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Joseph_Cawthorn01.JPG",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Joseph_Cawthorn01.JPG",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AJoseph%20Cawthorn01.JPG",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Image ID: g99c148_001 NYPL Digital Gallery Sheet music, 1914. Dates / Origin c. 1914 Library locations Music Division Shelf locator: M.C. (Girl from Utah, 1914)"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Dixiana.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q5284777",
      "wikipedia": "https://en.wikipedia.org/wiki/Dixiana",
      "commons": "https://commons.wikimedia.org/wiki/File%3ADixiana%20poster.jpg",
      "imdb": "https://www.imdb.com/title/tt0020828/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1930 American musical film directed by Luther Reed"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Anne Caldwell"
          },
          "wikidataId": "Q4768205",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Anne_Caldwell",
          "role": "Screenwriter"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Harry Tierney"
          },
          "wikidataId": "Q2756975",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Harry_Tierney",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "J. Roy Hunt"
          },
          "wikidataId": "Q3156832",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/J._Roy_Hunt",
          "role": "Cinematographer"
        }
      ]
    },
    "production_companies": [
      {
        "label": {
          "en": "RKO Pictures"
        },
        "wikidataId": "Q267282",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/RKO_Pictures"
      }
    ],
    "distribution_companies": [
      {
        "label": {
          "en": "RKO Pictures"
        },
        "wikidataId": "Q267282",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/RKO_Pictures"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [
      {
        "label": {
          "en": "New Orleans"
        },
        "wikidataId": "Q34404",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/New_Orleans"
      }
    ],
    "media_assets": {
      "poster": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Dixiana_poster.jpg",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Dixiana_poster.jpg",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ADixiana%20poster.jpg",
        "title": "File:Dixiana poster.jpg",
        "source": "Dixiana poster",
        "licenseLabel": "Public domain",
        "author": "RKO Radio Pictures",
        "attribution": "Derived from a digital capture (photo/scan) of the Film Poster / VHS or DVD Cover.",
        "attributionDisplay": "Derived from a digital capture (photo/scan) of the Film Poster / VHS or DVD Cover."
      },
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/01/Luther_A_Reed.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/Luther_A_Reed.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ALuther%20A%20Reed.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Photoplay (Jul - Dec 1921) (1921) at the Internet Archive"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Film_actress_Bebe_Daniels_%28SAYRE_22767%29.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Film_actress_Bebe_Daniels_%28SAYRE_22767%29.jpg/960px-Film_actress_Bebe_Daniels_%28SAYRE_22767%29.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AFilm%20actress%20Bebe%20Daniels%20(SAYRE%2022767).jpg",
          "licenseLabel": "Public domain",
          "attribution": "J. Willis Sayre Collection of Theatrical Photographs"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bert_Wheeler_Robert_Woolsey_Peach_O_Reno_1931.JPG",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bert_Wheeler_Robert_Woolsey_Peach_O_Reno_1931.JPG",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ABert%20Wheeler%20Robert%20Woolsey%20Peach%20O%20Reno%201931.JPG",
          "licenseLabel": "Public domain",
          "attribution": "Photo from eBay, front, back"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Joseph_Cawthorn01.JPG",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Joseph_Cawthorn01.JPG",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AJoseph%20Cawthorn01.JPG",
          "licenseLabel": "Public domain",
          "attribution": "Image ID: g99c148_001 NYPL Digital Gallery Sheet music, 1914. Dates / Origin c. 1914 Library locations Music Division Shelf locator: M.C. (Girl from Utah, 1914)"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0020828",
      "wikidataId": "Q5284777",
      "commonsCategory": "Dixiana"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:13:30.661Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "fiesta",
    "title": {
      "en": "Fiesta"
    },
    "original_title": "Fiesta",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "comedy_music_entertainment"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Fiesta.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Fiesta.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "funeral-home",
    "title": {
      "en": "Funeral Home"
    },
    "original_title": "Funeral Home",
    "year": 1980,
    "decade": "unknown",
    "release_date": "1980-00-00",
    "duration_minutes": 2,
    "description": {
      "en": "Cries in the Night, more popularly released as Funeral Home, is a 1980 Canadian slasher film directed by William Fruet and starring Lesleh Donaldson, Kay Hawtrey, Jack Van Evera, Alf Humphreys, and Harvey Atkin. The plot follows a teenager spending the summer at her grandmother's inn—formerly a funeral home—where guests begin to disappear."
    },
    "editorial_categories": [
      "horror_cult",
      "forgotten_gems"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q5509103",
    "wikidata_url": "https://www.wikidata.org/wiki/Q5509103",
    "wikidata_matched": true,
    "wikipedia_title": "Cries in the Night",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Cries_in_the_Night"
    },
    "wikipedia_extracts": {
      "en": "Cries in the Night, more popularly released as Funeral Home, is a 1980 Canadian slasher film directed by William Fruet and starring Lesleh Donaldson, Kay Hawtrey, Jack Van Evera, Alf Humphreys, and Harvey Atkin. The plot follows a teenager spending the summer at her grandmother's inn—formerly a funeral home—where guests begin to disappear."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Funeral_Home.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Funeral_Home.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "horror film"
        },
        "wikidataId": "Q200092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horror_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "Canada"
        },
        "wikidataId": "Q16",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Canada"
      }
    ],
    "metadata_directors": [
      "William Fruet"
    ],
    "metadata_cast": [
      "Kay Hawtrey",
      "Lesleh Donaldson",
      "Barry Morse"
    ],
    "people_directors": [
      {
        "name": "William Fruet",
        "role": "Director",
        "wikidataId": "Q3568635",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/William_Fruet"
      }
    ],
    "people_cast": [
      {
        "name": "Kay Hawtrey",
        "role": "Actor",
        "wikidataId": "Q1737389",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Kay_Hawtrey"
      },
      {
        "name": "Lesleh Donaldson",
        "role": "Actor",
        "wikidataId": "Q1820729",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Lesleh_Donaldson"
      },
      {
        "name": "Barry Morse",
        "role": "Actor",
        "wikidataId": "Q809082",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Barry_Morse",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Barry-Morse.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Barry-Morse.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ABarry-Morse.jpg",
        "imageLicenseLabel": "CC BY 2.5",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "imageAttribution": "Starparty at English Wikipedia"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Funeral_Home.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q5509103",
      "wikipedia": "https://en.wikipedia.org/wiki/Cries_in_the_Night",
      "imdb": "https://www.imdb.com/title/tt0083976/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1980 film by William Fruet"
    },
    "credits": {
      "producers": [
        {
          "label": {
            "en": "William Fruet"
          },
          "wikidataId": "Q3568635",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/William_Fruet",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Jerry Fielding"
          },
          "wikidataId": "Q928666",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Jerry_Fielding",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Mark Irwin"
          },
          "wikidataId": "Q1551917",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Mark_Irwin",
          "role": "Cinematographer"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/6/63/Barry-Morse.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Barry-Morse.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ABarry-Morse.jpg",
          "licenseLabel": "CC BY 2.5",
          "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
          "attribution": "Starparty at English Wikipedia"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0083976",
      "wikidataId": "Q5509103",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:14:34.998Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "hercules-and-the-masked-rider",
    "title": {
      "en": "Hercules and the Masked Rider"
    },
    "original_title": "Hercules and the Masked Rider",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "adventure_frontier"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Hercules_and_the_Masked_Rider.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Hercules_and_the_Masked_Rider.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "hi-de-ho",
    "title": {
      "en": "Hi-De-Ho"
    },
    "original_title": "Hi-De-Ho",
    "year": 1947,
    "decade": "unknown",
    "release_date": "1947-01-01",
    "duration_minutes": null,
    "description": {
      "en": "Hi-De-Ho may refer to:Cab Calloway's Hi-De-Ho, a 1934 short film featuring Cab Calloway\nHi-De-Ho , a 1947 film starring Cab Calloway\n\"The Hi De Ho Man\", a song by Cab Calloway\n\"Hi-De-Ho \", a song by Jack White on the 2022 album Fear of the Dawn\nA scat phrase in the 1931 song \"Minnie the Moocher\" by Cab Calloway\n\"Hi-De-Ho\", a 1968 song by Carole King & Gerry Goffin, on the 1980 album Pearls: Songs of Goffin and King; also recorded by:\nDusty Springfield, as a 1969 b-side to \"Willie & Laura Mae Jones\"\nBlood, Sweat & Tears, on the 1970 album Blood, Sweat & Tears 3\nBobby Darin, on the 1987 album Live at the Desert Inn\n\"Hi-De-Ho\", a song by K7 on the 1993 album Swing Batta Swing\nHi-De-Ho: The Life of Cab Calloway, a 2010 book by Alyn Shipton"
    },
    "editorial_categories": [
      "must_watch_cinema",
      "comedy_music_entertainment"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q5750157",
    "wikidata_url": "https://www.wikidata.org/wiki/Q5750157",
    "wikidata_matched": true,
    "wikipedia_title": "Hi-De-Ho",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Hi-De-Ho"
    },
    "wikipedia_extracts": {
      "en": "Hi-De-Ho may refer to:Cab Calloway's Hi-De-Ho, a 1934 short film featuring Cab Calloway\nHi-De-Ho , a 1947 film starring Cab Calloway\n\"The Hi De Ho Man\", a song by Cab Calloway\n\"Hi-De-Ho \", a song by Jack White on the 2022 album Fear of the Dawn\nA scat phrase in the 1931 song \"Minnie the Moocher\" by Cab Calloway\n\"Hi-De-Ho\", a 1968 song by Carole King & Gerry Goffin, on the 1980 album Pearls: Songs of Goffin and King; also recorded by:\nDusty Springfield, as a 1969 b-side to \"Willie & Laura Mae Jones\"\nBlood, Sweat & Tears, on the 1970 album Blood, Sweat & Tears 3\nBobby Darin, on the 1987 album Live at the Desert Inn\n\"Hi-De-Ho\", a song by K7 on the 1993 album Swing Batta Swing\nHi-De-Ho: The Life of Cab Calloway, a 2010 book by Alyn Shipton"
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Hi-De-Ho.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Hi-De-Ho.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "musical film"
        },
        "wikidataId": "Q842256",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Musical_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Josh Binney"
    ],
    "metadata_cast": [
      "Cab Calloway"
    ],
    "people_directors": [
      {
        "name": "Josh Binney",
        "role": "Director",
        "wikidataId": "Q96217303",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Josh_Binney"
      }
    ],
    "people_cast": [
      {
        "name": "Cab Calloway",
        "role": "Actor",
        "wikidataId": "Q273079",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Cab_Calloway",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Cab_Calloway_Gottlieb.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Cab_Calloway_Gottlieb.jpg/960px-Cab_Calloway_Gottlieb.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ACab%20Calloway%20Gottlieb.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "This image is available from the United States Library of Congress's Music Division under the digital ID gottlieb.00961.This tag does not indicate the copyright status of the attached work. A normal copyright tag is still required. See Commons:Licensing."
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 88,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Hi-De-Ho.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q5750157",
      "wikipedia": "https://en.wikipedia.org/wiki/Hi-De-Ho",
      "imdb": "https://www.imdb.com/title/tt0039460/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1947 film"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Hal Seeger"
          },
          "wikidataId": "Q3125897",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Hal_Seeger",
          "role": "Screenwriter"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Cab Calloway"
          },
          "wikidataId": "Q273079",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Cab_Calloway",
          "role": "Composer"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Cab_Calloway_Gottlieb.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Cab_Calloway_Gottlieb.jpg/960px-Cab_Calloway_Gottlieb.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ACab%20Calloway%20Gottlieb.jpg",
          "licenseLabel": "Public domain",
          "attribution": "This image is available from the United States Library of Congress's Music Division under the digital ID gottlieb.00961.This tag does not indicate the copyright status of the attached work. A normal copyright tag is still required. See Commons:Licensing."
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0039460",
      "wikidataId": "Q5750157",
      "commonsCategory": "Hi-De-Ho (1947 film)"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:14:43.040Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "jack-and-the-beanstalk",
    "title": {
      "en": "Jack and the Beanstalk"
    },
    "original_title": "Jack and the Beanstalk",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "must_watch_cinema",
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Jack_and_the_Beanstalk.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Jack_and_the_Beanstalk.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "jane-eyre",
    "title": {
      "en": "Jane Eyre"
    },
    "original_title": "Jane Eyre",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "must_watch_cinema"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Jane_Eyre.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Jane_Eyre.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "kid-vengeance",
    "title": {
      "en": "Kid Vengeance"
    },
    "original_title": "Kid Vengeance",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "adventure_frontier",
      "martial_arts_action"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Kid_Vengeance.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Kid_Vengeance.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "killer-of-snakes-fox-of-shaolin",
    "title": {
      "en": "Killer of Snakes / Fox of Shaolin"
    },
    "original_title": "Killer of Snakes / Fox of Shaolin",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "martial_arts_action"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Killer_of_Snakes_Fox_of_Shaolin.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Killer_of_Snakes_Fox_of_Shaolin.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "kung-fu-arts",
    "title": {
      "en": "Kung Fu Arts"
    },
    "original_title": "Kung Fu Arts",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "martial_arts_action"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Kung_Fu_Arts.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Kung_Fu_Arts.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "last-of-the-mohicans",
    "title": {
      "en": "Last of the Mohicans"
    },
    "original_title": "Last of the Mohicans",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "must_watch_cinema",
      "adventure_frontier"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Last_of_the_Mohicans.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Last_of_the_Mohicans.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "let-s-get-tough",
    "title": {
      "en": "Let's Get Tough"
    },
    "original_title": "Let's Get Tough",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "comedy_music_entertainment"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Lets_Get_Tough.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Lets_Get_Tough.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "let-s-go-collegiate",
    "title": {
      "en": "Let's Go Collegiate"
    },
    "original_title": "Let's Go Collegiate",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": {
      "en": "Let's Go Collegiate is a 1941 American musical comedy film directed by Jean Yarbrough and starring Frankie Darro, Marcia Mae Jones, Jackie Moran and Keye Luke. It was produced and distributed by Monogram Pictures. It was released under the alternative title Farewell to Fame in the United Kingdom."
    },
    "editorial_categories": [
      "comedy_music_entertainment"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q6531814",
    "wikidata_url": "https://www.wikidata.org/wiki/Q6531814",
    "wikidata_matched": true,
    "wikipedia_title": "Let's Go Collegiate",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Let's_Go_Collegiate"
    },
    "wikipedia_extracts": {
      "en": "Let's Go Collegiate is a 1941 American musical comedy film directed by Jean Yarbrough and starring Frankie Darro, Marcia Mae Jones, Jackie Moran and Keye Luke. It was produced and distributed by Monogram Pictures. It was released under the alternative title Farewell to Fame in the United Kingdom."
    },
    "wikipedia_matched": true,
    "commons_image_url": "https://upload.wikimedia.org/wikipedia/commons/7/75/Lester_Thomas_Beall_Yearbook_Photo%2C_1926.png",
    "commons_poster_url": null,
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3ALester%20Thomas%20Beall%20Yearbook%20Photo%2C%201926.png",
    "commons_license_label": "Public domain",
    "commons_attribution": "Meyer, John M., ed. (1926) The Cap And Gown 1926, p. 49 . Via University of Chicago Library.",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Lets_Go_Collegiate.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Lets_Go_Collegiate.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 68,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Lets_Go_Collegiate.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q6531814",
      "wikipedia": "https://en.wikipedia.org/wiki/Let's_Go_Collegiate",
      "commons": "https://commons.wikimedia.org/wiki/File%3ALester%20Thomas%20Beall%20Yearbook%20Photo%2C%201926.png"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "American artist and graphic designer (1903–1969)"
    },
    "credits": {},
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "mainImage": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/75/Lester_Thomas_Beall_Yearbook_Photo%2C_1926.png",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/7/75/Lester_Thomas_Beall_Yearbook_Photo%2C_1926.png",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ALester%20Thomas%20Beall%20Yearbook%20Photo%2C%201926.png",
        "title": "File:Lester Thomas Beall Yearbook Photo, 1926.png",
        "source": "Lester Thomas Beall Yearbook Photo, 1926",
        "licenseLabel": "Public domain",
        "author": "Unknown photographerUnknown photographer",
        "attribution": "Meyer, John M., ed. (1926) The Cap And Gown 1926, p. 49 . Via University of Chicago Library.",
        "attributionDisplay": "Meyer, John M., ed. (1926) The Cap And Gown 1926, p. 49 . Via University of Chicago Library."
      },
      "peopleImages": []
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": null,
      "wikidataId": "Q6531814",
      "commonsCategory": "Lester Beall"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:14:51.047Z",
    "publication_date_precision": "unknown"
  },
  {
    "slug": "li-l-abner",
    "title": {
      "en": "Li'l Abner"
    },
    "original_title": "Li'l Abner",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Lil_Abner.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Lil_Abner.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "little-lord-fauntleroy",
    "title": {
      "en": "Little Lord Fauntleroy"
    },
    "original_title": "Little Lord Fauntleroy",
    "year": 1936,
    "decade": "unknown",
    "release_date": "1936-01-01",
    "duration_minutes": 2,
    "description": {
      "en": "Little Lord Fauntleroy is a 1936 American drama film based on the 1886 novel of the same name by Frances Hodgson Burnett. The film stars Freddie Bartholomew, Dolores Costello, and C. Aubrey Smith. The first film produced by David O. Selznick's Selznick International Pictures, it was the studio's most profitable film until Gone with the Wind. The film is directed by John Cromwell."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "family_animation"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q1199248",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1199248",
    "wikidata_matched": true,
    "wikipedia_title": "Little Lord Fauntleroy (1936 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Little_Lord_Fauntleroy_(1936_film)"
    },
    "wikipedia_extracts": {
      "en": "Little Lord Fauntleroy is a 1936 American drama film based on the 1886 novel of the same name by Frances Hodgson Burnett. The film stars Freddie Bartholomew, Dolores Costello, and C. Aubrey Smith. The first film produced by David O. Selznick's Selznick International Pictures, it was the studio's most profitable film until Gone with the Wind. The film is directed by John Cromwell."
    },
    "wikipedia_matched": true,
    "commons_image_url": "https://upload.wikimedia.org/wikipedia/commons/1/18/Little_Lord_Fauntleroy_%281936%29_1.jpg",
    "commons_poster_url": null,
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3ALittle%20Lord%20Fauntleroy%20(1936)%201.jpg",
    "commons_license_label": "Public domain",
    "commons_attribution": "http://www.toutlecine.com/images/film/0011/00118789-le-petit-lord-fauntleroy.html",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Little_Lord_Fauntelroy.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Little_Lord_Fauntelroy.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "drama film"
        },
        "wikidataId": "Q130232",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Drama_(film_and_television)"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "John Cromwell"
    ],
    "metadata_cast": [
      "Freddie Bartholomew",
      "Dolores Costello",
      "C. Aubrey Smith",
      "Henry Stephenson"
    ],
    "people_directors": [
      {
        "name": "John Cromwell",
        "role": "Director",
        "wikidataId": "Q1348309",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/John_Cromwell_(director)"
      }
    ],
    "people_cast": [
      {
        "name": "Freddie Bartholomew",
        "role": "Actor",
        "wikidataId": "Q739522",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Freddie_Bartholomew",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Freddie_Bartholomew_crop.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Freddie_Bartholomew_crop.jpg/960px-Freddie_Bartholomew_crop.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AFreddie%20Bartholomew%20crop.jpg",
        "imageLicenseLabel": "CC BY 4.0",
        "imageLicenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "imageAttribution": "https://digital.library.ucla.edu/catalog/ark:/21198/zz00254xhr"
      },
      {
        "name": "Dolores Costello",
        "role": "Actor",
        "wikidataId": "Q155279",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Dolores_Costello",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Delorescostello.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Delorescostello.jpg/960px-Delorescostello.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ADelorescostello.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "This image is available from the United States Library of Congress's Prints and Photographs division under the digital ID ggbain.39244.This tag does not indicate the copyright status of the attached work. A normal copyright tag is still required. See Commons:Licensing."
      },
      {
        "name": "C. Aubrey Smith",
        "role": "Actor",
        "wikidataId": "Q552813",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/C._Aubrey_Smith",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/C._Aubrey_Smith.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/C._Aubrey_Smith.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AC.%20Aubrey%20Smith.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "eBay archive"
      },
      {
        "name": "Henry Stephenson",
        "role": "Actor",
        "wikidataId": "Q1607291",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Henry_Stephenson",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/99/Henry_Stephenson.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/9/99/Henry_Stephenson.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AHenry%20Stephenson.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Henry Stephenson (16 April 1871 – 24 April 1956)"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Little_Lord_Fauntelroy.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q1199248",
      "wikipedia": "https://en.wikipedia.org/wiki/Little_Lord_Fauntleroy_(1936_film)",
      "commons": "https://commons.wikimedia.org/wiki/File%3ALittle%20Lord%20Fauntleroy%20(1936)%201.jpg",
      "imdb": "https://www.imdb.com/title/tt0027893/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1936 film by John Cromwell"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Hugh Walpole"
          },
          "wikidataId": "Q548004",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Hugh_Walpole",
          "role": "Screenwriter"
        }
      ],
      "producers": [
        {
          "label": {
            "en": "David O. Selznick"
          },
          "wikidataId": "Q72291",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/David_O._Selznick",
          "role": "Producer"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "Max Steiner"
          },
          "wikidataId": "Q350704",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Max_Steiner",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Charles Rosher"
          },
          "wikidataId": "Q774270",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Charles_Rosher",
          "role": "Cinematographer"
        }
      ],
      "editors": [
        {
          "label": {
            "en": "Hal C. Kern"
          },
          "wikidataId": "Q1192220",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Hal_C._Kern",
          "role": "Editor"
        }
      ]
    },
    "production_companies": [
      {
        "label": {
          "en": "United Artists"
        },
        "wikidataId": "Q219400",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_Artists"
      }
    ],
    "distribution_companies": [
      {
        "label": {
          "en": "United Artists"
        },
        "wikidataId": "Q219400",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_Artists"
      }
    ],
    "based_on": [
      {
        "title": {
          "en": "Little Lord Fauntleroy"
        },
        "type": "novel by Frances Hodgson Burnett",
        "wikidataId": "Q387480",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Little_Lord_Fauntleroy"
      }
    ],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "mainImage": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/18/Little_Lord_Fauntleroy_%281936%29_1.jpg",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Little_Lord_Fauntleroy_%281936%29_1.jpg/960px-Little_Lord_Fauntleroy_%281936%29_1.jpg",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ALittle%20Lord%20Fauntleroy%20(1936)%201.jpg",
        "title": "File:Little Lord Fauntleroy (1936) 1.jpg",
        "source": "Little Lord Fauntleroy (1936) 1",
        "licenseLabel": "Public domain",
        "author": "film screenshot (Selznick Studio - United Artists)",
        "attribution": "http://www.toutlecine.com/images/film/0011/00118789-le-petit-lord-fauntleroy.html",
        "attributionDisplay": "http://www.toutlecine.com/images/film/0011/00118789-le-petit-lord-fauntleroy.html"
      },
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Freddie_Bartholomew_crop.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Freddie_Bartholomew_crop.jpg/960px-Freddie_Bartholomew_crop.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AFreddie%20Bartholomew%20crop.jpg",
          "licenseLabel": "CC BY 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
          "attribution": "https://digital.library.ucla.edu/catalog/ark:/21198/zz00254xhr"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Delorescostello.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Delorescostello.jpg/960px-Delorescostello.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ADelorescostello.jpg",
          "licenseLabel": "Public domain",
          "attribution": "This image is available from the United States Library of Congress's Prints and Photographs division under the digital ID ggbain.39244.This tag does not indicate the copyright status of the attached work. A normal copyright tag is still required. See Commons:Licensing."
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/09/C._Aubrey_Smith.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/C._Aubrey_Smith.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AC.%20Aubrey%20Smith.jpg",
          "licenseLabel": "Public domain",
          "attribution": "eBay archive"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Henry_Stephenson.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/9/99/Henry_Stephenson.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AHenry%20Stephenson.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Henry Stephenson (16 April 1871 – 24 April 1956)"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0027893",
      "wikidataId": "Q1199248",
      "commonsCategory": "Little Lord Fauntleroy (1936 film)"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:14:59.124Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "long-john-silver",
    "title": {
      "en": "Long John Silver"
    },
    "original_title": "Long John Silver",
    "year": 1954,
    "decade": "unknown",
    "release_date": "1954-01-01",
    "duration_minutes": 2,
    "description": {
      "en": "Long John Silver, also known as Long John Silver's Return to Treasure Island, is a 1954 American-Australian adventure film about the eponymous pirate Long John Silver, with Robert Newton repeating his starring role from Walt Disney's 1950 feature Treasure Island. Newton's billing in the opening credits states, \"Robert Newton as Robert Louis Stevenson's immortal\", followed by the title Long John Silver, presenting Robert Louis Stevenson's immortal Long John Silver as another of the film's alternate titles."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "adventure_frontier"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q6672759",
    "wikidata_url": "https://www.wikidata.org/wiki/Q6672759",
    "wikidata_matched": true,
    "wikipedia_title": "Long John Silver (film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Long_John_Silver_(film)"
    },
    "wikipedia_extracts": {
      "en": "Long John Silver, also known as Long John Silver's Return to Treasure Island, is a 1954 American-Australian adventure film about the eponymous pirate Long John Silver, with Robert Newton repeating his starring role from Walt Disney's 1950 feature Treasure Island. Newton's billing in the opening credits states, \"Robert Newton as Robert Louis Stevenson's immortal\", followed by the title Long John Silver, presenting Robert Louis Stevenson's immortal Long John Silver as another of the film's alternate titles."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Long_John_Silver.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Long_John_Silver.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "adventure film"
        },
        "wikidataId": "Q319221",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Adventure_film"
      },
      {
        "label": {
          "en": "pirate film"
        },
        "wikidataId": "Q2096633",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Pirate_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "Australia"
        },
        "wikidataId": "Q408",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Australia"
      },
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Byron Haskin"
    ],
    "metadata_cast": [
      "Robert Newton",
      "Connie Gilchrist",
      "Rod Taylor"
    ],
    "people_directors": [
      {
        "name": "Byron Haskin",
        "role": "Director",
        "wikidataId": "Q1018614",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Byron_Haskin",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Byron_Haskin_-_Jun_1922_EH.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Byron_Haskin_-_Jun_1922_EH.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AByron%20Haskin%20-%20Jun%201922%20EH.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Exhibitors Herald (Apr. - Jun. 1922) on the Internet Archive"
      }
    ],
    "people_cast": [
      {
        "name": "Robert Newton",
        "role": "Actor",
        "wikidataId": "Q974924",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Robert_Newton",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Robert_Newton_%28cropped%29.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Robert_Newton_%28cropped%29.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ARobert%20Newton%20(cropped).jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "The High and the Mighty trailer"
      },
      {
        "name": "Connie Gilchrist",
        "role": "Actor",
        "wikidataId": "Q510642",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Connie_Gilchrist",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Connie_Gilchrist_in_Cry_Havoc_trailer.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Connie_Gilchrist_in_Cry_Havoc_trailer.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AConnie%20Gilchrist%20in%20Cry%20Havoc%20trailer.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "Cry 'Havoc' trailer"
      },
      {
        "name": "Rod Taylor",
        "role": "Actor",
        "wikidataId": "Q308459",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Rod_Taylor",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/Rod_Taylor_-_1963.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/Rod_Taylor_-_1963.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ARod%20Taylor%20-%201963.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "ebay"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Long_John_Silver.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q6672759",
      "wikipedia": "https://en.wikipedia.org/wiki/Long_John_Silver_(film)",
      "imdb": "https://www.imdb.com/title/tt0047189/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1954 film by Byron Haskin"
    },
    "credits": {
      "screenwriters": [
        {
          "label": {
            "en": "Martin Rackin"
          },
          "wikidataId": "Q6776432",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Martin_Rackin",
          "role": "Screenwriter"
        }
      ],
      "composers": [
        {
          "label": {
            "en": "David Buttolph"
          },
          "wikidataId": "Q1173882",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/David_Buttolph",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Carl E. Guthrie"
          },
          "wikidataId": "Q2938894",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Carl_E._Guthrie",
          "role": "Cinematographer"
        }
      ],
      "editors": [
        {
          "label": {
            "en": "Manuel del Campo"
          },
          "wikidataId": "Q6753011",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Manuel_del_Campo",
          "role": "Editor"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [
      {
        "label": {
          "en": "Distributors Corporation of America"
        },
        "wikidataId": "Q16256557",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Distributors_Corporation_of_America"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [
      {
        "title": {
          "en": "Treasure Island"
        },
        "type": "1950 film directed by Byron Haskin",
        "wikidataId": "Q383854",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Treasure_Island_(1950_film)"
      }
    ],
    "followed_by": [],
    "filming_locations": [
      {
        "label": {
          "en": "Australia"
        },
        "wikidataId": "Q408",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Australia"
      }
    ],
    "narrative_locations": [],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Byron_Haskin_-_Jun_1922_EH.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Byron_Haskin_-_Jun_1922_EH.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AByron%20Haskin%20-%20Jun%201922%20EH.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Exhibitors Herald (Apr. - Jun. 1922) on the Internet Archive"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/6/62/Robert_Newton_%28cropped%29.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Robert_Newton_%28cropped%29.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ARobert%20Newton%20(cropped).jpg",
          "licenseLabel": "Public domain",
          "attribution": "The High and the Mighty trailer"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Connie_Gilchrist_in_Cry_Havoc_trailer.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Connie_Gilchrist_in_Cry_Havoc_trailer.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AConnie%20Gilchrist%20in%20Cry%20Havoc%20trailer.jpg",
          "licenseLabel": "Public domain",
          "attribution": "Cry 'Havoc' trailer"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/0/09/Rod_Taylor_-_1963.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/Rod_Taylor_-_1963.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ARod%20Taylor%20-%201963.jpg",
          "licenseLabel": "Public domain",
          "attribution": "ebay"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0047189",
      "wikidataId": "Q6672759",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:15:07.238Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "lost-jungle",
    "title": {
      "en": "Lost Jungle"
    },
    "original_title": "Lost Jungle",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "adventure_frontier"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Lost_Jungle.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Lost_Jungle.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "malice-in-the-palace",
    "title": {
      "en": "Malice in the Palace"
    },
    "original_title": "Malice in the Palace",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Malice_in_the_Palace.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Malice_in_the_Palace.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "man-of-the-frontier",
    "title": {
      "en": "Man of the Frontier"
    },
    "original_title": "Man of the Frontier",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "adventure_frontier"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Man_of_the_Frontier.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Man_of_the_Frontier.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "managed-money",
    "title": {
      "en": "Managed Money"
    },
    "original_title": "Managed Money",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Managed_Money.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Managed_Money.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "manhunt",
    "title": {
      "en": "Manhunt"
    },
    "original_title": "Manhunt",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "noir_crime_mystery"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Manhunt.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Manhunt.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "maniac",
    "title": {
      "en": "Maniac"
    },
    "original_title": "Maniac",
    "year": 1934,
    "decade": "1930s",
    "release_date": "1934-01-01",
    "duration_minutes": 1,
    "description": {
      "en": "Maniac is a 1934 American independent black-and-white exploitation horror film directed by Dwain Esper and written by Hildagarde Stadie, Esper's wife, as a loose adaptation of the 1843 Edgar Allan Poe story \"The Black Cat\", with references to his \"Murders in the Rue Morgue\". Esper and Stadie also made the 1936 exploitation film Marihuana."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "noir_crime_mystery",
      "horror_cult"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q6749434",
    "wikidata_url": "https://www.wikidata.org/wiki/Q6749434",
    "wikidata_matched": true,
    "wikipedia_title": "Maniac (1934 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Maniac_(1934_film)"
    },
    "wikipedia_extracts": {
      "en": "Maniac is a 1934 American independent black-and-white exploitation horror film directed by Dwain Esper and written by Hildagarde Stadie, Esper's wife, as a loose adaptation of the 1843 Edgar Allan Poe story \"The Black Cat\", with references to his \"Murders in the Rue Morgue\". Esper and Stadie also made the 1936 exploitation film Marihuana."
    },
    "wikipedia_matched": true,
    "commons_image_url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Maniac5.jpg",
    "commons_poster_url": null,
    "commons_file_page_url": "https://commons.wikimedia.org/wiki/File%3AManiac5.jpg",
    "commons_license_label": "Public domain",
    "commons_attribution": "https://www.badmovies.org/movies/maniac/",
    "commons_matched": true,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Maniac.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Maniac.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "horror film"
        },
        "wikidataId": "Q200092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horror_film"
      },
      {
        "label": {
          "en": "exploitation film"
        },
        "wikidataId": "Q1067324",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Exploitation_film"
      },
      {
        "label": {
          "en": "zombie film"
        },
        "wikidataId": "Q3072049",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Zombie_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Dwain Esper"
    ],
    "metadata_cast": [
      "Horace B. Carpenter",
      "Ted Edwards"
    ],
    "people_directors": [
      {
        "name": "Dwain Esper",
        "role": "Director",
        "wikidataId": "Q2690664",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Dwain_Esper"
      }
    ],
    "people_cast": [
      {
        "name": "Horace B. Carpenter",
        "role": "Actor",
        "wikidataId": "Q3140441",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horace_B._Carpenter",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Maniac1_copy.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Maniac1_copy.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AManiac1%20copy.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "http://xrayspex.blogspot.com/2007_10_01_archive.html"
      },
      {
        "name": "Ted Edwards",
        "role": "Actor",
        "wikidataId": "Q56157564",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Ted_Edwards_(actor)",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Maniacvid1-ic.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Maniacvid1-ic.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AManiacvid1-ic.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "http://www.badmovies.org/movies/maniac/"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": true,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Maniac.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q6749434",
      "wikipedia": "https://en.wikipedia.org/wiki/Maniac_(1934_film)",
      "commons": "https://commons.wikimedia.org/wiki/File%3AManiac5.jpg",
      "imdb": "https://www.imdb.com/title/tt0025465/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1934 film by Dwain Esper"
    },
    "credits": {
      "cinematographers": [
        {
          "label": {
            "en": "William C. Thompson"
          },
          "wikidataId": "Q8006411",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/William_C._Thompson_(cinematographer)",
          "role": "Cinematographer"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [
      {
        "title": {
          "en": "The Black Cat"
        },
        "type": "short story by Edgar Allan Poe",
        "wikidataId": "Q465395",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/The_Black_Cat_(short_story)"
      }
    ],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [],
    "media_assets": {
      "mainImage": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Maniac5.jpg",
        "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/9/92/Maniac5.jpg",
        "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AManiac5.jpg",
        "title": "File:Maniac5.jpg",
        "source": "Maniac5",
        "licenseLabel": "Public domain",
        "author": "director: Dwain Esper, cinematographer: William C. Thompson, studio: Roadshow Attractions",
        "attribution": "https://www.badmovies.org/movies/maniac/",
        "attributionDisplay": "https://www.badmovies.org/movies/maniac/"
      },
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Maniac1_copy.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Maniac1_copy.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AManiac1%20copy.jpg",
          "licenseLabel": "Public domain",
          "attribution": "http://xrayspex.blogspot.com/2007_10_01_archive.html"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Maniacvid1-ic.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Maniacvid1-ic.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AManiacvid1-ic.jpg",
          "licenseLabel": "Public domain",
          "attribution": "http://www.badmovies.org/movies/maniac/"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0025465",
      "wikidataId": "Q6749434",
      "commonsCategory": "Maniac (1934 film)"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:15:15.279Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "mesa-of-lost-women",
    "title": {
      "en": "Mesa of Lost Women"
    },
    "original_title": "Mesa of Lost Women",
    "year": 1953,
    "decade": "1950s",
    "release_date": "1953-01-01",
    "duration_minutes": 1,
    "description": {
      "en": "Mesa of Lost Women is a 1953 American low-budget black-and-white science fiction horror film directed by Herbert Tevos and Ron Ormond from a screenplay and original story created by Tevos and Orville H. Hampton, who is given on-screen credit only for dialogue supervision. Critical response to the film was overwhelmingly negative."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "horror_cult",
      "forgotten_gems"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q12126156",
    "wikidata_url": "https://www.wikidata.org/wiki/Q12126156",
    "wikidata_matched": true,
    "wikipedia_title": "Mesa of Lost Women",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Mesa_of_Lost_Women"
    },
    "wikipedia_extracts": {
      "en": "Mesa of Lost Women is a 1953 American low-budget black-and-white science fiction horror film directed by Herbert Tevos and Ron Ormond from a screenplay and original story created by Tevos and Orville H. Hampton, who is given on-screen credit only for dialogue supervision. Critical response to the film was overwhelmingly negative."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mesa_of_Lost_Women.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mesa_of_Lost_Women.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "science fiction film"
        },
        "wikidataId": "Q471839",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Science_fiction_film"
      },
      {
        "label": {
          "en": "monster film"
        },
        "wikidataId": "Q1342372",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Monster_movie"
      },
      {
        "label": {
          "en": "exploitation film"
        },
        "wikidataId": "Q1067324",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Exploitation_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Ron Ormond"
    ],
    "metadata_cast": [
      "Jackie Coogan"
    ],
    "people_directors": [
      {
        "name": "Ron Ormond",
        "role": "Director",
        "wikidataId": "Q7364228",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Ron_Ormond"
      }
    ],
    "people_cast": [
      {
        "name": "Jackie Coogan",
        "role": "Actor",
        "wikidataId": "Q313279",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Jackie_Coogan",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Jackie_Coogan_1962.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Jackie_Coogan_1962.jpg/960px-Jackie_Coogan_1962.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AJackie%20Coogan%201962.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "eBay item photo front photo back"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 92,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Mesa_of_Lost_Women.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q12126156",
      "wikipedia": "https://en.wikipedia.org/wiki/Mesa_of_Lost_Women",
      "imdb": "https://www.imdb.com/title/tt0046066/"
    },
    "color_type": "black_and_white",
    "wikidata_description": {
      "en": "1953 film by Ron Ormond"
    },
    "credits": {
      "composers": [
        {
          "label": {
            "en": "Hoyt Curtin"
          },
          "wikidataId": "Q753839",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Hoyt_Curtin",
          "role": "Composer"
        }
      ],
      "cinematographers": [
        {
          "label": {
            "en": "Karl Struss"
          },
          "wikidataId": "Q1351247",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Karl_Struss",
          "role": "Cinematographer"
        },
        {
          "label": {
            "en": "Gilbert Warrenton"
          },
          "wikidataId": "Q425713",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Gilbert_Warrenton",
          "role": "Cinematographer"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [
      {
        "label": {
          "en": "Howco"
        },
        "wikidataId": "Q5921416",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Howco"
      }
    ],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [
      {
        "label": {
          "en": "California"
        },
        "wikidataId": "Q99",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/California"
      }
    ],
    "narrative_locations": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Jackie_Coogan_1962.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Jackie_Coogan_1962.jpg/960px-Jackie_Coogan_1962.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AJackie%20Coogan%201962.jpg",
          "licenseLabel": "Public domain",
          "attribution": "eBay item photo front photo back"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0046066",
      "wikidataId": "Q12126156",
      "commonsCategory": "Mesa of Lost Women"
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:15:23.357Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "messiah-of-evil",
    "title": {
      "en": "Messiah of Evil"
    },
    "original_title": "Messiah of Evil",
    "year": 1973,
    "decade": "1970s",
    "release_date": "1973-01-01",
    "duration_minutes": null,
    "description": {
      "en": "Messiah of Evil is a 1974 American supernatural horror film written, produced, and directed by Gloria Katz and Willard Huyck. It stars Michael Greer, Marianna Hill, Joy Bang, Anitra Ford, Royal Dano, and Elisha Cook Jr. Its plot follows Arletty Lang, a woman who travels to a remote coastal town in California to find her missing artist father Joseph; upon arrival, she finds herself in the midst of a series of bizarre incidents."
    },
    "editorial_categories": [
      "must_watch_cinema",
      "horror_cult",
      "forgotten_gems"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q6821972",
    "wikidata_url": "https://www.wikidata.org/wiki/Q6821972",
    "wikidata_matched": true,
    "wikipedia_title": "Messiah of Evil",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Messiah_of_Evil"
    },
    "wikipedia_extracts": {
      "en": "Messiah of Evil is a 1974 American supernatural horror film written, produced, and directed by Gloria Katz and Willard Huyck. It stars Michael Greer, Marianna Hill, Joy Bang, Anitra Ford, Royal Dano, and Elisha Cook Jr. Its plot follows Arletty Lang, a woman who travels to a remote coastal town in California to find her missing artist father Joseph; upon arrival, she finds herself in the midst of a series of bizarre incidents."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Messiah_of_Evil.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Messiah_of_Evil.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "horror film"
        },
        "wikidataId": "Q200092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horror_film"
      },
      {
        "label": {
          "en": "vampire film"
        },
        "wikidataId": "Q2137852",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Vampire_film"
      },
      {
        "label": {
          "en": "zombie film"
        },
        "wikidataId": "Q3072049",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Zombie_film"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "English"
        },
        "wikidataId": "Q1860",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/English_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Willard Huyck",
      "Gloria Katz"
    ],
    "metadata_cast": [
      "Marianna Hill",
      "Anitra Ford",
      "Royal Dano"
    ],
    "people_directors": [
      {
        "name": "Willard Huyck",
        "role": "Director",
        "wikidataId": "Q1383657",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Willard_Huyck"
      },
      {
        "name": "Gloria Katz",
        "role": "Director",
        "wikidataId": "Q133631",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Gloria_Katz"
      }
    ],
    "people_cast": [
      {
        "name": "Marianna Hill",
        "role": "Actor",
        "wikidataId": "Q1693866",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Marianna_Hill",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/94/Marianna_Hill_in_Black_Zoo.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Marianna_Hill_in_Black_Zoo.jpg/960px-Marianna_Hill_in_Black_Zoo.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AMarianna%20Hill%20in%20Black%20Zoo.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "eBay"
      },
      {
        "name": "Anitra Ford",
        "role": "Actor",
        "wikidataId": "Q3617601",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Anitra_Ford"
      },
      {
        "name": "Royal Dano",
        "role": "Actor",
        "wikidataId": "Q1344213",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Royal_Dano",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Royal_Dano_in_The_Trouble_with_Harry_trailer.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Royal_Dano_in_The_Trouble_with_Harry_trailer.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3ARoyal%20Dano%20in%20The%20Trouble%20with%20Harry%20trailer.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "The Trouble with Harry trailer"
      }
    ],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 88,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Messiah_of_Evil.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q6821972",
      "wikipedia": "https://en.wikipedia.org/wiki/Messiah_of_Evil",
      "imdb": "https://www.imdb.com/title/tt0071396/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1973 film by Gloria Katz, Willard Huyck"
    },
    "credits": {
      "producers": [
        {
          "label": {
            "en": "Gloria Katz"
          },
          "wikidataId": "Q133631",
          "wikipediaUrl": "https://en.wikipedia.org/wiki/Gloria_Katz",
          "role": "Producer"
        }
      ]
    },
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [
      {
        "label": {
          "en": "California"
        },
        "wikidataId": "Q99",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/California"
      },
      {
        "label": {
          "en": "Los Angeles"
        },
        "wikidataId": "Q65",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Los_Angeles"
      }
    ],
    "narrative_locations": [
      {
        "label": {
          "en": "California"
        },
        "wikidataId": "Q99",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/California"
      }
    ],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Marianna_Hill_in_Black_Zoo.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Marianna_Hill_in_Black_Zoo.jpg/960px-Marianna_Hill_in_Black_Zoo.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AMarianna%20Hill%20in%20Black%20Zoo.jpg",
          "licenseLabel": "Public domain",
          "attribution": "eBay"
        },
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Royal_Dano_in_The_Trouble_with_Harry_trailer.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Royal_Dano_in_The_Trouble_with_Harry_trailer.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3ARoyal%20Dano%20in%20The%20Trouble%20with%20Harry%20trailer.jpg",
          "licenseLabel": "Public domain",
          "attribution": "The Trouble with Harry trailer"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0071396",
      "wikidataId": "Q6821972",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:15:31.426Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "millions",
    "title": {
      "en": "Millions"
    },
    "original_title": "Millions",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "comedy_music_entertainment",
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Millions.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Millions.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "minstrel-man",
    "title": {
      "en": "Minstrel Man"
    },
    "original_title": "Minstrel Man",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "forgotten_gems"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Minstrel_Man.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Minstrel_Man.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "monster-from-a-prehistoric-planet",
    "title": {
      "en": "Monster from a Prehistoric Planet"
    },
    "original_title": "Monster from a Prehistoric Planet",
    "year": 1967,
    "decade": "unknown",
    "release_date": "1967-01-01",
    "duration_minutes": 2,
    "description": {
      "en": "Gappa: The Triphibian Monster  is a 1967 Japanese kaiju film directed by Haruyasu Noguchi. The film is about a group of Japanese reporters who discover an infant monster called a Gappa on Obelisk Island. The reporters cage the creature and take it to Japan where it becomes a media attraction. This angers the natives of the island and Gappa's full-grown parents, who head toward Japan to find their child. Its plot virtually duplicates that of the 1961 British film Gorgo."
    },
    "editorial_categories": [
      "horror_cult"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q2698139",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2698139",
    "wikidata_matched": true,
    "wikipedia_title": "Gappa: The Triphibian Monster",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Gappa%3A_The_Triphibian_Monster"
    },
    "wikipedia_extracts": {
      "en": "Gappa: The Triphibian Monster  is a 1967 Japanese kaiju film directed by Haruyasu Noguchi. The film is about a group of Japanese reporters who discover an infant monster called a Gappa on Obelisk Island. The reporters cage the creature and take it to Japan where it becomes a media attraction. This angers the natives of the island and Gappa's full-grown parents, who head toward Japan to find their child. Its plot virtually duplicates that of the 1961 British film Gorgo."
    },
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Monster_from_a_Prehistoric_Planet.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Monster_from_a_Prehistoric_Planet.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [
      {
        "label": {
          "en": "action film"
        },
        "wikidataId": "Q188473",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Action_film"
      },
      {
        "label": {
          "en": "adventure film"
        },
        "wikidataId": "Q319221",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Adventure_film"
      },
      {
        "label": {
          "en": "comedy film"
        },
        "wikidataId": "Q157443",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Comedy_film"
      },
      {
        "label": {
          "en": "drama film"
        },
        "wikidataId": "Q130232",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Drama_(film_and_television)"
      },
      {
        "label": {
          "en": "family film"
        },
        "wikidataId": "Q1361932",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Family_film"
      },
      {
        "label": {
          "en": "fantasy film"
        },
        "wikidataId": "Q157394",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Fantasy_film"
      },
      {
        "label": {
          "en": "horror film"
        },
        "wikidataId": "Q200092",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Horror_film"
      },
      {
        "label": {
          "en": "science fiction film"
        },
        "wikidataId": "Q471839",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Science_fiction_film"
      },
      {
        "label": {
          "en": "thriller film"
        },
        "wikidataId": "Q2484376",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Thriller_film"
      },
      {
        "label": {
          "en": "kaiju"
        },
        "wikidataId": "Q1065444",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Kaiju"
      }
    ],
    "metadata_languages": [
      {
        "label": {
          "en": "Japanese"
        },
        "wikidataId": "Q5287",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Japanese_language"
      }
    ],
    "metadata_countries": [
      {
        "label": {
          "en": "Japan"
        },
        "wikidataId": "Q17",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Japan"
      },
      {
        "label": {
          "en": "United States"
        },
        "wikidataId": "Q30",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/United_States"
      }
    ],
    "metadata_directors": [
      "Haruyasu Noguchi"
    ],
    "metadata_cast": [],
    "people_directors": [
      {
        "name": "Haruyasu Noguchi",
        "role": "Director",
        "wikidataId": "Q11645181",
        "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Haruyasu_Noguchi.jpg",
        "imageThumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Haruyasu_Noguchi.jpg",
        "imageFilePageUrl": "https://commons.wikimedia.org/wiki/File%3AHaruyasu%20Noguchi.jpg",
        "imageLicenseLabel": "Public domain",
        "imageAttribution": "編集プロダクション映芸『映画芸術』第15巻第8号（1967）より"
      }
    ],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": true,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 83,
    "quality_warnings": [
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212",
      "directVideo": "https://archive.org/download/publicmovies212/Monster_from_a_Prehistoric_Planet.avi",
      "wikidata": "https://www.wikidata.org/wiki/Q2698139",
      "wikipedia": "https://en.wikipedia.org/wiki/Gappa%3A_The_Triphibian_Monster",
      "imdb": "https://www.imdb.com/title/tt0061550/"
    },
    "color_type": "color",
    "wikidata_description": {
      "en": "1967 film by Haruyasu Noguchi"
    },
    "credits": {},
    "production_companies": [
      {
        "label": {
          "en": "Nikkatsu"
        },
        "wikidataId": "Q201487",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Nikkatsu"
      }
    ],
    "distribution_companies": [],
    "based_on": [],
    "part_of_series": [],
    "follows": [],
    "followed_by": [],
    "filming_locations": [],
    "narrative_locations": [
      {
        "label": {
          "en": "Tokyo"
        },
        "wikidataId": "Q1490",
        "wikipediaUrl": "https://en.wikipedia.org/wiki/Tokyo"
      }
    ],
    "media_assets": {
      "peopleImages": [
        {
          "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/Haruyasu_Noguchi.jpg",
          "thumbnailUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Haruyasu_Noguchi.jpg",
          "filePageUrl": "https://commons.wikimedia.org/wiki/File%3AHaruyasu%20Noguchi.jpg",
          "licenseLabel": "Public domain",
          "attribution": "編集プロダクション映芸『映画芸術』第15巻第8号（1967）より"
        }
      ]
    },
    "external_ids": {
      "internetArchiveId": "publicmovies212",
      "imdbId": "tt0061550",
      "wikidataId": "Q2698139",
      "commonsCategory": null
    },
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "match_confidence": "manual",
    "match_notes": [],
    "enrichment_status": "enriched",
    "last_enriched_at": "2026-05-03T22:15:39.494Z",
    "publication_date_precision": "day"
  },
  {
    "slug": "mr-imperium",
    "title": {
      "en": "Mr. Imperium"
    },
    "original_title": "Mr. Imperium",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "comedy_music_entertainment"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Imperium.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Imperium.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "mr-piper-ali-baba",
    "title": {
      "en": "Mr. Piper: Ali Baba"
    },
    "original_title": "Mr. Piper: Ali Baba",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Piper_Ali_Baba.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Piper_Ali_Baba.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "mr-piper-brave-molly",
    "title": {
      "en": "Mr. Piper: Brave Molly"
    },
    "original_title": "Mr. Piper: Brave Molly",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Piper_Brave_Molly.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Piper_Brave_Molly.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "mr-piper-hasty-and-the-princess",
    "title": {
      "en": "Mr. Piper: Hasty and the Princess"
    },
    "original_title": "Mr. Piper: Hasty and the Princess",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Piper_Hasty_and_the_Princess.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Piper_Hasty_and_the_Princess.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "mr-piper-the-kindhearted-girl",
    "title": {
      "en": "Mr. Piper: The Kindhearted Girl"
    },
    "original_title": "Mr. Piper: The Kindhearted Girl",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Piper_The_Kindhearted_Girl.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Piper_The_Kindhearted_Girl.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "mr-piper-the-magic-horn",
    "title": {
      "en": "Mr. Piper: The Magic Horn"
    },
    "original_title": "Mr. Piper: The Magic Horn",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Piper_The_Magic_Horn.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Piper_The_Magic_Horn.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "mr-piper-the-proud-princess",
    "title": {
      "en": "Mr. Piper: The Proud Princess"
    },
    "original_title": "Mr. Piper: The Proud Princess",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": null,
    "editorial_categories": [
      "family_animation"
    ],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": null,
    "wikidata_url": null,
    "wikidata_matched": false,
    "wikipedia_title": null,
    "wikipedia_urls": null,
    "wikipedia_extracts": null,
    "wikipedia_matched": false,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "publicmovies212",
    "ia_file_name": "Mr_Piper_The_Proud_Princess.avi",
    "ia_source_url": "https://archive.org/details/publicmovies212",
    "ia_embed_url": "https://archive.org/embed/publicmovies212",
    "ia_direct_file_url": "https://archive.org/download/publicmovies212/Mr_Piper_The_Proud_Princess.avi",
    "ia_thumbnail_url": "https://archive.org/services/img/publicmovies212",
    "ia_format": "avi",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Public Domain Mark 1.0",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from Internet Archive item-level metadata, not independently verified by this project.",
    "rights_needs_manual_review": true,
    "has_video": true,
    "has_wikidata": false,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 13,
    "quality_warnings": [
      "Needs Wikidata match",
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/publicmovies212"
    },
    "match_confidence": "unknown",
    "enrichment_status": "raw",
    "match_notes": [
      "No Wikidata match provided."
    ]
  },
  {
    "slug": "a-trip-to-the-moon",
    "title": {
      "en": "A Trip to the Moon"
    },
    "original_title": "A Trip to the Moon",
    "year": 1902,
    "decade": "1900s",
    "release_date": "1902-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q244971",
    "wikidata_url": "https://www.wikidata.org/wiki/Q244971",
    "wikidata_matched": true,
    "wikipedia_title": "A Trip to the Moon",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/A_Trip_to_the_Moon"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Levoyagedanslalune",
    "ia_file_name": "Le_voyage_dans_la_lune_A_trip_to_the_moon__Georges_Mlis_1902_512kb.mp4",
    "ia_source_url": "https://archive.org/details/Levoyagedanslalune",
    "ia_embed_url": "https://archive.org/embed/Levoyagedanslalune",
    "ia_direct_file_url": "https://archive.org/download/Levoyagedanslalune/Le_voyage_dans_la_lune_A_trip_to_the_moon__Georges_Mlis_1902_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Levoyagedanslalune",
      "wikidataId": "Q244971"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Levoyagedanslalune",
      "directVideo": "https://archive.org/download/Levoyagedanslalune/Le_voyage_dans_la_lune_A_trip_to_the_moon__Georges_Mlis_1902_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q244971",
      "wikipedia": "https://en.wikipedia.org/wiki/A_Trip_to_the_Moon"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:43:55.174Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "battleship-potemkin",
    "title": {
      "en": "Battleship Potemkin"
    },
    "original_title": "Battleship Potemkin",
    "year": 1925,
    "decade": "1920s",
    "release_date": "1925-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q152350",
    "wikidata_url": "https://www.wikidata.org/wiki/Q152350",
    "wikidata_matched": true,
    "wikipedia_title": "Battleship Potemkin",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Battleship_Potemkin"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "ApskaftPresentsTheBattleshipPotemkin",
    "ia_file_name": "Battleship_Potemkin.mp4",
    "ia_source_url": "https://archive.org/details/ApskaftPresentsTheBattleshipPotemkin",
    "ia_embed_url": "https://archive.org/embed/ApskaftPresentsTheBattleshipPotemkin",
    "ia_direct_file_url": "https://archive.org/download/ApskaftPresentsTheBattleshipPotemkin/Battleship_Potemkin.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "ApskaftPresentsTheBattleshipPotemkin",
      "wikidataId": "Q152350"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/ApskaftPresentsTheBattleshipPotemkin",
      "directVideo": "https://archive.org/download/ApskaftPresentsTheBattleshipPotemkin/Battleship_Potemkin.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q152350",
      "wikipedia": "https://en.wikipedia.org/wiki/Battleship_Potemkin"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:43:58.037Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "nosferatu",
    "title": {
      "en": "Nosferatu"
    },
    "original_title": "Nosferatu",
    "year": 1922,
    "decade": "1920s",
    "release_date": "1922-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q151895",
    "wikidata_url": "https://www.wikidata.org/wiki/Q151895",
    "wikidata_matched": true,
    "wikipedia_title": "Nosferatu",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Nosferatu"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Nosferatu_DVD_quality",
    "ia_file_name": "nosferatu-1of5_512kb.mp4",
    "ia_source_url": "https://archive.org/details/Nosferatu_DVD_quality",
    "ia_embed_url": "https://archive.org/embed/Nosferatu_DVD_quality",
    "ia_direct_file_url": "https://archive.org/download/Nosferatu_DVD_quality/nosferatu-1of5_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Nosferatu_DVD_quality",
      "wikidataId": "Q151895"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Nosferatu_DVD_quality",
      "directVideo": "https://archive.org/download/Nosferatu_DVD_quality/nosferatu-1of5_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q151895",
      "wikipedia": "https://en.wikipedia.org/wiki/Nosferatu"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:00.696Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "all-quiet-on-the-western-front",
    "title": {
      "en": "All Quiet on the Western Front"
    },
    "original_title": "All Quiet on the Western Front",
    "year": 1930,
    "decade": "1930s",
    "release_date": "1930-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q272599",
    "wikidata_url": "https://www.wikidata.org/wiki/Q272599",
    "wikidata_matched": true,
    "wikipedia_title": "All Quiet on the Western Front (1930 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/All_Quiet_on_the_Western_Front_(1930_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "All.Quiet.on.the.Western.Front.1930_201605",
    "ia_file_name": "All.Quiet.on.the.Western.Front.1930.mp4",
    "ia_source_url": "https://archive.org/details/All.Quiet.on.the.Western.Front.1930_201605",
    "ia_embed_url": "https://archive.org/embed/All.Quiet.on.the.Western.Front.1930_201605",
    "ia_direct_file_url": "https://archive.org/download/All.Quiet.on.the.Western.Front.1930_201605/All.Quiet.on.the.Western.Front.1930.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "All.Quiet.on.the.Western.Front.1930_201605",
      "wikidataId": "Q272599"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/All.Quiet.on.the.Western.Front.1930_201605",
      "directVideo": "https://archive.org/download/All.Quiet.on.the.Western.Front.1930_201605/All.Quiet.on.the.Western.Front.1930.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q272599",
      "wikipedia": "https://en.wikipedia.org/wiki/All_Quiet_on_the_Western_Front_(1930_film)"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:11.868Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "notorious",
    "title": {
      "en": "Notorious"
    },
    "original_title": "Notorious",
    "year": 1946,
    "decade": "1940s",
    "release_date": "1946-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q587419",
    "wikidata_url": "https://www.wikidata.org/wiki/Q587419",
    "wikidata_matched": true,
    "wikipedia_title": "Notorious (1946 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Notorious_(1946_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "1946-notorious-encadenados-alfred-hitchcock-vose",
    "ia_file_name": "1946 - Notorious - Encadenados - Alfred Hitchcock - VOSE.mp4",
    "ia_source_url": "https://archive.org/details/1946-notorious-encadenados-alfred-hitchcock-vose",
    "ia_embed_url": "https://archive.org/embed/1946-notorious-encadenados-alfred-hitchcock-vose",
    "ia_direct_file_url": "https://archive.org/download/1946-notorious-encadenados-alfred-hitchcock-vose/1946%20-%20Notorious%20-%20Encadenados%20-%20Alfred%20Hitchcock%20-%20VOSE.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "1946-notorious-encadenados-alfred-hitchcock-vose",
      "wikidataId": "Q587419"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/1946-notorious-encadenados-alfred-hitchcock-vose",
      "directVideo": "https://archive.org/download/1946-notorious-encadenados-alfred-hitchcock-vose/1946%20-%20Notorious%20-%20Encadenados%20-%20Alfred%20Hitchcock%20-%20VOSE.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q587419",
      "wikipedia": "https://en.wikipedia.org/wiki/Notorious_(1946_film)"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:14.322Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "night-of-the-living-dead",
    "title": {
      "en": "Night of the Living Dead"
    },
    "original_title": "Night of the Living Dead",
    "year": 1968,
    "decade": "1960s",
    "release_date": "1968-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q623051",
    "wikidata_url": "https://www.wikidata.org/wiki/Q623051",
    "wikidata_matched": true,
    "wikipedia_title": "Night of the Living Dead",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Night_of_the_Living_Dead"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Night.Of.The.Living.Dead_1080p",
    "ia_file_name": "NightOfTheLivingDead.mp4",
    "ia_source_url": "https://archive.org/details/Night.Of.The.Living.Dead_1080p",
    "ia_embed_url": "https://archive.org/embed/Night.Of.The.Living.Dead_1080p",
    "ia_direct_file_url": "https://archive.org/download/Night.Of.The.Living.Dead_1080p/NightOfTheLivingDead.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Night.Of.The.Living.Dead_1080p",
      "wikidataId": "Q623051"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Night.Of.The.Living.Dead_1080p",
      "directVideo": "https://archive.org/download/Night.Of.The.Living.Dead_1080p/NightOfTheLivingDead.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q623051",
      "wikipedia": "https://en.wikipedia.org/wiki/Night_of_the_Living_Dead"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:17.011Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "steamboat-willie",
    "title": {
      "en": "Steamboat Willie"
    },
    "original_title": "Steamboat Willie",
    "year": 1928,
    "decade": "1920s",
    "release_date": "1928-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q816038",
    "wikidata_url": "https://www.wikidata.org/wiki/Q816038",
    "wikidata_matched": true,
    "wikipedia_title": "Steamboat Willie",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Steamboat_Willie"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "steamboat-willie_1928",
    "ia_file_name": "steamboat-willie_1928.ia.mp4",
    "ia_source_url": "https://archive.org/details/steamboat-willie_1928",
    "ia_embed_url": "https://archive.org/embed/steamboat-willie_1928",
    "ia_direct_file_url": "https://archive.org/download/steamboat-willie_1928/steamboat-willie_1928.ia.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "steamboat-willie_1928",
      "wikidataId": "Q816038"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/steamboat-willie_1928",
      "directVideo": "https://archive.org/download/steamboat-willie_1928/steamboat-willie_1928.ia.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q816038",
      "wikipedia": "https://en.wikipedia.org/wiki/Steamboat_Willie"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:20.119Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "big-buck-bunny",
    "title": {
      "en": "Big Buck Bunny"
    },
    "original_title": "Big Buck Bunny",
    "year": 2008,
    "decade": "2000s",
    "release_date": "2008-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q282456",
    "wikidata_url": "https://www.wikidata.org/wiki/Q282456",
    "wikidata_matched": true,
    "wikipedia_title": "Big Buck Bunny",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Big_Buck_Bunny"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "BigBuckBunny1280x720Stereo",
    "ia_file_name": "big_buck_bunny_720_stereo.mp4",
    "ia_source_url": "https://archive.org/details/BigBuckBunny1280x720Stereo",
    "ia_embed_url": "https://archive.org/embed/BigBuckBunny1280x720Stereo",
    "ia_direct_file_url": "https://archive.org/download/BigBuckBunny1280x720Stereo/big_buck_bunny_720_stereo.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "BigBuckBunny1280x720Stereo",
      "wikidataId": "Q282456"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/BigBuckBunny1280x720Stereo",
      "directVideo": "https://archive.org/download/BigBuckBunny1280x720Stereo/big_buck_bunny_720_stereo.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q282456",
      "wikipedia": "https://en.wikipedia.org/wiki/Big_Buck_Bunny"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:22.795Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "le-clan-des-siciliens",
    "title": {
      "en": "Le clan des siciliens"
    },
    "original_title": "Le clan des siciliens",
    "year": 1969,
    "decade": "1960s",
    "release_date": "1969-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q1192783",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1192783",
    "wikidata_matched": true,
    "wikipedia_title": "The Sicilian Clan",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Sicilian_Clan"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "LeClanDesSiciliens1969-OsSicilianos",
    "ia_file_name": "LeClanDesSiciliens1969-OsSicilianos.mp4",
    "ia_source_url": "https://archive.org/details/LeClanDesSiciliens1969-OsSicilianos",
    "ia_embed_url": "https://archive.org/embed/LeClanDesSiciliens1969-OsSicilianos",
    "ia_direct_file_url": "https://archive.org/download/LeClanDesSiciliens1969-OsSicilianos/LeClanDesSiciliens1969-OsSicilianos.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "LeClanDesSiciliens1969-OsSicilianos",
      "wikidataId": "Q1192783"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/LeClanDesSiciliens1969-OsSicilianos",
      "directVideo": "https://archive.org/download/LeClanDesSiciliens1969-OsSicilianos/LeClanDesSiciliens1969-OsSicilianos.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1192783",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Sicilian_Clan"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:25.504Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-cabinet-of-dr-caligari",
    "title": {
      "en": "The Cabinet of Dr. Caligari"
    },
    "original_title": "The Cabinet of Dr. Caligari",
    "year": 1920,
    "decade": "1920s",
    "release_date": "1920-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q153886",
    "wikidata_url": "https://www.wikidata.org/wiki/Q153886",
    "wikidata_matched": true,
    "wikipedia_title": "The Cabinet of Dr. Caligari",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Cabinet_of_Dr._Caligari"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "DasKabinettdesDoktorCaligariTheCabinetofDrCaligari",
    "ia_file_name": "The_Cabinet_of_Dr._Caligari_512kb.mp4",
    "ia_source_url": "https://archive.org/details/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari",
    "ia_embed_url": "https://archive.org/embed/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari",
    "ia_direct_file_url": "https://archive.org/download/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari/The_Cabinet_of_Dr._Caligari_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "DasKabinettdesDoktorCaligariTheCabinetofDrCaligari",
      "wikidataId": "Q153886"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari",
      "directVideo": "https://archive.org/download/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari/The_Cabinet_of_Dr._Caligari_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q153886",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Cabinet_of_Dr._Caligari"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:28.469Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "death-rides-a-horse",
    "title": {
      "en": "Death Rides a Horse"
    },
    "original_title": "Death Rides a Horse",
    "year": 1967,
    "decade": "1960s",
    "release_date": "1967-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q1517207",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1517207",
    "wikidata_matched": true,
    "wikipedia_title": "Death Rides a Horse",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Death_Rides_a_Horse"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Death_Rides_A_Horse_pan_and_scan",
    "ia_file_name": "deathridesahorse-1of4.mp4",
    "ia_source_url": "https://archive.org/details/Death_Rides_A_Horse_pan_and_scan",
    "ia_embed_url": "https://archive.org/embed/Death_Rides_A_Horse_pan_and_scan",
    "ia_direct_file_url": "https://archive.org/download/Death_Rides_A_Horse_pan_and_scan/deathridesahorse-1of4.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Death_Rides_A_Horse_pan_and_scan",
      "wikidataId": "Q1517207"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Death_Rides_A_Horse_pan_and_scan",
      "directVideo": "https://archive.org/download/Death_Rides_A_Horse_pan_and_scan/deathridesahorse-1of4.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1517207",
      "wikipedia": "https://en.wikipedia.org/wiki/Death_Rides_a_Horse"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:32.290Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "jungle-book",
    "title": {
      "en": "Jungle Book"
    },
    "original_title": "Jungle Book",
    "year": 1942,
    "decade": "1940s",
    "release_date": "1942-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q1167592",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1167592",
    "wikidata_matched": true,
    "wikipedia_title": "Rudyard Kipling's Jungle Book",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Rudyard_Kipling%27s_Jungle_Book"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "JungleBook",
    "ia_file_name": "Jungle_Book.mp4",
    "ia_source_url": "https://archive.org/details/JungleBook",
    "ia_embed_url": "https://archive.org/embed/JungleBook",
    "ia_direct_file_url": "https://archive.org/download/JungleBook/Jungle_Book.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "JungleBook",
      "wikidataId": "Q1167592"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/JungleBook",
      "directVideo": "https://archive.org/download/JungleBook/Jungle_Book.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1167592",
      "wikipedia": "https://en.wikipedia.org/wiki/Rudyard_Kipling%27s_Jungle_Book"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:34.961Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-adventures-of-prince-achmed",
    "title": {
      "en": "The Adventures of Prince Achmed"
    },
    "original_title": "The Adventures of Prince Achmed",
    "year": 1926,
    "decade": "1920s",
    "release_date": "1926-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q567591",
    "wikidata_url": "https://www.wikidata.org/wiki/Q567591",
    "wikidata_matched": true,
    "wikipedia_title": "The Adventures of Prince Achmed",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Adventures_of_Prince_Achmed"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "die-abenteuer-des-prinzen-achmed",
    "ia_file_name": "Die Abenteuer des Prinzen Achmed.mp4",
    "ia_source_url": "https://archive.org/details/die-abenteuer-des-prinzen-achmed",
    "ia_embed_url": "https://archive.org/embed/die-abenteuer-des-prinzen-achmed",
    "ia_direct_file_url": "https://archive.org/download/die-abenteuer-des-prinzen-achmed/Die%20Abenteuer%20des%20Prinzen%20Achmed.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "die-abenteuer-des-prinzen-achmed",
      "wikidataId": "Q567591"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/die-abenteuer-des-prinzen-achmed",
      "directVideo": "https://archive.org/download/die-abenteuer-des-prinzen-achmed/Die%20Abenteuer%20des%20Prinzen%20Achmed.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q567591",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Adventures_of_Prince_Achmed"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:37.820Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "wings",
    "title": {
      "en": "Wings"
    },
    "original_title": "Wings",
    "year": 1927,
    "decade": "1920s",
    "release_date": "1927-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q272036",
    "wikidata_url": "https://www.wikidata.org/wiki/Q272036",
    "wikidata_matched": true,
    "wikipedia_title": "Wings (1927 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Wings_(1927_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "wings.-1927.720p.-blu-ray.x-264.-yify",
    "ia_file_name": "Wings.1927.720p.BluRay.x264.YIFY.mp4",
    "ia_source_url": "https://archive.org/details/wings.-1927.720p.-blu-ray.x-264.-yify",
    "ia_embed_url": "https://archive.org/embed/wings.-1927.720p.-blu-ray.x-264.-yify",
    "ia_direct_file_url": "https://archive.org/download/wings.-1927.720p.-blu-ray.x-264.-yify/Wings.1927.720p.BluRay.x264.YIFY.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "wings.-1927.720p.-blu-ray.x-264.-yify",
      "wikidataId": "Q272036"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/wings.-1927.720p.-blu-ray.x-264.-yify",
      "directVideo": "https://archive.org/download/wings.-1927.720p.-blu-ray.x-264.-yify/Wings.1927.720p.BluRay.x264.YIFY.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q272036",
      "wikipedia": "https://en.wikipedia.org/wiki/Wings_(1927_film)"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:40.616Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-great-train-robbery",
    "title": {
      "en": "The Great Train Robbery"
    },
    "original_title": "The Great Train Robbery",
    "year": 1903,
    "decade": "1900s",
    "release_date": "1903-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q470329",
    "wikidata_url": "https://www.wikidata.org/wiki/Q470329",
    "wikidata_matched": true,
    "wikipedia_title": "The Great Train Robbery (1903 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Great_Train_Robbery_(1903_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "TheGreatTrainRobbery_555",
    "ia_file_name": "TheGreatTrainRobbery.mp4",
    "ia_source_url": "https://archive.org/details/TheGreatTrainRobbery_555",
    "ia_embed_url": "https://archive.org/embed/TheGreatTrainRobbery_555",
    "ia_direct_file_url": "https://archive.org/download/TheGreatTrainRobbery_555/TheGreatTrainRobbery.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "TheGreatTrainRobbery_555",
      "wikidataId": "Q470329"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/TheGreatTrainRobbery_555",
      "directVideo": "https://archive.org/download/TheGreatTrainRobbery_555/TheGreatTrainRobbery.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q470329",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Great_Train_Robbery_(1903_film)"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:43.078Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "un-chien-andalou",
    "title": {
      "en": "Un Chien Andalou"
    },
    "original_title": "Un Chien Andalou",
    "year": 1929,
    "decade": "1920s",
    "release_date": "1929-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q190575",
    "wikidata_url": "https://www.wikidata.org/wiki/Q190575",
    "wikidata_matched": true,
    "wikipedia_title": "Un Chien Andalou",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Un_Chien_Andalou"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "un-chien-andalou__1929-film__luis_bunuel",
    "ia_file_name": "Un Chien Andalou - (1929) - (1080p - x265).mp4",
    "ia_source_url": "https://archive.org/details/un-chien-andalou__1929-film__luis_bunuel",
    "ia_embed_url": "https://archive.org/embed/un-chien-andalou__1929-film__luis_bunuel",
    "ia_direct_file_url": "https://archive.org/download/un-chien-andalou__1929-film__luis_bunuel/Un%20Chien%20Andalou%20-%20(1929)%20-%20(1080p%20-%20x265).mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "un-chien-andalou__1929-film__luis_bunuel",
      "wikidataId": "Q190575"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/un-chien-andalou__1929-film__luis_bunuel",
      "directVideo": "https://archive.org/download/un-chien-andalou__1929-film__luis_bunuel/Un%20Chien%20Andalou%20-%20(1929)%20-%20(1080p%20-%20x265).mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q190575",
      "wikipedia": "https://en.wikipedia.org/wiki/Un_Chien_Andalou"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:46.401Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-jazz-singer",
    "title": {
      "en": "The Jazz Singer"
    },
    "original_title": "The Jazz Singer",
    "year": 1927,
    "decade": "1920s",
    "release_date": "1927-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "sound",
    "sound_label": "Sound",
    "sound_needs_verification": false,
    "wikidata_id": "Q465087",
    "wikidata_url": "https://www.wikidata.org/wiki/Q465087",
    "wikidata_matched": true,
    "wikipedia_title": "The Jazz Singer",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Jazz_Singer"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "jazzsinger_Title_1",
    "ia_file_name": "jazzsinger_Title_1.ia.mp4",
    "ia_source_url": "https://archive.org/details/jazzsinger_Title_1",
    "ia_embed_url": "https://archive.org/embed/jazzsinger_Title_1",
    "ia_direct_file_url": "https://archive.org/download/jazzsinger_Title_1/jazzsinger_Title_1.ia.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "jazzsinger_Title_1",
      "wikidataId": "Q465087"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/jazzsinger_Title_1",
      "directVideo": "https://archive.org/download/jazzsinger_Title_1/jazzsinger_Title_1.ia.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q465087",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Jazz_Singer"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:49.222Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "roundhay-garden-scene",
    "title": {
      "en": "Roundhay Garden Scene"
    },
    "original_title": "Roundhay Garden Scene",
    "year": 1888,
    "decade": "1880s",
    "release_date": "1888-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [
      "most_viewed"
    ],
    "sound_type": "silent",
    "sound_label": "Silent",
    "sound_needs_verification": false,
    "wikidata_id": "Q267176",
    "wikidata_url": "https://www.wikidata.org/wiki/Q267176",
    "wikidata_matched": true,
    "wikipedia_title": "Roundhay Garden Scene",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Roundhay_Garden_Scene"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Roundhay_Garden_Scene",
    "ia_file_name": "1888roundhaygardenscene1888mpg1.mp4",
    "ia_source_url": "https://archive.org/details/Roundhay_Garden_Scene",
    "ia_embed_url": "https://archive.org/embed/Roundhay_Garden_Scene",
    "ia_direct_file_url": "https://archive.org/download/Roundhay_Garden_Scene/1888roundhaygardenscene1888mpg1.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Roundhay_Garden_Scene",
      "wikidataId": "Q267176"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 40,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Roundhay_Garden_Scene",
      "directVideo": "https://archive.org/download/Roundhay_Garden_Scene/1888roundhaygardenscene1888mpg1.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q267176",
      "wikipedia": "https://en.wikipedia.org/wiki/Roundhay_Garden_Scene"
    },
    "match_confidence": "priority_title_year_p724",
    "match_notes": [
      "Discovered from priority title list using Wikidata Internet Archive ID."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:44:51.763Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "let-s-join-joanie",
    "title": {
      "en": "Let's Join Joanie"
    },
    "original_title": "Let's Join Joanie",
    "year": null,
    "decade": "unknown",
    "release_date": null,
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q6532459",
    "wikidata_url": "https://www.wikidata.org/wiki/Q6532459",
    "wikidata_matched": true,
    "wikipedia_title": "Let%27s Join Joanie",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Let%27s_Join_Joanie"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Lets_Join_Joanie",
    "ia_file_name": "Lets_Join_Joanie.ia.mp4",
    "ia_source_url": "https://archive.org/details/Lets_Join_Joanie",
    "ia_embed_url": "https://archive.org/embed/Lets_Join_Joanie",
    "ia_direct_file_url": "https://archive.org/download/Lets_Join_Joanie/Lets_Join_Joanie.ia.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Lets_Join_Joanie",
      "wikidataId": "Q6532459"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Lets_Join_Joanie",
      "directVideo": "https://archive.org/download/Lets_Join_Joanie/Lets_Join_Joanie.ia.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q6532459",
      "wikipedia": "https://en.wikipedia.org/wiki/Let%27s_Join_Joanie"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:36.977Z",
    "color_type": "unknown",
    "publication_date_precision": "unknown",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "zorro-s-fighting-legion",
    "title": {
      "en": "Zorro's Fighting Legion"
    },
    "original_title": "Zorro's Fighting Legion",
    "year": 1939,
    "decade": "1930s",
    "release_date": "1939-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2249192",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2249192",
    "wikidata_matched": true,
    "wikipedia_title": "Zorro%27s Fighting Legion",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Zorro%27s_Fighting_Legion"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "zorros_fighting_legion_chapter_1",
    "ia_file_name": "zfl1_512kb.mp4",
    "ia_source_url": "https://archive.org/details/zorros_fighting_legion_chapter_1",
    "ia_embed_url": "https://archive.org/embed/zorros_fighting_legion_chapter_1",
    "ia_direct_file_url": "https://archive.org/download/zorros_fighting_legion_chapter_1/zfl1_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "zorros_fighting_legion_chapter_1",
      "wikidataId": "Q2249192"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/zorros_fighting_legion_chapter_1",
      "directVideo": "https://archive.org/download/zorros_fighting_legion_chapter_1/zfl1_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2249192",
      "wikipedia": "https://en.wikipedia.org/wiki/Zorro%27s_Fighting_Legion"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:38.915Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "tarzan-the-tiger",
    "title": {
      "en": "Tarzan the Tiger"
    },
    "original_title": "Tarzan the Tiger",
    "year": 1929,
    "decade": "1920s",
    "release_date": "1929-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2783956",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2783956",
    "wikidata_matched": true,
    "wikipedia_title": "Tarzan the Tiger",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Tarzan_the_Tiger"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "PublicDomainTarzantheTiger",
    "ia_file_name": "TarzanTiger01_512kb.mp4",
    "ia_source_url": "https://archive.org/details/PublicDomainTarzantheTiger",
    "ia_embed_url": "https://archive.org/embed/PublicDomainTarzantheTiger",
    "ia_direct_file_url": "https://archive.org/download/PublicDomainTarzantheTiger/TarzanTiger01_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "PublicDomainTarzantheTiger",
      "wikidataId": "Q2783956"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/PublicDomainTarzantheTiger",
      "directVideo": "https://archive.org/download/PublicDomainTarzantheTiger/TarzanTiger01_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2783956",
      "wikipedia": "https://en.wikipedia.org/wiki/Tarzan_the_Tiger"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:40.496Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "radar-men-from-the-moon",
    "title": {
      "en": "Radar Men from the Moon"
    },
    "original_title": "Radar Men from the Moon",
    "year": 1952,
    "decade": "1950s",
    "release_date": "1952-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q4319279",
    "wikidata_url": "https://www.wikidata.org/wiki/Q4319279",
    "wikidata_matched": true,
    "wikipedia_title": "Radar Men from the Moon",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Radar_Men_from_the_Moon"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "RadarMenFromTheMoonE01MoonRocket",
    "ia_file_name": "Radar_Men_from_the_Moon_E01_-_Moon_Rocket.mp4",
    "ia_source_url": "https://archive.org/details/RadarMenFromTheMoonE01MoonRocket",
    "ia_embed_url": "https://archive.org/embed/RadarMenFromTheMoonE01MoonRocket",
    "ia_direct_file_url": "https://archive.org/download/RadarMenFromTheMoonE01MoonRocket/Radar_Men_from_the_Moon_E01_-_Moon_Rocket.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "RadarMenFromTheMoonE01MoonRocket",
      "wikidataId": "Q4319279"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/RadarMenFromTheMoonE01MoonRocket",
      "directVideo": "https://archive.org/download/RadarMenFromTheMoonE01MoonRocket/Radar_Men_from_the_Moon_E01_-_Moon_Rocket.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q4319279",
      "wikipedia": "https://en.wikipedia.org/wiki/Radar_Men_from_the_Moon"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:42.771Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "les-trois-mousquetaires",
    "title": {
      "en": "Les Trois Mousquetaires"
    },
    "original_title": "Les Trois Mousquetaires",
    "year": 1921,
    "decade": "1920s",
    "release_date": "1921-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q304351",
    "wikidata_url": "https://www.wikidata.org/wiki/Q304351",
    "wikidata_matched": true,
    "wikipedia_title": "Les Trois Mousquetaires",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Les_Trois_Mousquetaires"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "silent-the-three-musketeers",
    "ia_file_name": "The Three Musketeers.mp4",
    "ia_source_url": "https://archive.org/details/silent-the-three-musketeers",
    "ia_embed_url": "https://archive.org/embed/silent-the-three-musketeers",
    "ia_direct_file_url": "https://archive.org/download/silent-the-three-musketeers/The%20Three%20Musketeers.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "silent-the-three-musketeers",
      "wikidataId": "Q304351"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/silent-the-three-musketeers",
      "directVideo": "https://archive.org/download/silent-the-three-musketeers/The%20Three%20Musketeers.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q304351",
      "wikipedia": "https://en.wikipedia.org/wiki/Les_Trois_Mousquetaires"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:44.477Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "les-vampires",
    "title": {
      "en": "Les Vampires"
    },
    "original_title": "Les Vampires",
    "year": 1915,
    "decade": "1910s",
    "release_date": "1915-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q602998",
    "wikidata_url": "https://www.wikidata.org/wiki/Q602998",
    "wikidata_matched": true,
    "wikipedia_title": "Les Vampires",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Les_Vampires"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "LesVampires-Episode3",
    "ia_file_name": "Les.Vampires.1915.P03_512kb.mp4",
    "ia_source_url": "https://archive.org/details/LesVampires-Episode3",
    "ia_embed_url": "https://archive.org/embed/LesVampires-Episode3",
    "ia_direct_file_url": "https://archive.org/download/LesVampires-Episode3/Les.Vampires.1915.P03_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "LesVampires-Episode3",
      "wikidataId": "Q602998"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/LesVampires-Episode3",
      "directVideo": "https://archive.org/download/LesVampires-Episode3/Les.Vampires.1915.P03_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q602998",
      "wikipedia": "https://en.wikipedia.org/wiki/Les_Vampires"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:46.166Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "captain-america",
    "title": {
      "en": "Captain America"
    },
    "original_title": "Captain America",
    "year": 1944,
    "decade": "1940s",
    "release_date": "1944-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1421609",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1421609",
    "wikidata_matched": true,
    "wikipedia_title": "Captain America (serial)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Captain_America_(serial)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "CaptainAmericaSerialCh13-15",
    "ia_file_name": "CapAmerica13.mp4",
    "ia_source_url": "https://archive.org/details/CaptainAmericaSerialCh13-15",
    "ia_embed_url": "https://archive.org/embed/CaptainAmericaSerialCh13-15",
    "ia_direct_file_url": "https://archive.org/download/CaptainAmericaSerialCh13-15/CapAmerica13.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "CaptainAmericaSerialCh13-15",
      "wikidataId": "Q1421609"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/CaptainAmericaSerialCh13-15",
      "directVideo": "https://archive.org/download/CaptainAmericaSerialCh13-15/CapAmerica13.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1421609",
      "wikipedia": "https://en.wikipedia.org/wiki/Captain_America_(serial)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:51.134Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-perils-of-pauline",
    "title": {
      "en": "The Perils of Pauline"
    },
    "original_title": "The Perils of Pauline",
    "year": 1914,
    "decade": "1910s",
    "release_date": "1914-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2234803",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2234803",
    "wikidata_matched": true,
    "wikipedia_title": "The Perils of Pauline (1914 serial)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Perils_of_Pauline_(1914_serial)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "silent-the-perils-of-pauline",
    "ia_file_name": "The Perils of Pauline.mp4",
    "ia_source_url": "https://archive.org/details/silent-the-perils-of-pauline",
    "ia_embed_url": "https://archive.org/embed/silent-the-perils-of-pauline",
    "ia_direct_file_url": "https://archive.org/download/silent-the-perils-of-pauline/The%20Perils%20of%20Pauline.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "silent-the-perils-of-pauline",
      "wikidataId": "Q2234803"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/silent-the-perils-of-pauline",
      "directVideo": "https://archive.org/download/silent-the-perils-of-pauline/The%20Perils%20of%20Pauline.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2234803",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Perils_of_Pauline_(1914_serial)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:52.989Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-flame-of-love",
    "title": {
      "en": "The Flame of Love"
    },
    "original_title": "The Flame of Love",
    "year": 1930,
    "decade": "1930s",
    "release_date": "1930-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q18924398",
    "wikidata_url": "https://www.wikidata.org/wiki/Q18924398",
    "wikidata_matched": true,
    "wikipedia_title": "The Flame of Love",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Flame_of_Love"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "the-flame-of-love-1930-anna-may-wong",
    "ia_file_name": "The Flame of Love (1930) anna may wong.ia.mp4",
    "ia_source_url": "https://archive.org/details/the-flame-of-love-1930-anna-may-wong",
    "ia_embed_url": "https://archive.org/embed/the-flame-of-love-1930-anna-may-wong",
    "ia_direct_file_url": "https://archive.org/download/the-flame-of-love-1930-anna-may-wong/The%20Flame%20of%20Love%20(1930)%20anna%20may%20wong.ia.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "the-flame-of-love-1930-anna-may-wong",
      "wikidataId": "Q18924398"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/the-flame-of-love-1930-anna-may-wong",
      "directVideo": "https://archive.org/download/the-flame-of-love-1930-anna-may-wong/The%20Flame%20of%20Love%20(1930)%20anna%20may%20wong.ia.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q18924398",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Flame_of_Love"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:55.518Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "belladonna-of-sadness",
    "title": {
      "en": "Belladonna of Sadness"
    },
    "original_title": "Belladonna of Sadness",
    "year": 1973,
    "decade": "1970s",
    "release_date": "1973-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2088741",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2088741",
    "wikidata_matched": true,
    "wikipedia_title": "Belladonna of Sadness",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Belladonna_of_Sadness"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "belladonna_1973",
    "ia_file_name": "Belladonna of Sadness (1973).mp4",
    "ia_source_url": "https://archive.org/details/belladonna_1973",
    "ia_embed_url": "https://archive.org/embed/belladonna_1973",
    "ia_direct_file_url": "https://archive.org/download/belladonna_1973/Belladonna%20of%20Sadness%20(1973).mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "belladonna_1973",
      "wikidataId": "Q2088741"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/belladonna_1973",
      "directVideo": "https://archive.org/download/belladonna_1973/Belladonna%20of%20Sadness%20(1973).mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2088741",
      "wikipedia": "https://en.wikipedia.org/wiki/Belladonna_of_Sadness"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:16:57.666Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "fresh-hare",
    "title": {
      "en": "Fresh Hare"
    },
    "original_title": "Fresh Hare",
    "year": 1942,
    "decade": "1940s",
    "release_date": "1942-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q645510",
    "wikidata_url": "https://www.wikidata.org/wiki/Q645510",
    "wikidata_matched": true,
    "wikipedia_title": "Fresh Hare",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Fresh_Hare"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "FreshHare_201409",
    "ia_file_name": "FreshHare.mp4",
    "ia_source_url": "https://archive.org/details/FreshHare_201409",
    "ia_embed_url": "https://archive.org/embed/FreshHare_201409",
    "ia_direct_file_url": "https://archive.org/download/FreshHare_201409/FreshHare.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "FreshHare_201409",
      "wikidataId": "Q645510"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/FreshHare_201409",
      "directVideo": "https://archive.org/download/FreshHare_201409/FreshHare.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q645510",
      "wikipedia": "https://en.wikipedia.org/wiki/Fresh_Hare"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:06.450Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "well-just-you-wait",
    "title": {
      "en": "Well, Just You Wait!"
    },
    "original_title": "Well, Just You Wait!",
    "year": 1969,
    "decade": "1960s",
    "release_date": "1969-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q333637",
    "wikidata_url": "https://www.wikidata.org/wiki/Q333637",
    "wikidata_matched": true,
    "wikipedia_title": "Well, Just You Wait!",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Well,_Just_You_Wait!"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "nu-pogodi-complete",
    "ia_file_name": "Extras/Episode 0.mp4",
    "ia_source_url": "https://archive.org/details/nu-pogodi-complete",
    "ia_embed_url": "https://archive.org/embed/nu-pogodi-complete",
    "ia_direct_file_url": "https://archive.org/download/nu-pogodi-complete/Extras%2FEpisode%200.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "nu-pogodi-complete",
      "wikidataId": "Q333637"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/nu-pogodi-complete",
      "directVideo": "https://archive.org/download/nu-pogodi-complete/Extras%2FEpisode%200.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q333637",
      "wikipedia": "https://en.wikipedia.org/wiki/Well,_Just_You_Wait!"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:23.290Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "elephants-dream",
    "title": {
      "en": "Elephants Dream"
    },
    "original_title": "Elephants Dream",
    "year": 2006,
    "decade": "2000s",
    "release_date": "2006-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q825197",
    "wikidata_url": "https://www.wikidata.org/wiki/Q825197",
    "wikidata_matched": true,
    "wikipedia_title": "Elephants Dream",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Elephants_Dream"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "ElephantsDream",
    "ia_file_name": "ed_1024.mp4",
    "ia_source_url": "https://archive.org/details/ElephantsDream",
    "ia_embed_url": "https://archive.org/embed/ElephantsDream",
    "ia_direct_file_url": "https://archive.org/download/ElephantsDream/ed_1024.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "ElephantsDream",
      "wikidataId": "Q825197"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/ElephantsDream",
      "directVideo": "https://archive.org/download/ElephantsDream/ed_1024.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q825197",
      "wikipedia": "https://en.wikipedia.org/wiki/Elephants_Dream"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:25.101Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "der-fuehrer-s-face",
    "title": {
      "en": "Der Fuehrer's Face"
    },
    "original_title": "Der Fuehrer's Face",
    "year": 1943,
    "decade": "1940s",
    "release_date": "1943-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1133887",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1133887",
    "wikidata_matched": true,
    "wikipedia_title": "Der Fuehrer%27s Face",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Der_Fuehrer%27s_Face"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "DerFuehrersFace",
    "ia_file_name": "Wdp-1943BannedCartoons-DonaldDuck-DerFuehrersFace.mp4",
    "ia_source_url": "https://archive.org/details/DerFuehrersFace",
    "ia_embed_url": "https://archive.org/embed/DerFuehrersFace",
    "ia_direct_file_url": "https://archive.org/download/DerFuehrersFace/Wdp-1943BannedCartoons-DonaldDuck-DerFuehrersFace.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "DerFuehrersFace",
      "wikidataId": "Q1133887"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/DerFuehrersFace",
      "directVideo": "https://archive.org/download/DerFuehrersFace/Wdp-1943BannedCartoons-DonaldDuck-DerFuehrersFace.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1133887",
      "wikipedia": "https://en.wikipedia.org/wiki/Der_Fuehrer%27s_Face"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:26.680Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "gumbasia",
    "title": {
      "en": "Gumbasia"
    },
    "original_title": "Gumbasia",
    "year": 1955,
    "decade": "1950s",
    "release_date": "1955-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q3235270",
    "wikidata_url": "https://www.wikidata.org/wiki/Q3235270",
    "wikidata_matched": true,
    "wikipedia_title": "Gumbasia",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Gumbasia"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Gumbasia",
    "ia_file_name": "Gumbasia_512kb.mp4",
    "ia_source_url": "https://archive.org/details/Gumbasia",
    "ia_embed_url": "https://archive.org/embed/Gumbasia",
    "ia_direct_file_url": "https://archive.org/download/Gumbasia/Gumbasia_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Gumbasia",
      "wikidataId": "Q3235270"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Gumbasia",
      "directVideo": "https://archive.org/download/Gumbasia/Gumbasia_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q3235270",
      "wikipedia": "https://en.wikipedia.org/wiki/Gumbasia"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:28.399Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-mad-doctor",
    "title": {
      "en": "The Mad Doctor"
    },
    "original_title": "The Mad Doctor",
    "year": 1933,
    "decade": "1930s",
    "release_date": "1933-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1136500",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1136500",
    "wikidata_matched": true,
    "wikipedia_title": "The Mad Doctor (1933 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Mad_Doctor_(1933_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse",
    "ia_file_name": "Mickey Mouse - The Mad Doctor - 1933.mp4",
    "ia_source_url": "https://archive.org/details/BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse",
    "ia_embed_url": "https://archive.org/embed/BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse",
    "ia_direct_file_url": "https://archive.org/download/BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse/Mickey%20Mouse%20-%20The%20Mad%20Doctor%20-%201933.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse",
      "wikidataId": "Q1136500"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse",
      "directVideo": "https://archive.org/download/BillSpragueCollection-THEMADDOCTOR-A1933PublicDomainMickeyMouse/Mickey%20Mouse%20-%20The%20Mad%20Doctor%20-%201933.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1136500",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Mad_Doctor_(1933_film)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:30.281Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "education-for-death",
    "title": {
      "en": "Education for Death"
    },
    "original_title": "Education for Death",
    "year": 1943,
    "decade": "1940s",
    "release_date": "1943-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1291269",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1291269",
    "wikidata_matched": true,
    "wikipedia_title": "Education for Death",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Education_for_Death"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "EducationForDeathTheMakingOfTheNazi",
    "ia_file_name": "EducationForDeathTheMakingOfTheNazi.mp4",
    "ia_source_url": "https://archive.org/details/EducationForDeathTheMakingOfTheNazi",
    "ia_embed_url": "https://archive.org/embed/EducationForDeathTheMakingOfTheNazi",
    "ia_direct_file_url": "https://archive.org/download/EducationForDeathTheMakingOfTheNazi/EducationForDeathTheMakingOfTheNazi.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "EducationForDeathTheMakingOfTheNazi",
      "wikidataId": "Q1291269"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/EducationForDeathTheMakingOfTheNazi",
      "directVideo": "https://archive.org/download/EducationForDeathTheMakingOfTheNazi/EducationForDeathTheMakingOfTheNazi.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1291269",
      "wikipedia": "https://en.wikipedia.org/wiki/Education_for_Death"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:31.682Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "emak-bakia",
    "title": {
      "en": "Emak-Bakia"
    },
    "original_title": "Emak-Bakia",
    "year": 1926,
    "decade": "1920s",
    "release_date": "1926-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1334558",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1334558",
    "wikidata_matched": true,
    "wikipedia_title": "Emak Bakia",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Emak_Bakia"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "man-ray-emak-bakia-1927",
    "ia_file_name": "Man-Ray_Emak-Bakia_1927.mp4",
    "ia_source_url": "https://archive.org/details/man-ray-emak-bakia-1927",
    "ia_embed_url": "https://archive.org/embed/man-ray-emak-bakia-1927",
    "ia_direct_file_url": "https://archive.org/download/man-ray-emak-bakia-1927/Man-Ray_Emak-Bakia_1927.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "man-ray-emak-bakia-1927",
      "wikidataId": "Q1334558"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/man-ray-emak-bakia-1927",
      "directVideo": "https://archive.org/download/man-ray-emak-bakia-1927/Man-Ray_Emak-Bakia_1927.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1334558",
      "wikipedia": "https://en.wikipedia.org/wiki/Emak_Bakia"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:33.477Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "flowers-and-trees",
    "title": {
      "en": "Flowers and Trees"
    },
    "original_title": "Flowers and Trees",
    "year": 1932,
    "decade": "1930s",
    "release_date": "1932-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1458430",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1458430",
    "wikidata_matched": true,
    "wikipedia_title": "Flowers and Trees",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Flowers_and_Trees"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "flowers-and-trees-1932-restored",
    "ia_file_name": "Flowers and Trees.ia.mp4",
    "ia_source_url": "https://archive.org/details/flowers-and-trees-1932-restored",
    "ia_embed_url": "https://archive.org/embed/flowers-and-trees-1932-restored",
    "ia_direct_file_url": "https://archive.org/download/flowers-and-trees-1932-restored/Flowers%20and%20Trees.ia.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "flowers-and-trees-1932-restored",
      "wikidataId": "Q1458430"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/flowers-and-trees-1932-restored",
      "directVideo": "https://archive.org/download/flowers-and-trees-1932-restored/Flowers%20and%20Trees.ia.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1458430",
      "wikipedia": "https://en.wikipedia.org/wiki/Flowers_and_Trees"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:35.175Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "superman-the-mad-scientist",
    "title": {
      "en": "Superman: The Mad Scientist"
    },
    "original_title": "Superman: The Mad Scientist",
    "year": 1941,
    "decade": "1940s",
    "release_date": "1941-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1604699",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1604699",
    "wikidata_matched": true,
    "wikipedia_title": "Superman (1941 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Superman_(1941_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "superman_1941",
    "ia_file_name": "superman_1941_512kb.mp4",
    "ia_source_url": "https://archive.org/details/superman_1941",
    "ia_embed_url": "https://archive.org/embed/superman_1941",
    "ia_direct_file_url": "https://archive.org/download/superman_1941/superman_1941_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "superman_1941",
      "wikidataId": "Q1604699"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/superman_1941",
      "directVideo": "https://archive.org/download/superman_1941/superman_1941_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1604699",
      "wikipedia": "https://en.wikipedia.org/wiki/Superman_(1941_film)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:36.579Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-merry-old-soul",
    "title": {
      "en": "The Merry Old Soul"
    },
    "original_title": "The Merry Old Soul",
    "year": 1933,
    "decade": "1930s",
    "release_date": "1933-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2412800",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2412800",
    "wikidata_matched": true,
    "wikipedia_title": "The Merry Old Soul",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Merry_Old_Soul"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "OswaldTheLuckyRabbitInAMerryOldSoul",
    "ia_file_name": "oswald_the_lucky_rabbit_80_merry_old_soul_DVDRip.XviD-moonsong.sharethefiles.com.mp4",
    "ia_source_url": "https://archive.org/details/OswaldTheLuckyRabbitInAMerryOldSoul",
    "ia_embed_url": "https://archive.org/embed/OswaldTheLuckyRabbitInAMerryOldSoul",
    "ia_direct_file_url": "https://archive.org/download/OswaldTheLuckyRabbitInAMerryOldSoul/oswald_the_lucky_rabbit_80_merry_old_soul_DVDRip.XviD-moonsong.sharethefiles.com.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "OswaldTheLuckyRabbitInAMerryOldSoul",
      "wikidataId": "Q2412800"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/OswaldTheLuckyRabbitInAMerryOldSoul",
      "directVideo": "https://archive.org/download/OswaldTheLuckyRabbitInAMerryOldSoul/oswald_the_lucky_rabbit_80_merry_old_soul_DVDRip.XviD-moonsong.sharethefiles.com.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2412800",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Merry_Old_Soul"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:43.644Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "red-hot-riding-hood",
    "title": {
      "en": "Red Hot Riding Hood"
    },
    "original_title": "Red Hot Riding Hood",
    "year": 1943,
    "decade": "1940s",
    "release_date": "1943-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2659358",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2659358",
    "wikidata_matched": true,
    "wikipedia_title": "Red Hot Riding Hood",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Red_Hot_Riding_Hood"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "red-hot-riding-hood-1943_202109",
    "ia_file_name": "Red Hot Riding Hood (1943).mp4",
    "ia_source_url": "https://archive.org/details/red-hot-riding-hood-1943_202109",
    "ia_embed_url": "https://archive.org/embed/red-hot-riding-hood-1943_202109",
    "ia_direct_file_url": "https://archive.org/download/red-hot-riding-hood-1943_202109/Red%20Hot%20Riding%20Hood%20(1943).mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "red-hot-riding-hood-1943_202109",
      "wikidataId": "Q2659358"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/red-hot-riding-hood-1943_202109",
      "directVideo": "https://archive.org/download/red-hot-riding-hood-1943_202109/Red%20Hot%20Riding%20Hood%20(1943).mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2659358",
      "wikipedia": "https://en.wikipedia.org/wiki/Red_Hot_Riding_Hood"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:47.243Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "all-this-and-rabbit-stew",
    "title": {
      "en": "All This and Rabbit Stew"
    },
    "original_title": "All This and Rabbit Stew",
    "year": 1941,
    "decade": "1940s",
    "release_date": "1941-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2837539",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2837539",
    "wikidata_matched": true,
    "wikipedia_title": "All This and Rabbit Stew",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/All_This_and_Rabbit_Stew"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "bugs-bunny-all-this-and-rabbit-stew",
    "ia_file_name": "BUGS BUNNY - ALL THIS AND RABBIT STEW-CgNjXeU5OTk.mp4",
    "ia_source_url": "https://archive.org/details/bugs-bunny-all-this-and-rabbit-stew",
    "ia_embed_url": "https://archive.org/embed/bugs-bunny-all-this-and-rabbit-stew",
    "ia_direct_file_url": "https://archive.org/download/bugs-bunny-all-this-and-rabbit-stew/BUGS%20BUNNY%20-%20ALL%20THIS%20AND%20RABBIT%20STEW-CgNjXeU5OTk.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "bugs-bunny-all-this-and-rabbit-stew",
      "wikidataId": "Q2837539"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/bugs-bunny-all-this-and-rabbit-stew",
      "directVideo": "https://archive.org/download/bugs-bunny-all-this-and-rabbit-stew/BUGS%20BUNNY%20-%20ALL%20THIS%20AND%20RABBIT%20STEW-CgNjXeU5OTk.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2837539",
      "wikipedia": "https://en.wikipedia.org/wiki/All_This_and_Rabbit_Stew"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:48.638Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-glass-harmonica",
    "title": {
      "en": "The Glass Harmonica"
    },
    "original_title": "The Glass Harmonica",
    "year": 1968,
    "decade": "1960s",
    "release_date": "1968-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q3124959",
    "wikidata_url": "https://www.wikidata.org/wiki/Q3124959",
    "wikidata_matched": true,
    "wikipedia_title": "The Glass Harmonica (film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Glass_Harmonica_(film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "glass-harmonica-russian-animation",
    "ia_file_name": "Glass Harmonica (Russian Animation).mp4",
    "ia_source_url": "https://archive.org/details/glass-harmonica-russian-animation",
    "ia_embed_url": "https://archive.org/embed/glass-harmonica-russian-animation",
    "ia_direct_file_url": "https://archive.org/download/glass-harmonica-russian-animation/Glass%20Harmonica%20(Russian%20Animation).mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "glass-harmonica-russian-animation",
      "wikidataId": "Q3124959"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/glass-harmonica-russian-animation",
      "directVideo": "https://archive.org/download/glass-harmonica-russian-animation/Glass%20Harmonica%20(Russian%20Animation).mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q3124959",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Glass_Harmonica_(film)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:51.659Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-big-bad-wolf",
    "title": {
      "en": "The Big Bad Wolf"
    },
    "original_title": "The Big Bad Wolf",
    "year": 1934,
    "decade": "1930s",
    "release_date": "1934-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q3223279",
    "wikidata_url": "https://www.wikidata.org/wiki/Q3223279",
    "wikidata_matched": true,
    "wikipedia_title": "The Big Bad Wolf (1934 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Big_Bad_Wolf_(1934_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "the_big_bad_wolf",
    "ia_file_name": "the_big_bad_wolf_512kb.mp4",
    "ia_source_url": "https://archive.org/details/the_big_bad_wolf",
    "ia_embed_url": "https://archive.org/embed/the_big_bad_wolf",
    "ia_direct_file_url": "https://archive.org/download/the_big_bad_wolf/the_big_bad_wolf_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "the_big_bad_wolf",
      "wikidataId": "Q3223279"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/the_big_bad_wolf",
      "directVideo": "https://archive.org/download/the_big_bad_wolf/the_big_bad_wolf_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q3223279",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Big_Bad_Wolf_(1934_film)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:53.114Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "santa-and-the-three-bears",
    "title": {
      "en": "Santa and the Three Bears"
    },
    "original_title": "Santa and the Three Bears",
    "year": 1970,
    "decade": "1970s",
    "release_date": "1970-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q3894926",
    "wikidata_url": "https://www.wikidata.org/wiki/Q3894926",
    "wikidata_matched": true,
    "wikipedia_title": "Santa and the Three Bears",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Santa_and_the_Three_Bears"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "SantaandtheThreeBears",
    "ia_file_name": "SantaandtheThreeBears.mp4",
    "ia_source_url": "https://archive.org/details/SantaandtheThreeBears",
    "ia_embed_url": "https://archive.org/embed/SantaandtheThreeBears",
    "ia_direct_file_url": "https://archive.org/download/SantaandtheThreeBears/SantaandtheThreeBears.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "SantaandtheThreeBears",
      "wikidataId": "Q3894926"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/SantaandtheThreeBears",
      "directVideo": "https://archive.org/download/SantaandtheThreeBears/SantaandtheThreeBears.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q3894926",
      "wikipedia": "https://en.wikipedia.org/wiki/Santa_and_the_Three_Bears"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:54.852Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "pigs-in-a-polka",
    "title": {
      "en": "Pigs in a Polka"
    },
    "original_title": "Pigs in a Polka",
    "year": 1943,
    "decade": "1940s",
    "release_date": "1943-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1789631",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1789631",
    "wikidata_matched": true,
    "wikipedia_title": "Pigs in a Polka",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Pigs_in_a_Polka"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Cartoontheater1930sAnd1950s1",
    "ia_file_name": "OldMacdonaldHadAFarm1946.mp4",
    "ia_source_url": "https://archive.org/details/Cartoontheater1930sAnd1950s1",
    "ia_embed_url": "https://archive.org/embed/Cartoontheater1930sAnd1950s1",
    "ia_direct_file_url": "https://archive.org/download/Cartoontheater1930sAnd1950s1/OldMacdonaldHadAFarm1946.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Cartoontheater1930sAnd1950s1",
      "wikidataId": "Q1789631"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Cartoontheater1930sAnd1950s1",
      "directVideo": "https://archive.org/download/Cartoontheater1930sAnd1950s1/OldMacdonaldHadAFarm1946.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1789631",
      "wikipedia": "https://en.wikipedia.org/wiki/Pigs_in_a_Polka"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:57.889Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "popeye-the-sailor-meets-sindbad-the-sailor",
    "title": {
      "en": "Popeye the Sailor Meets Sindbad the Sailor"
    },
    "original_title": "Popeye the Sailor Meets Sindbad the Sailor",
    "year": 1936,
    "decade": "1930s",
    "release_date": "1936-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1857702",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1857702",
    "wikidata_matched": true,
    "wikipedia_title": "Popeye the Sailor Meets Sindbad the Sailor",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Popeye_the_Sailor_Meets_Sindbad_the_Sailor"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "Popeye_meetsSinbadtheSailor",
    "ia_file_name": "Popeye_meetsSinbadtheSailor_512kb.mp4",
    "ia_source_url": "https://archive.org/details/Popeye_meetsSinbadtheSailor",
    "ia_embed_url": "https://archive.org/embed/Popeye_meetsSinbadtheSailor",
    "ia_direct_file_url": "https://archive.org/download/Popeye_meetsSinbadtheSailor/Popeye_meetsSinbadtheSailor_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "Popeye_meetsSinbadtheSailor",
      "wikidataId": "Q1857702"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/Popeye_meetsSinbadtheSailor",
      "directVideo": "https://archive.org/download/Popeye_meetsSinbadtheSailor/Popeye_meetsSinbadtheSailor_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1857702",
      "wikipedia": "https://en.wikipedia.org/wiki/Popeye_the_Sailor_Meets_Sindbad_the_Sailor"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:17:59.513Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "the-spirit-of-43",
    "title": {
      "en": "The Spirit of '43"
    },
    "original_title": "The Spirit of '43",
    "year": 1943,
    "decade": "1940s",
    "release_date": "1943-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q1992011",
    "wikidata_url": "https://www.wikidata.org/wiki/Q1992011",
    "wikidata_matched": true,
    "wikipedia_title": "The Spirit of %2743",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/The_Spirit_of_%2743"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "TheSpiritOf43_56",
    "ia_file_name": "The_Spirit_of__43_512kb.mp4",
    "ia_source_url": "https://archive.org/details/TheSpiritOf43_56",
    "ia_embed_url": "https://archive.org/embed/TheSpiritOf43_56",
    "ia_direct_file_url": "https://archive.org/download/TheSpiritOf43_56/The_Spirit_of__43_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "TheSpiritOf43_56",
      "wikidataId": "Q1992011"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/TheSpiritOf43_56",
      "directVideo": "https://archive.org/download/TheSpiritOf43_56/The_Spirit_of__43_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q1992011",
      "wikipedia": "https://en.wikipedia.org/wiki/The_Spirit_of_%2743"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:18:00.988Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  },
  {
    "slug": "snow-white",
    "title": {
      "en": "Snow White"
    },
    "original_title": "Snow White",
    "year": 1933,
    "decade": "1930s",
    "release_date": "1933-01-01",
    "duration_minutes": null,
    "description": {},
    "editorial_categories": [],
    "sound_type": "unknown",
    "sound_label": "Sound status unknown",
    "sound_needs_verification": true,
    "wikidata_id": "Q2010734",
    "wikidata_url": "https://www.wikidata.org/wiki/Q2010734",
    "wikidata_matched": true,
    "wikipedia_title": "Snow-White (1933 film)",
    "wikipedia_urls": {
      "en": "https://en.wikipedia.org/wiki/Snow-White_(1933_film)"
    },
    "wikipedia_extracts": {},
    "wikipedia_matched": true,
    "commons_image_url": null,
    "commons_poster_url": null,
    "commons_file_page_url": null,
    "commons_license_label": null,
    "commons_attribution": null,
    "commons_matched": false,
    "ia_item_id": "bb_snow_white",
    "ia_file_name": "bb_snow_white_512kb.mp4",
    "ia_source_url": "https://archive.org/details/bb_snow_white",
    "ia_embed_url": "https://archive.org/embed/bb_snow_white",
    "ia_direct_file_url": "https://archive.org/download/bb_snow_white/bb_snow_white_512kb.mp4",
    "ia_thumbnail_url": null,
    "ia_format": "mp4",
    "metadata_genres": [],
    "metadata_languages": [],
    "metadata_countries": [],
    "metadata_directors": [],
    "metadata_cast": [],
    "people_directors": [],
    "people_cast": [],
    "credits": {},
    "media_assets": {},
    "external_ids": {
      "internetArchiveId": "bb_snow_white",
      "wikidataId": "Q2010734"
    },
    "playable": true,
    "playback_source": "internet_archive",
    "rights_status": "claimed_public_domain",
    "rights_label": "Claimed public domain",
    "rights_source": "internet_archive",
    "rights_note": "Rights status derived from source metadata and has not been independently verified by this project.",
    "rights_needs_manual_review": true,
    "rights_evidence": {},
    "reuse_guidance": {
      "warning": "Check the original source before reuse."
    },
    "has_video": true,
    "has_wikidata": true,
    "has_wikipedia_extract": false,
    "has_image": false,
    "has_rights_claim": true,
    "completeness_score": 35,
    "quality_warnings": [
      "Needs Wikipedia extract",
      "Needs poster or image",
      "Rights status requires manual review"
    ],
    "source_links": {
      "internetArchive": "https://archive.org/details/bb_snow_white",
      "directVideo": "https://archive.org/download/bb_snow_white/bb_snow_white_512kb.mp4",
      "wikidata": "https://www.wikidata.org/wiki/Q2010734",
      "wikipedia": "https://en.wikipedia.org/wiki/Snow-White_(1933_film)"
    },
    "match_confidence": "wikidata_p724",
    "match_notes": [
      "Discovered from Wikidata Internet Archive ID property."
    ],
    "enrichment_status": "raw",
    "last_enriched_at": "2026-05-03T22:18:02.899Z",
    "color_type": "unknown",
    "publication_date_precision": "year",
    "production_companies": [],
    "distribution_companies": [],
    "based_on": [],
    "filming_locations": [],
    "narrative_locations": []
  }
] satisfies FilmRow[];

export const seedRows = combinedSeedRows;
export const enrichedSeedRows = combinedSeedRows;
