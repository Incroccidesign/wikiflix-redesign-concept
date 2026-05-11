# WikiFlix Implementation Notes

This file is a technical handoff for anyone evaluating how to bring this redesign concept into the real WikiFlix codebase.

It is intentionally practical: what can be reused, what needs mapping, and what is demo-only.

## Recommended integration approach

The safest production path is:

1. keep the real WikiFlix dataset and data model as the source of truth
2. reuse the UI, interaction patterns, and editorial structure from this demo
3. add a mapping layer from the real dataset into the normalized shapes used by this prototype

In other words:

- **adapt the demo to the real dataset**
- do **not** treat the demo dataset as the new production data model

## What is ready to reuse as a concept

These areas are already fairly production-oriented from a UX/UI perspective:

- homepage structure and hierarchy
- desktop/mobile search and filter behavior
- carousel interaction patterns
- navigation thumbnail treatment for decades / places / movements
- film card hover behavior
- film detail page structure
- `Add films` contribution workflow
- mobile header / hamburger behavior

These can usually be ported with limited conceptual rework, even if the exact implementation changes.

## What should be remapped to real data

These areas should be connected to real WikiFlix or Wikidata-backed data rather than copied literally from the demo:

- film catalogue loading
- editorial carousel membership
- source availability
- country / language normalization
- Wikipedia extracts
- Wikimedia sitelinks counts
- posters / cover images
- contribution candidate list in `Add films`

The demo already uses a normalized film record shape, so the recommended move is to map real data into that shape rather than rewrite the UI around raw upstream fields.

## Demo-only or local-only behavior

The following pieces are intentionally prototype behavior and should not be treated as final production logic:

- `Most viewed` based on local browser history (`localStorage`)
- manual `found / missing` platform state in `Add films`
- local fallback seed data
- manually managed navigation thumbnail ingestion via `Thumbnail_Verticale/`
- some local editorial collections and convenience mappings

These are useful as placeholders, but they should be swapped for real sources when integrating with the live product.

### Demo-only status by area

To reduce ambiguity during integration, this is the most important "do not assume this is production logic" list:

- **Homepage**
  - `Most viewed` currently uses browser-local view history, not shared analytics
  - some editorial lists are still local configuration rather than live CMS-like data
- **Add films**
  - candidate rows are demo-defined
  - `found / missing` source state is currently manual
  - the workflow already generates the correct Wikidata property/value pair, but it does not yet verify live source presence
- **Catalogue data**
  - seed data fallback is a local prototype safety net
  - some country/language/display normalizations are UI-facing convenience logic
- **Navigation assets**
  - thumbnail ingestion is still a manual asset workflow

If a developer is unsure whether a behavior is "real" or "demo", this section should be checked first.

## Key files to read first

If a developer needs a fast orientation pass, these are the best entry points:

- `components/Catalogue.tsx`
- `components/CatalogueCarousels.tsx`
- `lib/catalogue-config.ts`
- `components/FilmCard.tsx`
- `app/film/[slug]/page.tsx`
- `app/add-films/page.tsx`
- `components/AddFilmsWorkspace.tsx`
- `lib/source-link-parser.ts`
- `lib/add-films-workflow.ts`
- `lib/films.ts`
- `lib/types.ts`

## File role map

The current naming is already reasonably consistent. The easiest way to read it is:

- `components/*`
  - UI and interaction surfaces
- `app/*`
  - route entry points and page composition
- `lib/*config*`
  - static configuration, editorial definitions, image maps, pure catalogue helpers
- `lib/*workflow*`
  - flow-oriented logic for a specific product area
- `lib/*parser*`
  - extraction or normalization logic from external input

Examples:

- `components/Catalogue.tsx`
  - homepage state, orchestration, and section assembly
- `components/CatalogueCarousels.tsx`
  - reusable carousel and grid renderers
- `components/AddFilmsWorkspace.tsx`
  - contribution workflow UI
- `lib/catalogue-config.ts`
  - homepage/editorial config and pure catalogue shaping helpers
- `lib/add-films-workflow.ts`
  - candidate-film workflow helpers and destination URLs
- `lib/source-link-parser.ts`
  - source URL parsing and Wikidata property/value extraction

