# Framework matrix — Solar Icons

Use the package matching the application's framework. Per-file imports put the style in the path and use a generic component name; root imports put the style in the component name.

| Package                     | Framework          | Import or usage                                                               | Component name                                   | Provider                                                                           | Peer                                             |
| --------------------------- | ------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------ |
| `@solar-icons/react`        | React 18+          | `import { HomeIcon } from "@solar-icons/react/bold/home"`                     | `HomeIcon` (`HomeBoldIcon` at root)              | `<SolarProvider>` + `useSolar()`                                                   | `react` / `react-dom`                            |
| `@solar-icons/vue`          | Vue 3+             | `import { HomeIcon } from "@solar-icons/vue/bold/home"`                       | `HomeIcon` (`HomeBoldIcon` at root)              | `app.use(SolarIconsPlugin)` writes `--solar-*` on `document.body`                  | `vue`                                            |
| `@solar-icons/svelte`       | Svelte 5 (runes)   | `import HomeIcon from "@solar-icons/svelte/bold/home"`                        | `HomeIcon` (`HomeBoldIcon` at root)              | `$bindable` provider                                                               | `svelte >=5.0.0`                                 |
| `@solar-icons/solid-v2`     | Solid 2            | `import { HomeIcon } from "@solar-icons/solid-v2/bold/home"`                  | `HomeIcon` (`HomeBoldIcon` at root)              | `SolarProvider` (Solid 2 signal)                                                   | `solid-js`, `@solidjs/web` (`^2.0.0`)            |
| `@solar-icons/solid`        | SolidJS 1.6+       | `import { HomeIcon } from "@solar-icons/solid/bold/home"`                     | `HomeIcon` (`HomeBoldIcon` at root)              | `SolarProvider` (signal)                                                           | `solid-js` (`^1.6.0`)                            |
| `@solar-icons/angular`      | Angular 17+        | `import { SolarHomeBold } from "@solar-icons/angular"`                        | `SolarHomeBold` (no Icon suffix, `Solar` prefix) | `<solar-provider>`                                                                 | `@angular/core` 17+                              |
| `@solar-icons/react-native` | RN 0.72+           | `import { HomeIcon } from "@solar-icons/react-native/bold/home"`              | `HomeIcon` + `alt` accessibility label           | `SolarProvider` (React Context)                                                    | `react-native` + `react-native-svg`              |
| `@solar-icons/nuxt`         | Nuxt 3+            | `nuxt.config: modules: ["@solar-icons/nuxt"]`                                 | auto-import `SolarHomeBoldIcon`                  | module injects `SolarState` + `--solar-*` on `document.body`                       | `nuxt` + `vue`                                   |
| `@solar-icons/static`       | any / no framework | `import { HomeBoldIcon } from "@solar-icons/static/bold/home"`                | `HomeBoldIcon` (SVG string)                      | none                                                                               | none                                             |
| `@solar-icons/js`           | vanilla JS         | `import { createIcons, HomeBoldIcon } from "@solar-icons/js"`                 | N/A (DOM)                                        | CSS-variable helper                                                                | none                                             |
| `solar-icons/blade`         | Laravel 9+ (Blade) | `<x-solar-bold-home />` or `<x-solar-icon name="home" weight="bold" />`       | component tag                                    | config defaults (`solar-icons-blade.php`) + `SolarIcon` enum                       | `blade-ui-kit/blade-icons`, `illuminate/support` |
| `solar_icons`               | Rails 7+ (ERB)     | `<%= solar_icon("home", weight: "bold") %>`                                   | `solar_icon` view helper                         | config defaults (`SolarIcons.configure`) + `SolarIcons::Icons`/`Weights` constants | Ruby 3.1+, `activesupport >= 7.0`                |
| `SolarIcons.Blazor`         | .NET 8+ Blazor     | `<HomeBoldIcon />` or `<HomeIcon Weight="IconWeight.Bold" />`                 | PascalCase components and weights                | CSS variables and per-icon parameters                                              | `Microsoft.AspNetCore.Components.Web`            |
| `flutter_solar_icons`       | Flutter 3.32+      | `HomeBoldIcon()` (static) or `HomeIcon(style: SolarIconStyle.bold)` (dynamic) | `HomeBoldIcon` + style param                     | `SolarProvider` widget + per-icon params                                           | `flutter`, `flutter_svg`                         |

Also: `@solar-icons/core` (private, source of truth), `@solar-icons/cli` (offline catalog and snippets), `@solar-icons/mcp` (MCP tools), and `@solar-icons/codemod` (conservative V2 migration).

Framework guides are published under `https://solar-icons.dev/docs/v2/packages/`; Blazor-specific notes are in `references/blazor.md`.

## Solid 1 vs Solid 2 detection

- `solid-js` `2.x` (or `@solidjs/web` present in `package.json`) → install `@solar-icons/solid-v2` (and pass `--framework solid-v2` in `@solar-icons/cli`).
- `solid-js` `1.x` → install `@solar-icons/solid` (and pass `--framework solid` in `@solar-icons/cli`).
- Import paths, component names, props, CSS variables, and CSS classes match between both packages; `v2` in `@solar-icons/solid-v2` is the Solid major version, not the Solar Icons major.

## Common provider tokens (web)

`--solar-color` (default `currentColor`), `--solar-size` (`24`), `--solar-stroke-width` (`1.5`), `--solar-secondary-color`, `--solar-secondary-opacity`. Set them on a `SolarProvider` wrapper (or `document.body` for Vue/Nuxt) and consume them through CSS inheritance. React Native resolves values in JavaScript instead of CSS variables.

## Dynamic vs static

- **Static (default):** one style per import, tree-shakable. CSS class `solar solar-{kebab}-{style}`.
- **Dynamic:** import the icon from the package's `dynamic` path and pass a PascalCase `weight` prop (`"Bold" | "Linear" | "Outline" | "BoldDuotone" | "LineDuotone" | "Broken"`). Dynamic container class is `solar solar-{kebab}` (no style suffix) — style varies at runtime. Flutter uses `SolarIconStyle` instead.

## Import casing

Always use kebab-case paths: `@solar-icons/react/bold/heart`, not `Bold/Heart`. After a rename or catalogue update, rebuild the package so `dist/` is refreshed.
