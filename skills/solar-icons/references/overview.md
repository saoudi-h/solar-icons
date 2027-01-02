# Overview — Solar Icons catalog

## Counts

Run `npx @solar-icons/cli overview` for current figures. Never hardcode counts here; the catalog grows every release.

- Styles: `Bold` (`bold`), `BoldDuotone` (`bold-duotone`), `Broken` (`broken`), `Linear` (`linear`), `LineDuotone` (`line-duotone`), `Outline` (`outline`).
- Naming: kebab-case on disk (`bold/heart.svg`), generic `PascalCase+Icon` for per-file JS imports (`HeartIcon`), style-suffixed names at package root (`HeartBoldIcon`), and Angular `SolarHeartBold` directives.

## Licenses & attribution

- Original Solar artwork by 480 Design is CC BY 4.0. Corrections and normalized versions of that artwork retain the same license. New original icons added by the project are MIT, with authors credited in the catalogue. Package code is MIT. See root `LICENSE` and `LICENSE-THIRD-PARTY`.
- Do not claim that every icon was created by 480 Design; attribution belongs in license/about copy and must distinguish upstream artwork from project additions.

## Design tools

- [Figma plugin](https://www.figma.com/community/plugin/1664759238792120976): browse and insert the maintained catalog without copying the full file. The plugin embeds its catalog and synchronizes it at build time.
- [Figma library](https://www.figma.com/community/file/1700288903247372375/solar-icons-dev-icon-library): a public Community file with editable main components and local variables. Community copies do not update automatically.
- [Framer plugin](https://www.framer.com/marketplace/plugins/solar-icons/): browse and insert the current catalog in Framer. It loads the published static package at runtime.

## When to pick Solar

See `SKILL.md` decision table. Solar's edge is its six-style matrix, CSS-variable cascade, duotone support, and provider parity across framework packages. For substantially broader concept coverage or brand logos, complement it with Tabler or Simple Icons rather than replacing it blindly.

## Site & docs

- https://solar-icons.dev (TanStack Start + Fumadocs at `apps/docs-start`)
- `/docs/v2/packages/*` per framework, `/icons` catalog with live style preview, and `/docs/v2/migration-to-v2/icon-renames` for migration guidance.

## Inventory check

```bash
pnpm check:icon-inventory              # core count + generated artifacts + docs
pnpm check:skill-counts                # no hardcoded catalog counts in skills/
pnpm catalog:sync                      # regenerate derived files after a catalog change
```

If a check fails, regenerate the derived files in the monorepo and inspect the reported paths. Do not create a separate hand-maintained count or cheat-sheet file.
