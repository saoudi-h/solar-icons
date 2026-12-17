# Icon inventory update workflow

The authoritative inventory is computed from `packages/core/svgs/`. The same logical icon must
also exist in `packages/core/src/metadata.json` and
`packages/core/src/metadata-descriptions.json`. Do not maintain a hand-written “current total”
file as a second source of truth.

## Regenerate every derived file

Many committed files are derived from the catalogue (Blazor manifest, Ruby payload and constants,
Angular names, Flutter widgets, docs counts and catalogue JSON, Figma plugin, test app icon lists).
Regenerate all of them in one pass and commit the result:

```sh
pnpm catalog:sync
```

`pnpm catalog:check` runs the same pass and fails when it had to change anything. CI runs it first
in the `Generated files` job of `ci.yml`, so a stale file is reported with the complete list of
files, not one lane at a time.

## After every Figma export

From the repository root:

```sh
pnpm --filter @solar-icons/core refresh:zip /path/to/solar-icons-svgs.zip
```

If the metadata gate reports new names, curate each entry in
`packages/core/src/metadata-descriptions.json` before continuing. For every extension, set:

- `origin: "extended"`;
- `addedAt` and `author`;
- `state: "beta"` until visual validation is complete;
- `priority` and `priorityReason` when it belongs to the extension roadmap.

Then rebuild the derived core metadata and run the source checks:

```sh
pnpm --filter @solar-icons/core generate:svgs --offline
pnpm exec tsx scripts/check-icon-inventory.ts
pnpm --filter @solar-icons/core check:svgs
pnpm --filter @solar-icons/core check:metadata
pnpm --filter @solar-icons/core check:descriptions
pnpm --filter @solar-icons/core check:icons-metadata
pnpm --filter @solar-icons/docs-start run check:i18n -- --strict
```

The last command carries the new icons into the thirteen docs locales: every new word in an icon
name or tag needs a French glossary entry and an entry in every other glossary under
`apps/docs-start/src/lib/glossaries/`, and a new category needs its label in every locale in
`apps/docs-start/src/components/icons-page/copy/categories.ts`. It fails by naming each missing
word; see step 4b in `packages/core/EXTENDING-ICON-SET.md`.

`scripts/check-icon-inventory.ts` prints the current count. The six-style invariant means the SVG total must be
six times the logical-icon total. Generated `metadata.json` may be reformatted by the generator;
run the repository formatter on that file before reviewing the diff, so formatting does not hide
the actual inventory change.

## Regenerate consumers

These generated lists embed a `Total icons` comment. They are all produced by one generator from
the same core SVG inventory:

```sh
pnpm generate:test-catalogs
```

This updates the React, Solid, Angular, Svelte, and React Native demo lists. The
per-app `generate:icons` scripts remain as compatibility aliases, but they call the same shared
generator; do not edit any `icon-list.ts` by hand.

The visual demos also prepare their catalog automatically before `dev`/`build` (or the equivalent
platform command). Most apps fingerprint the core SVGs, metadata, and package generators and only
rebuild their package when an input changed or the output is missing. The Solid demo is faster:
Vite aliases it directly to generated package source, so its preparation only regenerates the
source files and does not run the expensive full `tsdown` bundle. If an app is started through a
tool that bypasses its package scripts, run `pnpm --filter <app> prepare:catalog` before diagnosing
a missing icon.

The documentation explorer has its own generated React data files. Regenerate them after every
catalogue change:

```sh
pnpm --filter @solar-icons/docs-start generate:catalog
```

The docs `dev` and `build` scripts run this command automatically. This updates
`apps/docs-start/generated/descriptions.ts`, `apps/docs-start/generated/utils.ts`,
`apps/docs-start/generated/generatedHeroUtils.ts`, `apps/docs-start/generated/categories.ts`, and
`apps/docs-start/generated/categoryIcons.ts`; it is what keeps `/icons` aligned with the core
inventory instead of leaving the previous count in the generated bundle. The last two files
back the categories page: the category list, the icon count of each category, and the
thumbnail of each category are derived from the catalogue, so they must never be written by
hand. A curated thumbnail that disappears falls back to the first icon of its category and
`pnpm check:icon-inventory` reports the mismatch.

The Svelte package must also be regenerated before checking `apps/svelte-app`, because the demo
imports the package through its generated `dist/` output. Its `dev` and `build` scripts now run
this catalog preparation automatically; the explicit command remains useful for CI and manual
checks:

```sh
pnpm --filter svelte-app prepare:catalog
pnpm --filter svelte-app check
```

Deprecated Svelte aliases are generated as wrapper components. Do not hand-edit an alias to use
`<script module> export { default }`: Svelte 5 rejects a component-level default export during SSR.

The offline Figma plugin lives in the private `solar-icons-exp` workshop repository. It embeds this
catalogue, so a catalogue release usually deserves a plugin rebuild there:

```sh
cd ../solar-icons-exp
pnpm --filter @solar-icons/figma-plugin build
pnpm --filter @solar-icons/figma-plugin check:catalog
```

The guard verifies the embedded metadata, SVG map, version, counts, and deterministic catalogue
hash. Community submission is documented in that repository, under `docs/FIGMA-CATALOG-SYNC.md`.

Confirm the derived lists with:

```sh
pnpm check:icon-inventory
```

## Update human-facing copy

The following locations contain human-facing inventory text and must be searched after a release
packet. Replace the old count only when the text describes the current published package:

- root `README.md` and `AGENT.md`;
- package READMEs and AGENT files under `packages/*`;
- the plugin listing text and ecosystem artwork in the private workshop repository
  (`packages/figma-plugin/community/`);
- `apps/docs/README.md`, docs config, home-page statistics, and v1/v2 documentation pages;
- demo copy under `apps/vue-app` and `packages/nuxt/playground`.

For the documentation site, current v2 copy and homepage statistics are part of the release
packet and must reflect the same logical count and six-style total. Versioned v1 pages are kept
historical and are not rewritten when the extension catalogue grows.

The inventory check covers the current README, AGENT, docs, package, plugin, and playground copy.
Use `rg` for a manual review of any new copy:

```sh
rg -n --glob '!*.svg' '(1,246|1,247|7,476|7,482|7,488)' README.md AGENT.md packages apps
```

Finish each packet with the core tests and a single coherent commit (or squashed pull request).
