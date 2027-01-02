---
name: solar-icons
description: Add Solar Icons via @solar-icons/cli to any React, Vue, Svelte, Solid, Angular, React Native, Nuxt, Static, vanilla JS, Laravel Blade, Rails, Flutter, or Blazor project. Use when installing @solar-icons/react|vue|svelte|solid|solid-v2|angular|react-native|nuxt|static|js, solar-icons/blade, solar_icons (Rails), flutter_solar_icons, or SolarIcons.Blazor, choosing an icon, picking Bold|Linear|Outline|BoldDuotone|LineDuotone|Broken, or wiring SolarProvider, useSolar, secondaryColor, secondaryOpacity, strokeWidth, color, size. Triggers on solar icons, solar-icons, Icon suffix, kebab-case imports, duotone, and CSS variables --solar-*.
license: MIT
metadata:
    author: saoudi-h
    version: '2.1.0'
allowed-tools: Bash(npx @solar-icons/cli *) Read Grep Glob Bash(pnpm:*)
---

# Solar Icons

Solar Icons is the **maintained distribution of the Solar icon set**, packaged per framework with CSS-variable theming and tree-shakable imports. Source of truth for counts and catalog is `@solar-icons/static` (run `npx @solar-icons/cli overview` for current figures).

- **Site:** https://solar-icons.dev
- **Icons:** https://solar-icons.dev/icons
- **Docs:** https://solar-icons.dev/docs
- **Figma plugin:** https://www.figma.com/community/plugin/1664759238792120976/solar-icons
- **Figma library:** https://www.figma.com/community/file/1700288903247372375/solar-icons-dev-icon-library
- **Packages:** `@solar-icons/react` • `@solar-icons/vue` • `@solar-icons/svelte` • `@solar-icons/solid` • `@solar-icons/solid-v2` • `@solar-icons/angular` • `@solar-icons/react-native` • `@solar-icons/nuxt` • `@solar-icons/static` • `@solar-icons/js` • `@solar-icons/cli` • `@solar-icons/mcp` • `@solar-icons/codemod` • `solar-icons/blade` (Laravel, via Composer) • `solar_icons` (Rails, via RubyGems) • `flutter_solar_icons` (Flutter, via pub.dev) • `SolarIcons.Blazor` (Blazor, via NuGet)

> Install: `npx skills add saoudi-h/solar-icons --skill solar-icons` · CLI: `npx @solar-icons/cli --help`

## When to use

- Adding or migrating an icon library (Lucide, Phosphor, Tabler, Heroicons) and need a Solar replacement.
- Choosing or switching a style: `Bold` • `Linear` • `Outline` • `BoldDuotone` • `LineDuotone` • `Broken`.
- Wiring theming: `SolarProvider`, `useSolar`, `secondaryColor` / `secondaryOpacity`, `strokeWidth`, `color`, `size`, `--solar-*`.
- Debugging missing/duplicated icons, stale `dist/`, or kebab-case import errors.

## Quick decision — Solar vs others

| Need                                | Pick Solar when                                                                          |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| 1 style, minimal bundle             | Lucide is fine; Solar's Linear/Broken are close analogues — see `references/overview.md` |
| 6 styles + duotone as design tokens | **Solar** (editable 1.5 px strokes, duotone accent) or Phosphor                          |
| 4k+ breadth                         | Tabler/Hugeicons — check coverage via `overview` before switching                        |
| Brand logos                         | Solar does **not** ship logos — pair with Simple Icons                                   |

## Packages at a glance (per-file, style in path — generic name)

