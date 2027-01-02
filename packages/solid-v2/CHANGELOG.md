# @solar-icons/solid-v2

## 2.3.1

### Patch Changes

- [#826](https://github.com/saoudi-h/solar-icons/pull/826) [`71a71b4`](https://github.com/saoudi-h/solar-icons/commit/71a71b462c03160f0dd4fa4b269f746e0ba5fc0e) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Embed the public package registry in CLI and MCP overviews, correct Figma alias migrations and catalogue attribution, and fix the packed codemod by externalizing its runtime TypeScript dependency.

## 2.3.0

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

## 2.2.0

### Minor Changes

- [#765](https://github.com/saoudi-h/solar-icons/pull/765) [`d8b0515`](https://github.com/saoudi-h/solar-icons/commit/d8b05151781eb068b06492a7e0ac8cedd3b37988) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 1,692 icon families (10,152 SVGs), normalize `*-off` icons, and standardize modifier suffixes:
  
  - Add 96 new icon families across all 6 canonical styles (`Bold`, `BoldDuotone`, `Broken`, `Linear`, `LineDuotone`, `Outline`):
    - Media rewind intervals ([#763](https://github.com/saoudi-h/solar-icons/issues/763)): `rewind-20-seconds-back`, `rewind-20-seconds-forward`, `rewind-30-seconds-back`, `rewind-30-seconds-forward`.
    - Slashed `*-off` states ([#764](https://github.com/saoudi-h/solar-icons/issues/764) and completions): `restart-off`, `refresh-off`, `repeat-off`, `bot-off`, `bug-off`, `flashlight-off`, `globe-off`, `keyboard-off`, `megaphone-off`, `mouse-off`, `pen-off`, `pin-off`, `server-off`, `radio-off`, `route-off`, `screen-share-off`, `umbrella-off`, `wrench-off`.
    - Animals starter batch ([#761](https://github.com/saoudi-h/solar-icons/issues/761)): `bird`, `dog`, `paw-print`, `rabbit`, `turtle`, `snail`, `owl`, `feather`, `squirrel`, `butterfly`.
    - Modifier family completions (`64` icons): `*-x`, `*-plus`, `*-minus`, `*-check`, `*-lock`, `*-pen`, `*-cog`, `*-sync`, `*-search`, `*-clock` variants across existing parent families.
  - Normalize all 14 legacy `*-off` icons (`wi-fi-off`, `heart-off`, `star-off`, `map-point-off`, `bookmark-off`, `eye-off`, `shield-off`, `microphone*-off`, `webcam-off`, `volume-off`, `cloud-off`) to the unified top-left-to-bottom-right (`\`) diagonal slash across all 6 styles, and harmonize `*-off` `LineDuotone` variants to 50% subject opacity with a 100% slash.
  - Standardize 42 existing modifier icon names to geometric suffixes (`-x`, `-plus`, `-minus`, `-off`) while retaining every previous name as a generated `deprecatedAliases` export until v3.

## 2.1.0

### Minor Changes

- [#758](https://github.com/saoudi-h/solar-icons/pull/758) [`f937168`](https://github.com/saoudi-h/solar-icons/commit/f9371684c464b40b20786e145b60cb759aebeced) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand catalogue to 1,596 icon families (9,576 SVGs):
  
  - Add 20 new `Sports` icon families across all 6 canonical styles (`Bold`, `BoldDuotone`, `Broken`, `Linear`, `LineDuotone`, `Outline`): `sport-shoe`, `footprints`, `kettlebell`, `biceps-flexed`, `jump-rope`, `yoga-mat`, `baseball`, `ping-pong`, `hockey`, `cricket`, `tennis-racket`, `skiing`, `boxing-glove`, `kayak`, `bow-arrow`, `fishing-rod`, `swimming-pool`, `whistle`, `sport-field`, and `flag-checkered`.
  
  - Fix open stroke endpoints to use round caps in 9 `tools` icons: `opacity` (Broken, Linear), `contrast` (Linear, LineDuotone), `flat-brush` (Linear, LineDuotone), `exclude` (Linear) and `subtract-minimalistic` (Linear, LineDuotone).

## 2.0.1

### Patch Changes

- [#755](https://github.com/saoudi-h/solar-icons/pull/755) [`4638a31`](https://github.com/saoudi-h/solar-icons/commit/4638a31866fd7d30afd1c204d22279c504eab809) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Require stable `solid-js` and `@solidjs/web` `^2.0.0` peer dependencies and update README for the stable Solid 2 release.
