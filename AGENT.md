---
name: 'solar-icons'
type: 'monorepo'
status: 'active'
---

# AGENT CONTEXT: solar-icons

## 🧠 Context & Objectives

Solar Icons is a public icon library: 2,027 unique icons × 6 styles (Bold, BoldDuotone, Broken, Linear, LineDuotone, Outline) = 12,162 SVG variations. Packaged for React, React Native, Vue, Nuxt, Svelte 5, SolidJS, Angular 17+, Flutter, Rails, and Blade. Original 480 Design artwork and corrections are CC BY 4.0; new original icons and package code are MIT. Maintainer: Saoudi Hakim. Public site: https://solar-icons.dev.

For authoritative inventory counts and update steps, follow `docs/ICON-INVENTORY-WORKFLOW.md` and run `pnpm exec tsx scripts/check-icon-inventory.ts`.

## ⚙️ Workflow & Preferences

- **Commits:** Conventional Commits enforced by `@commitlint/config-conventional` (`build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`). Scope = `apps/*` or `packages/*` name; omit when touching 3+ workspaces or root tooling. Never use subject-based scopes. One focused commit per change.
- **PRs & branches:** Changes go via PRs targeting `main`, each linked to a GitHub issue. Never push or merge directly to `main` locally (Changesets release PRs excepted).
- **Versioning & publishing:** Changesets (`docs/RELEASE-PROCEDURE.md` is the single executable checklist). `2.0.0`+ is stable on `latest`; prereleases use `pre` mode on `main` (`beta` tag; `beta` branch is historical). Never run `pnpm release`, `changeset publish`, or `npm publish` locally — CI publishes on push to `main`. Merging a non-private package whose version is not on npm publishes it; a changeset on a prerelease base version computes the stable one. Keep unreleased packages `private: true`.
- **Cross-language releases:** Every package keeps its own version (major shared). A changeset for `@solar-icons/static` drives `scripts/bump-polyglot-packages.ts --from-static` in `pnpm version-packages` (and `solar-icons/blade` `sync-static.yml`). Never hand-bump polyglot packages or run `pnpm polyglot:bump` on top.
- **Language: English only — no exceptions.** All repo files (including gitignored worklogs, `AGENT.md`, `TASKS.md`, comments, commit messages, docs) must be English regardless of conversation language. Fix pre-existing non-English content immediately.
- **Public voice:** Use "we" for project decisions, review, and contribution guidance; reserve the maintainer's name for ownership/attribution.
- **Pre-commit & ground truth:** Husky + `lint-staged` at root (per-package `lint-staged.config.mjs`). `AGENT.md` is not a journal (history belongs in `.autonomos/worklogs/`, task state in `.autonomos/TASKS.md`). When docs are unclear, clone/read upstream source.

## 🏗 Stack & Architecture

- **Runtime & orchestration:** pnpm (`packageManager` in `package.json`), Node 26 (`.nvmrc` / `engines`), Turborepo 2.x (`build`, `dev`, `clean`, `typecheck`, `lint`, `format`, `pre-commit`, `test`).
- **Language & tooling:** TypeScript 7 (native `tsc`), ESM-only. `vue` / `svelte` / `nuxt` / `angular` / `codemod` keep TypeScript 6 for DTS toolchains that consume the TS JS API. Shared presets: `@tala-tools/oxlint`, `@tala-tools/oxfmt`, `@tala-tools/tsconfig`.
- **Format & lint order:** Format first, lint last (`oxfmt --write` → `oxlint --fix`). Lint is the gated check. Tests run on Vitest.
- **Docs site:** TanStack Start + Fumadocs (`apps/docs-start`), prerendered for Cloudflare Worker; `apps/vercel-redirect` redirects the legacy domain.

## 📁 Key Directories

- `packages/core` — private source of truth for SVGs, metadata, types, and codegen helpers.
- `packages/{react,react-native,vue,nuxt,svelte,solid,solid-v2,angular}` — public npm framework packages (`packages/solid-v2` targets Solid 2 as a deliberate duplicate of `solid`).
- `packages/{static,js,cli,mcp,codemod}` — public non-framework/tooling packages (`@solar-icons/react-perf` is deprecated/removed; downloads still summed on docs homepage).
- `packages/{flutter,rails}` — non-workspace polyglot packages (`flutter_solar_icons` on pub.dev; Ruby gem `solar_icons`). `solar-icons/blade` lives in a separate repo.
- `apps/docs-start` & `apps/*-app` (including `apps/solid-v2-app`) — docs site and local visual test apps (test apps are excluded from CI).
- `scripts/` — root catalogue/release checks (`scripts/AGENT.md`).
- The Figma, Framer and Webflow plugins live in the private `solar-icons-exp` workshop repository; this
  repository keeps their catalogue and `registry.json` as the read-only source they build from.
- `.autonomos/` & `.{agent,agents,claude,clinerules,opencode}/` — Autonomos workflow and harness mirrors.

## Browser automation (Camoufox)

Default agent browser is the T3 Code integrated browser. When a site
blocks it (typical: Google properties such as YouTube Studio or Gmail
rejecting the Electron signature), use Camoufox instead: MCP server
`camoufox` registered in T3 Code and Muse, driven by
`~/projects/one-for-all/scripts/camoufox_mcp.py`. Persistent named
sessions live outside repos in
`~/.local/share/one-for-all/browser-profiles/<name>/` (known session:
`google`, already logged in). Full rule: one-for-all `ENVIRONMENT.md`,
section "Navigateur pour les agents (Camoufox)". Never send passwords
through MCP tools: the user types secrets in the Camoufox window.

## ⚠️ Known Constraints

- **Maintained Figma source & plugin framing:** Corrected Figma workspace is the visual source of truth. The public Community surfaces are the plugin at https://www.figma.com/community/plugin/1664759238792120976 and the library at https://www.figma.com/community/file/1700288903247372375/solar-icons-dev-icon-library; keep the 480 Design Community link as attribution. Present Solar Icons as the maintained distribution with standardized SVGs, editable 1.5px strokes (Linear/Broken/LineDuotone), and package parity.
- **Naming:** Current version line is `"v2"` (never `"v3"`). Docs install snippets stay unpinned while stable.
- **Codegen contract (Path A):** Framework `scripts/parser-hook.ts` and `generate-assets.ts` import helpers from `@solar-icons/core` (`dist/`), never relative `../../core/src/` paths. Style dirs are kebab-case (`bold/`); rebuild (`pnpm build`) after renames. `copy:licenses` copies root `LICENSE` files on build.
- **Static CSS classes:** Web framework static icons emit `solar solar-{kebabName}-{kebabStyle}`; dynamic icons emit `solar solar-{kebabName}`.
- **Fresh clone & testing:** Run `pnpm --filter @solar-icons/docs-start build` before first `typecheck`. Pair Vitest unit tests with visual checks in demo apps (`apps/*-app`). Before publishing npm packages, pack and smoke-test documented subpaths + `publint`.