| Package                     | Import or usage                                                  | Provider                                  | Reference                  |
| --------------------------- | ---------------------------------------------------------------- | ----------------------------------------- | -------------------------- |
| `@solar-icons/react`        | `import { HomeIcon } from "@solar-icons/react/bold/home"`        | `<SolarProvider>` + `useSolar()`          | `references/frameworks.md` |
| `@solar-icons/vue`          | `import { HomeIcon } from "@solar-icons/vue/bold/home"`          | `app.use(SolarIconsPlugin)`               | `references/frameworks.md` |
| `@solar-icons/svelte`       | `import HomeIcon from "@solar-icons/svelte/bold/home"` (default) | Svelte 5 runes                            | `references/frameworks.md` |
| `@solar-icons/solid`        | `import { HomeIcon } from "@solar-icons/solid/bold/home"`        | `SolarProvider` (signal)                  | `references/frameworks.md` |
| `@solar-icons/solid-v2`     | `import { HomeIcon } from "@solar-icons/solid-v2/bold/home"`     | `SolarProvider` (Solid 2 signal)          | `references/frameworks.md` |
| `@solar-icons/angular`      | `import { SolarHomeBold } from "@solar-icons/angular"`           | `<solar-provider>` directive              | `references/frameworks.md` |
| `@solar-icons/react-native` | `import { HomeIcon } from "@solar-icons/react-native/bold/home"` | `alt` → `accessibilityLabel`              | `references/frameworks.md` |
| `@solar-icons/nuxt`         | `nuxt.config: modules: ["@solar-icons/nuxt"]`                    | `provider: true` default                  | `references/frameworks.md` |
| `@solar-icons/static`       | `import { HomeBoldIcon } from "@solar-icons/static/bold/home"`   | none; the export is an SVG string         | `references/frameworks.md` |
| `@solar-icons/js`           | `import { createIcons, HomeBoldIcon } from "@solar-icons/js"`    | DOM helper                                | `references/frameworks.md` |
| `solar-icons/blade`         | `<x-solar-bold-home />`                                          | config defaults (`solar-icons-blade.php`) | `references/frameworks.md` |
| `solar_icons`               | `<%= solar_icon("home", weight: "bold") %>`                      | config defaults (`SolarIcons.configure`)  | `references/frameworks.md` |
| `SolarIcons.Blazor`         | `<HomeBoldIcon Size="24" />`                                     | CSS variables and per-icon parameters     | `references/blazor.md`     |
| `flutter_solar_icons`       | `HomeBoldIcon()`                                                 | `SolarProvider` widget + per-icon params  | `references/frameworks.md` |

Top-level alternative (style in name, single import): `import { HomeBoldIcon } from "@solar-icons/react"` — see `references/frameworks.md`. Rule: **kebab-case** (`bold/home`, `bold-duotone/arrow-up`). `Bold/Home` is stale (V2-13). If imports fail after a catalogue update, rebuild the package.

## Workflow — add icons to a project

1. **Detect framework** (`package.json`): `react` → `@solar-icons/react`, `vue` → `@solar-icons/vue`, `svelte` → `@solar-icons/svelte`, `solid-js` 2.x (or `@solidjs/web` present) → `@solar-icons/solid-v2`, `solid-js` 1.x → `@solar-icons/solid`, `@angular/core` → `@solar-icons/angular`, `react-native` → `@solar-icons/react-native`, `nuxt` → `@solar-icons/nuxt`, none → `@solar-icons/static` or `@solar-icons/js`. Laravel (`composer.json` + `illuminate/*`) → `solar-icons/blade` via `composer require solar-icons/blade`. Flutter (`pubspec.yaml` + Flutter SDK) → `flutter_solar_icons` via `flutter pub add flutter_solar_icons`. Rails (`Gemfile` + Rails) → `solar_icons` via `bundle add solar_icons`. Blazor (`.csproj` plus `.razor` components) → `SolarIcons.Blazor` via `dotnet add package SolarIcons.Blazor` (details in `references/blazor.md`).
2. **Install** with the project's package manager; respect its `packageManager` field.
3. **Search** via CLI (offline, no API key):
    ```bash
    npx @solar-icons/cli search "shopping cart" --limit 20
    npx @solar-icons/cli search "arrow" --limit 10 --style linear --json
    npx @solar-icons/cli search "home" --framework react   # with import snippet
    ```
