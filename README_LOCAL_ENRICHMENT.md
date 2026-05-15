# WikiFlix Local Dataset Enrichment

This local enrichment script does **not** use Supabase.

It reads the local seed dataset, calls public Wikimedia APIs, and writes a new enriched dataset file.

## Files included

- `scripts/enrich-local-dataset.ts`
- `data/manual-wikidata-matches.ts`

## Where to copy files

Copy the folders into the root of your project:

```txt
scripts/enrich-local-dataset.ts
data/manual-wikidata-matches.ts
```

Your project should already have:

```txt
lib/seed-data.ts
```

If your seed file is elsewhere, pass `--input` when running the script.

## Install dependency

Run from VS Code terminal or PowerShell in the project root:

```bash
npm install -D tsx
```

## package.json scripts

Add:

```json
{
  "scripts": {
    "enrich:local": "tsx scripts/enrich-local-dataset.ts",
    "enrich:local:seed": "tsx scripts/enrich-local-dataset.ts --mode seed --limit 100",
    "enrich:local:demo": "tsx scripts/enrich-local-dataset.ts --mode demo --limit 100",
    "enrich:local:wikidata": "tsx scripts/enrich-local-dataset.ts --mode wikidata --limit 100"
  }
}
```

## Recommended first run

Start safe, with the current seed and manual matches only:

```bash
npm run enrich:local:seed
```

This produces:

```txt
lib/seed-data.enriched.ts
reports/enrichment-report.demo.json
```

## 100-title demo mode

This uses the current seed and adds extra Wikidata-discovered films up to the limit:

```bash
npm run enrich:local:demo
```

## Discovery-only mode

This creates a dataset from Wikidata discovery only:

```bash
npm run enrich:local:wikidata
```

## Optional title search

For current seed titles without manual matches, you can try:

```bash
npm run enrich:local -- --mode seed --limit 50 --use-title-search
```

Be careful: title search can create wrong matches for ambiguous films. Always check the report.

## PowerShell or VS Code?

Use the VS Code integrated terminal if you are already inside the project.
Set the terminal profile to PowerShell or Command Prompt. PowerShell is fine.

The important thing is: run commands from the project root, where `package.json` is.

