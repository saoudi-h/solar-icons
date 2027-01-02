# Changelog

## 2.7.1

- Embed the public package registry in CLI and MCP overviews, correct Figma alias migrations and catalogue attribution, and fix the packed codemod by externalizing its runtime TypeScript dependency.

## 2.7.0

- Expand catalogue to 2,027 icon families (12,162 SVGs)

## 2.6.0

- Expand catalogue to 1,692 icon families (10,152 SVGs), normalize `*-off` icons, and standardize modifier suffixes

## 2.5.0

- Expand catalogue to 1,596 icon families (9,576 SVGs)

## 2.4.0

- Expand catalogue to 1,576 icon families (9,456 SVGs)

## 2.3.1

- Fix the secondary tone of duotone icons rendering lighter than intended on about 300 icons (for example `printer` in Bold Duotone). The secondary opacity was applied on the group and again on each element inside it, so it multiplied (0.25 instead of 0.5 by default). It is now applied once per accent layer, so `--solar-secondary-opacity` means what it says.

## 2.3.0

- Add 38 community icon families from contributor Grand Magus and align waterdrop

## 2.2.0

- Add 28 new icons across 12 categories (1,479 icons across six styles, 8,874 SVG variations).

## 2.1.1

- Restore the corrected catalogue artwork, including editable line shapes and dashed details, from the maintained Figma source. No icons are added or removed.

## 2.1.0

- `SolarIcons::Icons::*` constants (one frozen constant per icon, autoloaded) and `SolarIcons::Weights::*` for the six styles; `solar_icon` accepts both anywhere it accepts strings.

## 2.0.0

Initial Rails release, aligned with the 2.x line of the other packages: `solar_icon` view helper with the six styles, size, stroke-width, duotone secondary color and opacity, accessible `alt` labels, class merging, configuration defaults, and 8,706 canonical SVGs generated from `@solar-icons/static`.