At this point, no additional renaming is strongly recommended. The file roles are understandable enough for external developers as long as they use this map.

## Homepage integration notes

The homepage is now split more cleanly into:

- **page orchestration / state**
  - `components/Catalogue.tsx`
- **carousel and grid renderers**
  - `components/CatalogueCarousels.tsx`
- **catalogue config, editorial collections, image maps, pure helpers**
  - `lib/catalogue-config.ts`

This means a production integration can usually:

- keep the renderer patterns
- keep the filter UX
- remap only the data preparation layer

## Film detail integration notes

The film detail page already assumes a normalized record with:

- title
- year
- duration
- source provider
- playable source
- Wikipedia extract
- Wikipedia link
- rights / source metadata

If the real dataset exposes these fields under different names, the easiest path is to normalize them upstream before rendering the page.

## Add films integration notes

The `Add films` workflow is designed to be connected later with relatively little product redesign.

What already exists:

- source platform selection
- parsing of platform URLs
- mapping to the correct Wikidata property
- extraction of the value to paste into Wikidata
- links to the film's Wikidata item and Wikipedia article

Current supported mappings:

- Internet Archive -> `P724`
- YouTube -> `P1651`
- Wikimedia Commons -> `P10`

What is still demo-level:

- candidate film list
- source presence state
- any live verification of platform presence

So the likely production task is not to redesign the workflow, but to replace the mocked candidate/status layer with real Wikimedia/WikiFlix data.

## Real integration points

If a production team wants the shortest path from this demo to a real implementation, these are the main places to connect live data:

- **Catalogue input**
  - `lib/films.ts`
  - replace or remap demo film loading with the real WikiFlix dataset
- **Homepage shaping**
  - `lib/catalogue-config.ts`
  - keep the UI structure, but feed these helpers with real normalized records
- **Homepage UI**
  - `components/Catalogue.tsx`
  - keep state/filter behavior, swap only the underlying data source
- **Carousel rendering**
  - `components/CatalogueCarousels.tsx`
  - mostly reusable as-is
- **Film detail page**
  - `app/film/[slug]/page.tsx`
  - expects normalized film fields and can stay mostly intact if upstream mapping is solid
- **Add films candidate list**
  - `app/add-films/page.tsx`
  - replace local candidate rows with real Wikimedia-facing candidates
- **Add films workflow UI**
  - `components/AddFilmsWorkspace.tsx`
  - reusable UI, provided real candidate/source-status data is supplied
- **Source parsing and Wikidata mapping**
  - `lib/source-link-parser.ts`
  - production-facing and already useful as a real integration helper
- **Add films URL/destination helpers**
  - `lib/add-films-workflow.ts`
  - good place to keep production-facing candidate and destination helpers

In short:

- real data should enter through loaders and normalization helpers
- the UI components can stay comparatively stable
- the parser/mapping layer is already close to production utility

## Editorial collections

Editorial collection logic currently lives in config-level helpers and manual collection definitions.

Recommended production approach:

- keep editorial collections manually curated
- store master lists separately from runtime catalogue availability
- at render time, intersect curated lists with the actual available catalogue

This avoids automatic ranking logic while still making the homepage robust when the live catalogue changes.

## Thumbnail workflow

The navigation thumbnail pattern is already stable:

- drop candidate assets in `Thumbnail_Verticale/`
- rename them to stable filenames
- move them into `public/navigation/...`
- register them in `lib/catalogue-config.ts`

Cards with a custom navigation image intentionally render as image-only cards.

## Minimal production checklist

If the goal is a first real integration with minimal churn, the likely steps are:

1. map the real WikiFlix dataset into the prototype's normalized film shape
2. replace local demo catalogue loading with the real data source
3. wire real editorial availability against curated master lists
4. replace local `Most viewed` logic with real analytics or remove it temporarily
5. connect `Add films` candidate rows and status to real Wikimedia-facing data
6. QA responsive behavior, hover states, and empty-state handling with production data

## Final recommendation

Treat this repository as:

- a strong **frontend and interaction blueprint**
- a useful **normalized-data target**
- a partial **integration prototype**

Do not treat it as the new canonical production backend model.

That split will make the adoption much faster and much less fragile.
