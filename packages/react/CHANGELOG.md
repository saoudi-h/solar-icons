# @solar-icons/react

## 2.9.1

### Patch Changes

- [#826](https://github.com/saoudi-h/solar-icons/pull/826) [`71a71b4`](https://github.com/saoudi-h/solar-icons/commit/71a71b462c03160f0dd4fa4b269f746e0ba5fc0e) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Embed the public package registry in CLI and MCP overviews, correct Figma alias migrations and catalogue attribution, and fix the packed codemod by externalizing its runtime TypeScript dependency.

## 2.9.0

### Minor Changes

- [#822](https://github.com/saoudi-h/solar-icons/pull/822) [`a63c428`](https://github.com/saoudi-h/solar-icons/commit/a63c42860096bdcee39a5a15f66879be9fa4aac7) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 2,027 icon families (12,162 SVGs):
  
  - Add 359 new icon families across all 6 canonical styles (`Bold`, `BoldDuotone`, `Broken`, `Linear`, `LineDuotone`, `Outline`). Largest growth by category: `ui` (58), `devices` (43), `food` (31), `text-formatting` (28), `nature` (22), `tools` (20), `parts` (17), `business` (16), `video` (12), `time` (11), `messages` (10), and `building`, `home`, `money` (9 each). Highlights:
    - Bot expressions and AI hardware: `bot-angry`, `bot-confused`, `bot-error`, `bot-expressionless`, `bot-happy`, `bot-laugh`, `bot-love`, `bot-sad`, `bot-sleeping`, `bot-smile`, `bot-surprised`, `bot-thinking`, `bot-wink`, `cpu-ai`, `gpu`, `circuit-board`, `brain-circuit`, `robot-arm`, `drone`, `solar-panel`.
    - Food and drink: `sandwich`, `shrimp`, `popsicle`, `lollipop`, `candy-cane`, `cup-soda`, `ice-cream-bowl`, `champagne-glasses`, `egg`, `egg-fried`, `avocado`, `banana`, `beer`, `bread`, `cake-slice`, `cheese`, `croissant`, `cupcake`, `drumstick`, `popcorn`.
    - Charts and diagrams: `chart-bar-stacked`, `chart-bell-curve`, `chart-column-stacked`, `chart-network`, `chart-radar`, `chart-spline`, `diagram-flow-horizontal`, `diagram-flow-vertical`, `diagram-sankey`, `graph-path`, `graph-ring`, `waypoints`.
    - Nature and animals: `bee`, `cow`, `crab`, `deer`, `duck`, `fox`, `horse`, `panda`, `shark`, `spider`, `whale`, `clover`, `rose`, `parasol`, `tent`, `tree-palm`, `tree-pine`, `trees`, `volcano`, `wheat`.
    - Buildings and places: `bridge`, `castle`, `church`, `mosque`, `lighthouse`, `hotel`, `school`, `brick-wall`, `fence`.
    - Text formatting: `heading-1` to `heading-6`, `spell-check`, `remove-formatting`, `replace`, `replace-all`, `text-search`, `whole-word`, `case-sensitive`, `line-height`.
    - Shapes and layout: `triangle`, `pentagon`, `parallelogram`, `squircle`, `cuboid`, `cylinder`, `pyramid`, `cone`, `layout-grid-circles`, `layout-template`, `shapes`.
    - Transport: `motorcycle`, `helicopter`, `hot-air-balloon`, `cable-car`, `caravan`, `sailboat`, `ship-wheel`, `steering-wheel`, `tractor`, `forklift`, `ambulance`, `train-high-speed`, `plane-landing`, `plane-takeoff`.
    - Chess and leisure: `chess-pawn`, `chess-knight`, `chess-bishop`, `chess-rook`, `chess-queen`, `chess-king`, `beach-ball`.
    - Modifier completions across existing families: `*-plus`, `*-minus`, `*-x`, `*-off`, `*-check`, `*-lock`, `*-cog`, `*-pen`, `*-search`, `*-sparkles` and `*-upscale` variants (for example `folder-plus`, `cart-minus`, `bag-plus`, `diskette-check`, `server-lock`, `chat-square-lock`, `gallery-sparkles`), plus `bot` and `camera`/`videocamera` off and x states.
  - Standardize modifier badge size and placement on existing families (large and small tiers), and refine or redraw several existing families (`bot`, `broom`, `copy`, file-fold alignment, `noise-square`, `cog` cutouts).
  - Normalize 24 legacy icon names to shape-based suffixes or generic equivalents, retaining every previous name as a generated `deprecatedAliases` export until v3. This includes `add` -> `plus`, `add-folder` -> `folder-plus`, `remove-folder` -> `folder-minus`, `home-add-angle` -> `home-plus-angle`, `close` -> `x`, `text-underline-cross` -> `text-underline-square`, `muted` -> `volume-x`, `figma` -> `pen-tool`, `file-figma` -> `file-pen-tool`, `win-rar` -> `file-zip`, `gameboy` -> `handheld-console`, `i-phone` -> `smartphone-notch`, and `trash-bin-trash` -> `trash-bin`. The `bill-2` icon moves from the `list` category to `money` (name unchanged).

## 2.8.0

### Minor Changes

- [#765](https://github.com/saoudi-h/solar-icons/pull/765) [`d8b0515`](https://github.com/saoudi-h/solar-icons/commit/d8b05151781eb068b06492a7e0ac8cedd3b37988) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 1,692 icon families (10,152 SVGs), normalize `*-off` icons, and standardize modifier suffixes:
  
  - Add 96 new icon families across all 6 canonical styles (`Bold`, `BoldDuotone`, `Broken`, `Linear`, `LineDuotone`, `Outline`):
    - Media rewind intervals ([#763](https://github.com/saoudi-h/solar-icons/issues/763)): `rewind-20-seconds-back`, `rewind-20-seconds-forward`, `rewind-30-seconds-back`, `rewind-30-seconds-forward`.
    - Slashed `*-off` states ([#764](https://github.com/saoudi-h/solar-icons/issues/764) and completions): `restart-off`, `refresh-off`, `repeat-off`, `bot-off`, `bug-off`, `flashlight-off`, `globe-off`, `keyboard-off`, `megaphone-off`, `mouse-off`, `pen-off`, `pin-off`, `server-off`, `radio-off`, `route-off`, `screen-share-off`, `umbrella-off`, `wrench-off`.
    - Animals starter batch ([#761](https://github.com/saoudi-h/solar-icons/issues/761)): `bird`, `dog`, `paw-print`, `rabbit`, `turtle`, `snail`, `owl`, `feather`, `squirrel`, `butterfly`.
    - Modifier family completions (`64` icons): `*-x`, `*-plus`, `*-minus`, `*-check`, `*-lock`, `*-pen`, `*-cog`, `*-sync`, `*-search`, `*-clock` variants across existing parent families.
  - Normalize all 14 legacy `*-off` icons (`wi-fi-off`, `heart-off`, `star-off`, `map-point-off`, `bookmark-off`, `eye-off`, `shield-off`, `microphone*-off`, `webcam-off`, `volume-off`, `cloud-off`) to the unified top-left-to-bottom-right (`\`) diagonal slash across all 6 styles, and harmonize `*-off` `LineDuotone` variants to 50% subject opacity with a 100% slash.
  - Standardize 42 existing modifier icon names to geometric suffixes (`-x`, `-plus`, `-minus`, `-off`) while retaining every previous name as a generated `deprecatedAliases` export until v3.

## 2.7.0

### Minor Changes

- [#758](https://github.com/saoudi-h/solar-icons/pull/758) [`f937168`](https://github.com/saoudi-h/solar-icons/commit/f9371684c464b40b20786e145b60cb759aebeced) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 1,596 icon families (9,576 SVGs):
  
  - Add 20 new `Sports` icon families across all 6 canonical styles (`Bold`, `BoldDuotone`, `Broken`, `Linear`, `LineDuotone`, `Outline`): `sport-shoe`, `footprints`, `kettlebell`, `biceps-flexed`, `jump-rope`, `yoga-mat`, `baseball`, `ping-pong`, `hockey`, `cricket`, `tennis-racket`, `skiing`, `boxing-glove`, `kayak`, `bow-arrow`, `fishing-rod`, `swimming-pool`, `whistle`, `sport-field`, and `flag-checkered`.
  
  - Fix open stroke endpoints to use round caps in 9 `tools` icons: `opacity` (Broken, Linear), `contrast` (Linear, LineDuotone), `flat-brush` (Linear, LineDuotone), `exclude` (Linear) and `subtract-minimalistic` (Linear, LineDuotone).

## 2.6.0

### Minor Changes

- [#730](https://github.com/saoudi-h/solar-icons/pull/730) [`faab472`](https://github.com/saoudi-h/solar-icons/commit/faab472b5b7aa8addae0af85511f54154d02568b) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 1,576 icon families (9,456 SVGs):
  
  - Add 59 new icon families across all 6 canonical styles (`Bold`, `BoldDuotone`, `Broken`, `Linear`, `LineDuotone`, `Outline`): `bank`, `factory`, `chart-area`, `chart-candlestick`, `chart-gantt`, `chart-scatter`, `bluetooth-off`, `lightbulb-off`, `monitor-off`, `plug`, `apple`, `burger`, `cake`, `fork-knife`, `ice-cream-cone`, `pizza`, `door-closed`, `git-merge`, `workflow`, `flask`, `microscope`, `bitcoin`, `coins`, `piggy-bank`, `pound`, `rupee`, `yen`, `fish`, `flower`, `mountains`, `sprout`, `tree`, `airplane`, `anchor`, `bicycle`, `ship`, `truck`, `fingerprint`, `wrench`, `highlighter`, `paragraph`, `subscript`, `superscript`, `text-align-center`, `text-align-left`, `text-align-right`, `calendar-check`, `calendar-close`, `pen-tool`, `cursor-click`, `diamond`, `dice`, `flag-off`, `gavel`, `justice-scale`, `megaphone`, `puzzle`, `skull`, and `gallery-off`.

## 2.5.0

### Minor Changes

- [#711](https://github.com/saoudi-h/solar-icons/pull/711) [`c81ade3`](https://github.com/saoudi-h/solar-icons/commit/c81ade37c39319174163d213091f68e298e0cb61) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 1,517 icon families (9,102 SVGs) and deliver harmonized artwork:
  
  - Add 38 community icon families across all 6 styles contributed by Grand Magus:
    - Design & Vector Tools: `blend`, `brush-cross-pen`, `checkerboard`, `contrast`, `distort`, `exclude`, `flat-brush`, `gradient`, `intersect`, `intersect-minimalistic`, `noise-square`, `opacity`, `paint-bucket`, `selection`, `shadow`, `shape-rotate`, `subtract`, `subtract-minimalistic`, `union`, `warp`.
    - Basic Shapes: `circle`, `ellipse`, `rectangle`.
    - Canvas Controls & Transforms: `hand`, `hand-grab`, `rotate-anticlockwise`, `rotate-anticlockwise-2`, `rotate-clockwise`, `rotate-clockwise-2`, `translate`, `sparkles`.
    - Layers & Structure: `layer-arrow-down`, `layer-arrow-up`, `layers-arrow-down`, `layers-arrow-up`.
    - Calendar & Programming Tokens: `calendar-range`, `variable-brackets`, `variable-square`.
  - Harmonize `waterdrop` geometry across all 6 styles to align with teardrop proportions and consistency with `opacity`.

## 2.4.0

### Minor Changes

- [#707](https://github.com/saoudi-h/solar-icons/pull/707) [`5482577`](https://github.com/saoudi-h/solar-icons/commit/54825778823d8de6c349c36d809f4d30f5874be1) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand the catalogue to 1,479 icon families (8,874 SVGs) and deliver refined artwork:
  
  - Add `cookie` family across all 6 styles (closes [#631](https://github.com/saoudi-h/solar-icons/issues/631)).
  - Add `microphone-off`, `microphone-2-off`, `microphone-3-off`, and `microphone-large-off` families across all 6 styles (closes [#702](https://github.com/saoudi-h/solar-icons/issues/702)).
  - Add `list-unordered` and `list-unordered-minimalistic` families across all 6 styles (closes [#703](https://github.com/saoudi-h/solar-icons/issues/703)).
  - Add 21 UI, formatting, status, connectivity, and state-mark families across all 6 styles: `equal`, `divide`, `percent`, `asterisk`, `heart-off`, `star-half`, `list-indent-increase`, `list-indent-decrease`, `map-point-off`, `signal`, `signal-high`, `signal-medium`, `signal-low`, `signal-zero`, `rss`, `eye-off`, `shield-off`, `toggle-left`, `toggle-right`, `text-heading`, and `cloud-off`.
  - Harmonize enclosed interior contours in `Bold` and `Bold Duotone` for `eye`, `eye-scan`, and `map-point`.
  - Correct cross-variant centering and alignment drift across 24 families (including CPU, Phone Rounded, Walking, Laptop, Sleeping Faces, and UI controls).
  - Refine the Volume family artwork with clean line geometry and unified silhouettes.

## 2.3.5

### Patch Changes

- [#697](https://github.com/saoudi-h/solar-icons/pull/697) [`b1bf864`](https://github.com/saoudi-h/solar-icons/commit/b1bf8641283a2c70c562e0ca44bae69a043a9941) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Restore corrected Solar artwork from the reviewed Figma source. Preserve editable line geometry, corrected dashed details and theme-neutral colors across the catalogue without adding or removing icons.

## 2.3.4

### Patch Changes

- [#647](https://github.com/saoudi-h/solar-icons/pull/647) [`7cc332f`](https://github.com/saoudi-h/solar-icons/commit/7cc332f99910401784b2ce34cfd66a889ba0cf6d) Thanks [@unrevised6419](https://github.com/unrevised6419)! - Declare `@types/react` as an optional peer dependency so the published `.d.mts` files resolve their `react` type imports under strict installers (pnpm isolated/global virtual store, Yarn PnP, Bun isolated linker).

## 2.3.3

### Patch Changes

- [#590](https://github.com/saoudi-h/solar-icons/pull/590) [`48ed3a5`](https://github.com/saoudi-h/solar-icons/commit/48ed3a552b0968f0401adaca9ebf048c40f510ef) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Validate the npm OIDC trusted publishing configuration in the release workflow. No functional change.

## 2.3.2

### Patch Changes

- [#562](https://github.com/saoudi-h/solar-icons/pull/562) [`d08cab3`](https://github.com/saoudi-h/solar-icons/commit/d08cab3c2d29aa81e0dfc4cb00fc11a7f5c6db34) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Apply the latest Figma corrections to the generated Solar Icons SVG catalogue.

## 2.3.1

### Patch Changes

- [#560](https://github.com/saoudi-h/solar-icons/pull/560) [`95f0b7c`](https://github.com/saoudi-h/solar-icons/commit/95f0b7c94840e77e3e3a431d9f02f3f5ed007a08) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Refresh the generated packages with the latest icon catalogue, enriched metadata, and corrected public inventory counts.

## 2.3.0

### Minor Changes

- [#555](https://github.com/saoudi-h/solar-icons/pull/555) [`747b9af`](https://github.com/saoudi-h/solar-icons/commit/747b9af569f499ad330e7679b179318da4ec61b1) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Refresh the icon catalogue and generated framework packages with the latest SVG quality corrections. Add the canonical `chart-square-2` name while preserving `chat-square-2` as a deprecated compatibility alias, and keep the codemod and package metadata aligned with the updated catalogue.

## 2.2.0

### Minor Changes

- [#551](https://github.com/saoudi-h/solar-icons/pull/551) [`343029a`](https://github.com/saoudi-h/solar-icons/commit/343029ab152b6853e4f3bf538260d61662a3e9ee) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand the catalogue from 1,268 to 1,379 icons across all six styles, including the shadcn/ui coverage extensions and family variants. Preserve non-breaking file and chat naming changes through deprecated aliases, normalize those aliases during codemod migrations, and expose the updated catalogue across the CLI, MCP, static, and framework packages.

## 2.1.0

### Minor Changes

- [#535](https://github.com/saoudi-h/solar-icons/pull/535) [`b5ab9d2`](https://github.com/saoudi-h/solar-icons/commit/b5ab9d2f72b93af91086711e7e073e63781a1785) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Add the next curated Solar extension batch: barcode, barcode-scan, binoculars, bot, brain,
  paint-brush, toolbox, videocamera-off, webcam, webcam-off, and the Wi-Fi status variants. All
  extensions include the six canonical styles and auditable metadata.

### Patch Changes

- [#535](https://github.com/saoudi-h/solar-icons/pull/535) [`b5ab9d2`](https://github.com/saoudi-h/solar-icons/commit/b5ab9d2f72b93af91086711e7e073e63781a1785) Thanks [@saoudi-h](https://github.com/saoudi-h)! - add the extended `add`, `minus`, `close`, `exclamation-mark`, and
  `question-mark` icons, correct the `file-smile` name, preserve the
  metadata/deprecation validation model across generated packages, and expose
  auditable extension priorities for future icon additions.

## 2.0.2

### Patch Changes

- [#531](https://github.com/saoudi-h/solar-icons/pull/531) [`171c9bf`](https://github.com/saoudi-h/solar-icons/commit/171c9bf09ea9c86887260db9ba23479cc7b1f5e2) Thanks [@saoudi-h](https://github.com/saoudi-h)! - fix: correct the ticket-star icon name, preserve ticker-star compatibility exports, and refresh logout Bold SVG

## 2.0.1

### Patch Changes

- [#531](https://github.com/saoudi-h/solar-icons/pull/531) [`29bfda4`](https://github.com/saoudi-h/solar-icons/commit/29bfda4ced2e0db927c10fb87b8484c9400d8ed4) Thanks [@saoudi-h](https://github.com/saoudi-h)! - fix: correct the ticket-star icon name, preserve ticker-star compatibility exports, and refresh logout Bold SVG

## 2.0.0

### Breaking Changes

- **`@solar-icons/react-perf` is merged into `@solar-icons/react` and discontinued.** Replace `@solar-icons/react-perf` imports with `@solar-icons/react`. The migration codemod does this automatically.
- **`/ssr` entry removed.** Use dynamic icons (`@solar-icons/react/dynamic`) for runtime weight switching.
- **Per-style import paths.** Category imports and the top-level `styled` export are gone. Import per style (`@solar-icons/react/bold`) or per icon (`@solar-icons/react/bold/home`).
- **`Icon` suffix on every component name.** `Home` is now `HomeIcon`.
- **`mirrored` prop removed.**
- **Duotone props renamed.** `duotoneColor`/`duotoneOpacity` → `secondaryColor`/`secondaryOpacity`.
- **Icon renames.** Some icon names changed (`weigher` → `scale`, ...). See the [migration guide](https://solar-icons.vercel.app/docs/v2/migration-to-v2/icon-renames).
- **ESM-only.** `require()` no longer works.

### What's New

- **`<SolarProvider>` + `useSolar()`** with CSS-variable theming (`--solar-color`, `--solar-size`, `--solar-stroke-width`, `--solar-secondary-color`, `--solar-secondary-opacity`).
- **Dynamic icons** (`@solar-icons/react/dynamic`) with runtime `weight` switching.
- **Migration codemod**: `npx @solar-icons/codemod` migrates v1 projects automatically.

### Patch Changes

- [#513](https://github.com/saoudi-h/solar-icons/pull/513) [`b766d76`](https://github.com/saoudi-h/solar-icons/commit/b766d7630624520b819a05a1a3837c4d5f66d4e7) Thanks [@saoudi-h](https://github.com/saoudi-h)! - fix: resolve inline style specificity preventing utility classes from overriding icon size

- [`afce9f9`](https://github.com/saoudi-h/solar-icons/commit/afce9f92c6fb3b0e90caf14a62e27e508f9a3820) Thanks [@saoudi-h](https://github.com/saoudi-h)! - update readme files

## 2.0.0-beta.3

### Patch Changes

- [#513](https://github.com/saoudi-h/solar-icons/pull/513) [`b766d76`](https://github.com/saoudi-h/solar-icons/commit/b766d7630624520b819a05a1a3837c4d5f66d4e7) Thanks [@saoudi-h](https://github.com/saoudi-h)! - fix: resolve inline style specificity preventing utility classes from overriding icon size

## 2.0.0-beta.2

### Patch Changes

- [`afce9f9`](https://github.com/saoudi-h/solar-icons/commit/afce9f92c6fb3b0e90caf14a62e27e508f9a3820) Thanks [@saoudi-h](https://github.com/saoudi-h)! - update readme files

## 2.0.0-beta.1

### Patch Changes

- [#504](https://github.com/saoudi-h/solar-icons/pull/504) [`3723c12`](https://github.com/saoudi-h/solar-icons/commit/3723c12f5e096ff2670067a0d3df9960990c31dc) Thanks [@saoudi-h](https://github.com/saoudi-h)! - fix: update airbuds and radial-blur icons (fix stroke width and styles)

## 2.1.1

### Patch Changes

- [#461](https://github.com/saoudi-h/solar-icons/pull/461) [`da571b7`](https://github.com/saoudi-h/solar-icons/commit/da571b744d1253dbf0e37d81f161a8645c6ae4b9) Thanks [@saoudi-h](https://github.com/saoudi-h)! - fix: logout Bold icon

## 2.1.0

### Minor Changes

- [#379](https://github.com/saoudi-h/solar-icons/pull/379) [`9c9977c`](https://github.com/saoudi-h/solar-icons/commit/9c9977cd9011a51aa76d7bd2bce44962cf128702) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Fix spelling errors and rename icons across the monorepo. This includes correcting typos like Magnifer -> Magnifier and providing deprecated aliases for backwards compatibility.

### Patch Changes

- [#379](https://github.com/saoudi-h/solar-icons/pull/379) [`9c9977c`](https://github.com/saoudi-h/solar-icons/commit/9c9977cd9011a51aa76d7bd2bce44962cf128702) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Fix: properly generate deprecated aliases for JSDoc (force release).

- [#379](https://github.com/saoudi-h/solar-icons/pull/379) [`9c9977c`](https://github.com/saoudi-h/solar-icons/commit/9c9977cd9011a51aa76d7bd2bce44962cf128702) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Fix: properly generate @deprecated JSDoc for aliased icons and ensure they are exported.

- chore: graduation from beta to stable release

## 2.1.0-beta.3

### Patch Changes

- fix: implement dynamic alias generation for compound names (e.g. MinimalisticMagnifer) and remove generated files from git tracking

## 2.1.0-beta.2

### Patch Changes

- Fix: properly generate deprecated aliases for JSDoc (force release).

## 2.1.0-beta.1

### Patch Changes

- Fix: properly generate @deprecated JSDoc for aliased icons and ensure they are exported.

## 2.1.0-beta.0

### Minor Changes

- Fix spelling errors and rename icons across the monorepo. This includes correcting typos like Magnifer -> Magnifier and providing deprecated aliases for backwards compatibility.

## 2.0.3

### Patch Changes

- [`5087588`](https://github.com/saoudi-h/solar-icons/commit/5087588f42724808f4b8914ae02806c9bcb601fc) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Update tsdown config to generate proper lib/\* exports structure

## 2.0.2

### Patch Changes

- [`7b2cd99`](https://github.com/saoudi-h/solar-icons/commit/7b2cd9972cd11433dfe3b6aae84ae12ae8bd21c1) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Refactor icon generation system with improved file structure and naming

## 2.0.1

### Patch Changes

- [`a443619`](https://github.com/saoudi-h/solar-icons/commit/a443619233cdc6c0118529e49229a9846331917c) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Optimize tree-shaking with explicit exports and unbundle build.

## 2.0.0

### Major Changes

- [`8d4109c`](https://github.com/saoudi-h/solar-icons/commit/8d4109cf13ef3f371a302016ec4f1fb34aaf4fcb) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Migrate to ESM-only, remove CJS support

## 1.0.0

### Major Changes

- [#2](https://github.com/saoudi-h/solar-icons/pull/2) [`f3d074e`](https://github.com/saoudi-h/solar-icons/commit/f3d074ea1042f1f83167a3e93653c6619b9b715b) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Initial major release: Optimized React package for Solar Icons, supporting flexible imports and improved performance.