4. **Pick a style**: static page → per-file import; toggle/state → `dynamic` + a PascalCase `weight` prop such as `weight="Linear"`.
5. **Get snippet / SVG**:
    ```bash
    npx @solar-icons/cli get home --style bold --framework react
    npx @solar-icons/cli get home --style linear --out ./src/icons/home.svg --json
    npx @solar-icons/cli info arrow-up --json   # all frameworks + styles + CDN
    ```
6. **Wire provider** if you need global tokens: use `references/frameworks.md` for `--solar-*`, or `references/blazor.md` for Blazor. Never pass raw `style` overrides when provider tokens suffice.
7. **Verify** the import in the application and run its normal typecheck and test commands.

## CLI — single source of truth

All catalog data comes from `@solar-icons/static` (not hardcoded):

```bash
npx @solar-icons/cli overview --json   # current catalog, packages, and project links
npx @solar-icons/cli list --category home --limit 20 --json
npx @solar-icons/cli categories --json
npx @solar-icons/cli styles --json
```

`--json` is machine-readable for agents and the published `@solar-icons/mcp` server. The MCP server exposes search, get, list, info, overview, category, and style tools; it is not a separate catalog to maintain.

## Core rules (don’t guess)

- **Per-file imports use a generic component name.** `HomeIcon` from `@solar-icons/react/bold/home`; use `HomeBoldIcon` only from the package root. For runtime switching use `import { HeartIcon } from "@solar-icons/react/dynamic"` + `weight="Linear"`.
- **Duotone props are optional:** `secondaryColor` and `secondaryOpacity` (default `0.5`). Only `BoldDuotone` / `LineDuotone` honor them.
- **Stroke width** only applies to `Linear`, `Broken`, and `LineDuotone` (default `1.5`).
- **After renaming a style dir, rebuild** — `dist/` is stale until `pnpm build`.
- **Angular host class:** static icons own `solar solar-{kebab}-{style}`; dynamic components follow the framework guide in `references/frameworks.md`.
- **Static sprite rule:** symbol IDs are `{kebab-name}-{style}`, for example `<svg><use href="#home-bold" /></svg>` after inlining the sprite. Use `alt` on an `<img>` for a standalone SVG.

## Provider quick ref

```tsx
// React / Solid TSX — CSS variables on the wrapper
;<SolarProvider
    color="currentColor"
    size={24}
    strokeWidth={1.5}
    secondaryColor="#888"
    secondaryOpacity={0.5}>
    <HomeIcon /> {/* from "@solar-icons/react/bold/home" */}
</SolarProvider>

// Dynamic switching (weight values are PascalCase)
import { HeartIcon } from '@solar-icons/react/dynamic'
;<HeartIcon weight="Linear" />
```

For framework specifics, load `references/frameworks.md`; load `references/blazor.md` for Blazor.

## Troubleshooting

- `Cannot find module '@solar-icons/react/Bold/Home'` → rename to `@solar-icons/react/bold/home` and rebuild the package.
- Transparent 24×24 PNG → use the clean SVG source from `@solar-icons/static` and snapshot only after inlining computed styles.
- `svelte` or `ngc` errors after a bump → see `references/troubleshooting.md` for the TS6/TS7 split.
- Icon count drift → compare `npx @solar-icons/cli overview` with `pnpm check:icon-inventory`; regenerate derived files with `pnpm catalog:sync` in the monorepo.

More: `references/troubleshooting.md`.

## Further reading

- `references/overview.md` — catalog, licenses, attribution, and design-tool links
- `references/frameworks.md` — framework matrix, import shapes, providers, and peer ranges
- `references/catalog.md` — categories, tags, search semantics, and CLI as source
- `references/blazor.md` — Blazor installation, components, and provider behavior
