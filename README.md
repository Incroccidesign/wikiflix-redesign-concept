# WikiFlix Redesign Concept

This is an unofficial redesign concept inspired by WikiFlix. It is not affiliated with or endorsed by WikiFlix, Wikimedia Foundation, Internet Archive or any other referenced platform.

This README is meant as a **codebase orientation guide** for the next developer. It focuses on how the repository is organized and where to intervene, not on hosting or deployment.

## What this repo contains

- a Next.js App Router frontend
- a derived runtime catalogue in `data/wikistream/`
- homepage, search, filters, thematic paths, film detail pages, and the `Add films` workflow
- local editorial and visual curation for thematic cards and navigation thumbnails

## Codebase map

### `app/`

Route entry points and page composition.

- `app/page.tsx`
  - homepage entry
- `app/film/[slug]/page.tsx`
  - film detail page
- `app/add-films/page.tsx`
  - `Add films` page
- `app/about/page.tsx`
  - About page
- `app/api/catalogue/*`
  - targeted catalogue APIs used by filters and runtime lookup
- `app/api/wikistream/search/route.ts`
  - live search bridge

### `components/`

Main UI building blocks.

- `components/Catalogue.tsx`
  - homepage state, filters, thematic sections, editorial ordering
- `components/CatalogueCarousels.tsx`
  - carousel and thematic card renderers
- `components/FilmCard.tsx`
  - catalogue card UI
- `components/FilmPlayer.tsx`
  - player logic and source switching
- `components/AddFilmsWorkspace.tsx`
  - main `Add films` interface
- `components/HeaderNav.tsx`
  - navigation shell
- `components/Footer.tsx`
  - footer shell

### `lib/`

Data loading, mapping, configuration and transformation logic.

- `lib/films.ts`
  - main entry point for loading catalogue films and film detail
- `lib/generated-runtime.ts`
  - reads and writes the generated runtime catalogue files
- `lib/catalogue-config.ts`
  - curated homepage logic, thematic mappings, navigation image maps
- `lib/wikistream-client.ts`
  - live upstream access helpers
- `lib/wikistream-mappers.ts`
  - maps upstream data into normalized film records
- `lib/filters.ts`
  - local search/filter matching logic
- `lib/types.ts`
  - shared normalized data types

### `data/`

Committed runtime and supporting data artifacts.

- `data/wikistream/`
  - primary derived catalogue layer used by the app
- `data/local-cover-overrides.json`
  - local cover overrides when present
- other files in `data/`
  - enrichment and matching support material

### `public/`

Static assets used directly by the UI.

- `public/navigation/decades/`
- `public/navigation/places/`
- `public/navigation/movements/`
  - thematic image cards
- `public/posters/`
  - local poster assets

### `scripts/`

One-off and maintenance scripts.

- `scripts/build-wikistream-runtime-data.ts`
  - rebuilds the derived runtime catalogue
- enrichment/import scripts
  - support data maintenance work

## The runtime catalogue layer

The app is organized around a derived catalogue layer stored in:

- `data/wikistream/homepage-sections.json`
- `data/wikistream/filter-index.json`
- `data/wikistream/filter-lookup.json`
- `data/wikistream/catalogue-lite/*.json`
- `data/wikistream/manifest.json`

These files matter because they sit between the UI and the heavier upstream WikiStream structures.

If a developer needs to change how catalogue data is shaped, the files to read first are:

- `lib/generated-runtime.ts`
- `lib/films.ts`
- `scripts/build-wikistream-runtime-data.ts`
- `lib/wikistream-client.ts`
- `lib/wikistream-mappers.ts`

## Where to intervene for common tasks

### Homepage structure or carousel order

Read first:

- `components/Catalogue.tsx`
- `components/CatalogueCarousels.tsx`
- `lib/catalogue-config.ts`

This is where:

- section ordering
- editorial selections
- thematic card membership
- homepage filter orchestration

are managed.

### Search and filters

Read first:

- `components/Catalogue.tsx`
- `lib/filters.ts`
- `app/api/catalogue/filter/route.ts`
- `data/wikistream/filter-index.json`
- `data/wikistream/filter-lookup.json`

### Film detail page

Read first:

- `app/film/[slug]/page.tsx`
- `components/FilmPlayer.tsx`
- `lib/films.ts`
- `lib/wikistream-mappers.ts`

This area is more sensitive than most because it combines:

- responsive layout
- source switching
- metadata hierarchy
- live/detail enrichment

### Add films workflow

Read first:

- `app/add-films/page.tsx`
- `components/AddFilmsWorkspace.tsx`
- `lib/add-films-workflow.ts`
- `lib/source-link-parser.ts`

### Thematic thumbnails

Read first:

- `lib/catalogue-config.ts`
- `components/Catalogue.tsx`
- `public/navigation/...`

## Thumbnail source workflow

`Thumbnail_Verticale/` is the working folder for source assets used to build thematic card images.

Important file:

- `Thumbnail_Verticale/Thumbnail _Thematic_Cards.psd`

This PSD should be treated as the editable master for the thematic card mask/layout.

Recommended workflow:

1. edit or export the new image from the PSD
2. place the exported image in `Thumbnail_Verticale/`
3. move the final asset into the correct `public/navigation/...` folder
4. update the mapping in `lib/catalogue-config.ts`
5. if the section is manually ordered, verify `components/Catalogue.tsx`

## Files worth reading first

- `app/page.tsx`
- `components/Catalogue.tsx`
- `components/CatalogueCarousels.tsx`
- `app/film/[slug]/page.tsx`
- `components/FilmPlayer.tsx`
- `app/add-films/page.tsx`
- `components/AddFilmsWorkspace.tsx`
- `lib/films.ts`
- `lib/generated-runtime.ts`
- `lib/catalogue-config.ts`

## Local-only noise

These paths are local artifacts and should not be treated as source:

- `.next/`
- `.cache/`
- `*.log`
- `reports/`
- `exports/`

## Keep these on purpose

These should not be removed casually:

- `data/wikistream/`
- `public/navigation/`
- `Thumbnail_Verticale/Thumbnail _Thematic_Cards.psd`
- `lib/generated-runtime.ts`
- `scripts/build-wikistream-runtime-data.ts`

They are part of the actual working structure of the project now.
