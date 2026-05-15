# WikiFlix Implementation Notes

This file is the technical handoff for the current state of the project.

It is meant for the next developer who needs to understand:

- what is stable
- what is intentionally local/editorial
- what should be refreshed carefully
- what still deserves caution

## Current architectural direction

The project now works best as a **frontend demo with a committed derived runtime catalogue**.

That means:

- the checked-in files under `data/wikistream/` are the main deploy-time data source
- live WikiStream requests are still supported, but they should be treated as refresh/enrichment paths
- the UI should not be re-coupled to the large remote `all.json` dump during normal rendering

This is the most important implementation decision currently in the repo.

## Stable runtime layer

The runtime layer is built from:

- `data/wikistream/homepage-sections.json`
- `data/wikistream/filter-index.json`
- `data/wikistream/filter-lookup.json`
- `data/wikistream/catalogue-lite/*.json`
- `data/wikistream/manifest.json`

These files are written by:

- `scripts/build-wikistream-runtime-data.ts`

and read by:

- `lib/generated-runtime.ts`
- `lib/films.ts`
- homepage and targeted catalogue APIs

### Why this matters

This split was introduced because the direct live use of `all.json` was too slow and too fragile for the current frontend structure.

The current setup gives:

- faster homepage loads
- predictable filter behavior
- a cleaner separation between UI code and upstream data shaping
- less dependence on Toolforge responsiveness during normal navigation

## Key files to read first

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
- `lib/wikistream-client.ts`

## What is genuinely production-facing

These areas are close to production-style behavior, even if the repo is still a concept project:

- the overall homepage structure
- the filter and search interaction model
- the film detail layout
- the player/source switching logic
- the targeted filter endpoints
- the runtime catalogue derivation strategy
- the `Add films` pagination and candidate list structure

## What is still intentionally local or curated

These areas are not raw upstream truth. They are deliberate local product layers:

- `Essential Cinema` pool and visible carousel order
- curated `Movements` film membership
- curated `Across Places` order
- local thematic navigation thumbnails
- local `Most viewed` behavior based on browser history
- some fallback and normalization logic around places, sound type, and thematic membership

This is not a bug. It is part of the product direction of the demo.

## Thumbnail workflow

The thematic image cards depend on a manual asset workflow.

Source working folder:

- `Thumbnail_Verticale/`

Important source asset:

- `Thumbnail_Verticale/Thumbnail _Thematic_Cards.psd`

This PSD should remain in the repo as the editable source for future thematic card exports.

When adding or replacing a thematic card image:

1. update/export from the PSD
2. place the exported asset temporarily in `Thumbnail_Verticale/`
3. move the final file into `public/navigation/decades/`, `public/navigation/places/`, or `public/navigation/movements/`
4. update the matching map in `lib/catalogue-config.ts`
5. if the section is curated, confirm its visual/order logic in `components/Catalogue.tsx`

## Search and filter strategy

The catalogue search is deliberately hybrid:

- local indexed search handles broad catalogue matching
- live WikiStream search can enrich results when available

Targeted filtering no longer needs the full catalogue to be loaded on first interaction.

Instead it uses:

- `filter-index.json` for dropdown availability
- `filter-lookup.json` for slice-level lookup
- shard-level catalogue reads only when a result set must be resolved

This is a good pattern to preserve.

## Film page notes

The film detail page now expects a normalized record and handles:

- local/runtime-backed catalogue data
- optional live detail enrichment
- multiple source providers
- mobile/desktop source switching differences

Be careful when touching:

- `components/FilmPlayer.tsx`
- `app/film/[slug]/page.tsx`

because mobile source switching and responsive layout were both fragile areas during development.

## Add films notes

`Add films` now uses the live candidate feed and adds:

- 25 items per page
- page navigation
- in-page search by title

This page is closer to a real workflow than before, but it is still dependent on the shape and availability of the upstream candidate feed.

## Known structural fragilities

These are the real fragilities that remain:

### 1. Upstream WikiStream instability

Even though deploys now rely on committed runtime data, the refresh/enrichment path still depends on a remote upstream that can be:

- slow
- inconsistent
- incomplete

This especially affects:

- catalogue refreshes
- live search enrichment
- candidate list freshness
- film detail enrichment

### 2. Derived thematic layers

`Movements`, `Across Time`, and `Across Places` are now much more stable, but they still sit on top of:

- filtered metadata
- curated ordering
- local thumbnail decisions

They are product layers, not raw backend concepts.

### 3. Media source inconsistency

Video sources come from different providers:

- Internet Archive
- Wikimedia Commons
- YouTube

Embeds, previews and behavior are not perfectly uniform across those providers.

### 4. Runtime data refresh discipline

Because the project now relies on committed generated runtime files, changes to the live catalogue are not automatic.

If the repo needs fresher data, the developer should intentionally run:

```bash
npm run catalogue:derive
```

and review the generated diff before committing it.

## Recommended future development path

If someone continues this project, the best path is:

1. keep the derived runtime approach
2. avoid reintroducing live `all.json` as the first runtime dependency
3. keep curated homepage logic separate from raw upstream data
4. continue improving mobile film page QA
5. improve preview image coverage where the catalogue still lacks good thumbnails

## What should not be removed casually

- `data/wikistream/`
- `public/navigation/`
- `Thumbnail_Verticale/Thumbnail _Thematic_Cards.psd`
- `lib/generated-runtime.ts`
- `scripts/build-wikistream-runtime-data.ts`

These are now part of the real working system, not throwaway extras.
