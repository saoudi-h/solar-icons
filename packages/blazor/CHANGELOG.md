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

- `SolarProvider` sets the Solar CSS variables on a `display: contents` wrapper and supports `@bind-` on each value.
- `SolarContext` cascades to descendants, which read the values and change them with `SetColorAsync` and the other setters in interactive render modes.

## 2.0.1

- The package description and README no longer describe the package as an unreleased preview, and the installation instructions use NuGet.org.

## 2.0.0

- Native Blazor components for the full catalogue, generated static and dynamic styles, compatibility aliases, accessibility, CSS theming, and duotone controls.
- Catalogue drift checks, a Blazor playground, rendering verification, and independent NuGet consumption and trimming probes.
- .NET 8 library target with .NET 8 and .NET 10 rendering and trimmed WebAssembly validation.
- TypeScript generation, a separate playground under `apps/blazor-app`, compilation measurements, and static/dynamic comparisons for 1, 50, and all icons.
- Attribute-escaping checks, qualified-name coexistence with another icon library, and browser verification of published consumers.

The version follows the 2.x line of the other packages. The project maintainer owns maintenance and publishing, which run from this repository's CI.
