# Developer Handoff

This is a short guide for the next developer working in the repo.

It is intentionally focused on **where to intervene in the codebase**, not on hosting or deployment.

## First things to read

1. `README.md`
2. `IMPLEMENTATION-NOTES.md`
3. `lib/generated-runtime.ts`
4. `scripts/build-wikistream-runtime-data.ts`
5. `components/Catalogue.tsx`
6. `app/film/[slug]/page.tsx`

## Core structure to understand

### Homepage and thematic sections

Primary files:

- `components/Catalogue.tsx`
- `components/CatalogueCarousels.tsx`
- `lib/catalogue-config.ts`

This is where you change:

- homepage section order
- thematic card ordering
- curated collections
- thematic card image behavior
- filter orchestration on the homepage

### Catalogue data layer

Primary files:

- `lib/films.ts`
- `lib/generated-runtime.ts`
- `lib/wikistream-client.ts`
- `lib/wikistream-mappers.ts`
- `scripts/build-wikistream-runtime-data.ts`

This is where you change:

- how catalogue data is loaded
- how upstream data is normalized
- how the runtime catalogue is generated
- how shard-based data is read

### Search and filters

Primary files:

- `components/Catalogue.tsx`
- `lib/filters.ts`
- `app/api/catalogue/filter/route.ts`
- `data/wikistream/filter-index.json`
- `data/wikistream/filter-lookup.json`

### Film detail page

Primary files:

- `app/film/[slug]/page.tsx`
- `components/FilmPlayer.tsx`
- `lib/films.ts`

This area should be handled carefully because it mixes:

- responsive layout
- source switching
- metadata display
- detail enrichment

### Add films workflow

Primary files:

- `app/add-films/page.tsx`
- `components/AddFilmsWorkspace.tsx`
- `lib/add-films-workflow.ts`
- `lib/source-link-parser.ts`

## Derived runtime catalogue

The frontend uses the derived catalogue layer in:

- `data/wikistream/homepage-sections.json`
- `data/wikistream/filter-index.json`
- `data/wikistream/filter-lookup.json`
- `data/wikistream/catalogue-lite/*.json`
- `data/wikistream/manifest.json`

If you need to change how this layer is shaped, start from:

- `scripts/build-wikistream-runtime-data.ts`
- `lib/generated-runtime.ts`

If you need to refresh it from the current upstream data:

```bash
npm run catalogue:derive
```

Then review the generated changes before committing.

## Thematic image workflow

Working folder:

- `Thumbnail_Verticale/`

Editable source:

- `Thumbnail_Verticale/Thumbnail _Thematic_Cards.psd`

Workflow:

1. edit/export from the PSD
2. move final assets into `public/navigation/...`
3. update mappings in `lib/catalogue-config.ts`
4. if ordering is curated, verify `components/Catalogue.tsx`

## Areas to touch carefully

### Mobile film page

This was one of the most fragile parts during development.

Be careful when editing:

- `components/FilmPlayer.tsx`
- `app/film/[slug]/page.tsx`

Especially around:

- source selectors
- mobile source carousel behavior
- responsive width/layout

### Thematic cards

`Across Time`, `Across Places`, and `Movements` are partly curated and partly data-driven.

Do not assume they map one-to-one to a native upstream homepage model.

### Search and targeted filters

The current strategy is designed to avoid loading the whole catalogue too early.

Keep the separation:

- `filter-index.json` for UI options
- `filter-lookup.json` for targeted lookup
- shard reads only when actual record resolution is needed

## Safe local cleanup

Usually safe to delete locally:

- `.next/`
- `.cache/`
- `*.log`
- `reports/`
- `exports/`

Do not delete casually:

- `data/wikistream/`
- `public/navigation/`
- `Thumbnail_Verticale/Thumbnail _Thematic_Cards.psd`
