# @solar-icons/cli

CLI for Solar Icons — 2,027 icons × 6 styles. Search, get and list icons locally (offline) via `@solar-icons/static`. Designed as the single source of truth for agent skills and `@solar-icons/mcp`.

```bash
pnpm add -D @solar-icons/cli
# or without install
npx @solar-icons/cli search "home" --limit 10 --json
```

## Commands

```bash
solar-icons search <query> [--limit 20] [--style linear] [--category ui] [--framework react] [--json]
solar-icons get <name> [--style linear] [--framework react] [--out file.svg] [--json]
solar-icons list [--category ui] [--style linear] [--json] [--limit 50]
solar-icons info <name> [--json]
solar-icons categories [--json]
solar-icons styles [--json]
solar-icons overview [--json]
```

All `--json` outputs are machine-readable (for agents / MCP). External package versions that are not present in the monorepo, currently Blade, are reported as `unknown` in JSON and `n/a` in text output.

Framework snippet examples: `react` → `import { HomeIcon } from "@solar-icons/react/bold/home"`, `vue`, `svelte`, `solid`, `solid-v2`, `angular` (`SolarHomeBold`), `react-native`, `nuxt`, `static`, `js`, `blade` (`<x-solar-bold-home />`), `rails` (`<%= solar_icon("home", weight: "bold") %>`), `flutter` (`HomeBoldIcon()`), `blazor` (`<HomeBoldIcon Size="24" />`).

## Blazor

`SolarIcons.Blazor` is published on NuGet. Use `--framework blazor` in the CLI or `framework: "blazor"` in MCP search/get tools for Razor examples. Static components include the style in their name, such as `<HomeLinearIcon Size="24" />`, under `@using SolarIcons.Blazor`.
