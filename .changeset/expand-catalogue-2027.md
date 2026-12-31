---
'@solar-icons/angular': minor
'@solar-icons/cli': minor
'@solar-icons/js': minor
'@solar-icons/mcp': minor
'@solar-icons/nuxt': minor
'@solar-icons/react': minor
'@solar-icons/react-native': minor
'@solar-icons/solid': minor
'@solar-icons/solid-v2': minor
'@solar-icons/static': minor
'@solar-icons/svelte': minor
'@solar-icons/vue': minor
---

Expand catalogue to 2,027 icon families (12,162 SVGs):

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
- Normalize 24 legacy icon names to geometric suffixes: `add*` becomes `plus*` (`add`, `add-circle`, `add-square`, `add-folder`, `remove-folder`, `home-add-angle`), `close*` and `*-cross*` become `x*` (`close`, `close-circle`, `close-square`, `alarm-turn-off`, `call-cancel`, `call-cancel-rounded`, `folder-error`, `suspension-cross`, `text-underline-cross`, `user-cross-rounded`, `list-cross-minimalistic`), and `muted` becomes `volume-x`. Every previous name is retained as a generated `deprecatedAliases` export until v3. The `figma` and `win-rar` brand marks are removed and retained as aliases to `pen-tool` and `file-zip`; `gameboy` becomes `handheld-console`, `i-phone` becomes `smartphone-notch`, and `trash-bin-trash` becomes `trash-bin`. The `bill-2` icon moves from the `list` category to `money` (name unchanged).
