# PROJECT TASKS & ROADMAP

> **LEGEND**
> **Priority:** [🔴 Critical] [🟠 High] [🔵 Medium] [⚪ Low]
> **Complexity:** [S] Small (1h), [M] Medium (4h), [L] Large (1-2 days), [XL] Huge (Planning req.)
> **Status:** [ ] Todo, [/] In Progress, [x] Done, [!] Blocked

> **V2 plan source:** `packages/core/V2_roadmap.md` (untracked, French, internal working draft). TASKS.md is the canonical task list — new tasks can be added, removed, or refined as discoveries are made. The roadmap is not a strict contract.

## 🚧 Active

- [/] **[DOCS-I18N]** Translate the documentation into a small set of locales, one page per language, generated at build time. Done: ADR-002 accepted after an independent review, the 57 English pages moved to `content/docs/en/`, locale-aware loader, dynamic `<html lang>`, `translate="no"` on code blocks, `check:i18n` freshness script, git dates preserved across the move (sitemap byte-identical), `fetch-depth: 0` in the deploy workflow. Left: French pilot, then the first batch (fr, es, pt-BR, de, zh-CN), then `ja`; internal-link rewrite, language switcher, per-locale search index, OG images, and a named reviewer per locale as the gate for `reviewed: true`. RTL, `zh-Hant` and `hi` are postponed. `Priority: 🟠` `Complexity: XL` *See `.autonomos/decisions/ADR-002-docs-i18n-strategy.md`, worklogs/2026-12-08-DOCS-I18N.md*

- [/] **[CI-BUILD-PERF]** Make package builds and CI fast and trustworthy: the two release lots of 2026-11-10/11 cost two days of wait-and-retry. Done: build and publint quadratic costs patched (PR #714, upstream rolldown-plugin-dts#360), one Turbo run with cheap checks first, Blazor expensive checks gated, Renovate rebase noise cut and majors behind dashboard approval, early `Generated files` drift job (`pnpm catalog:check`), dts generators compared (no change), `angular` build 67 s to 46 s (one `ngc` pass plus a comment-stripping script, output byte-identical), `vue` build 52 s to 28 s (explicit `VNode` return type on generated icons, same published types) (all stacked on #714). Left: `vue` typecheck 40 s (checks the 9k generated icons through `src/index.ts`), other over-strict gates, and checking real CI timings after merge. Measure first, least complex change, no build-system rewrite. `Priority: 🔴` `Complexity: L` *See worklogs/2026-11-11-CI-BUILD-PERF.md*

- [/] **[DUOTONE-OPACITY-COMPOUND]** Fix duotone secondary opacity applied on both `<g>` and children (static, js, rails, docs previews); add regression tests and regenerate outputs. `Priority: 🔴` `Complexity: M` *Issue: #724. See worklogs/2026-11-13-DUOTONE-OPACITY-COMPOUND.md*

- [/] **[RELEASE-INTENT]** Declaration-driven releases from `@solar-icons/static` across Blade, Blazor, Flutter, and Rails; PRs merged, next static release pending end-to-end. `Priority: 🟠` `Complexity: M` *See worklogs/2026-11-12-RELEASE-INTENT.md*

- [/] **[BLAZOR-INTEGRATE]** Integrate PR #637 (`SolarIcons.Blazor`, issue #632) on `feat/blazor-package`; local checks green, maintainer publication decisions pending. `Priority: 🟠` `Complexity: L` *Issue: #632, PR #637. See worklogs/2026-11-12-BLAZOR-INTEGRATE.md*

- [/] **[DOMAIN-MIGRATION]** Migrate docs site from `solar-icons.vercel.app` to `solar-icons.dev` preserving URL paths and Search Console/sitemap verification. `Priority: 🟠` `Complexity: M` *See worklogs/2026-11-12-DOMAIN-MIGRATION.md*

- [/] **[BLADE-P3]** Publish `solar-icons/blade` on Packagist (done) and list on blade-ui-kit.com directory (outreach pending). `Priority: 🟠` `Complexity: S` *See worklogs/2026-11-12-BLADE-P3.md*

- [ ] **[RN-PROVIDER-STYLE]** Backport `SolarConfig.style` and `DynamicIcon` fallback chain (`param > provider > linear`) to `@solar-icons/react-native`. `Priority: 🔵` `Complexity: S` *See worklogs/2026-11-12-RN-PROVIDER-STYLE.md*

- [/] **[DOCS-AI-TOOLS-SHOWCASE]** Replace homepage AI tools pseudo-stepper with interactive "Agent in Action" showcase across MCP, Skill, and CLI. `Priority: 🟠` `Complexity: M` *See worklogs/2026-11-12-DOCS-AI-TOOLS-SHOWCASE.md*

- [ ] **[EXTENSION-COMMUNICATION]** Update current README/docs/plugin copy to describe the maintained original Solar catalogue plus curated extensions, refresh current icon counts, and publish a release announcement without claiming new icons are from 480 Design. `Priority: 🟠` `Complexity: M`

- [ ] **[ICON-REQUEST-INTAKE]** Add a GitHub icon-request template and triage labels capturing concept, use case, references, required styles, related Solar fallback, demand, and non-commitment language. **Issue:** `ISSUE-ICON-REQUESTS`. `Priority: 🔵` `Complexity: M`

- [ ] **[ICON-CONTRIBUTOR-GOVERNANCE]** Define and publish the external icon contribution workflow: originality, source files, six-style validation, metadata, license, attribution, visual review, and maintainer acceptance. **Issue:** `ISSUE-ICON-CONTRIBUTIONS`. `Priority: ⚪` `Complexity: XL`

- [ ] **[CATEGORY-COMPOSITE-MODEL]** Replace the category-length heuristic with an explicit, backward-compatible mapping that preserves all Figma category labels and detects collisions. **Issue:** `ISSUE-ICON-CATEGORIES`. `Priority: 🔵` `Complexity: L`

- [x] **[ICONS-NAME-TOOLTIP]** Fix icon name tooltips being clipped by the virtualized grid's scroll viewport at the bottom and side edges; cover with a Playwright regression. `Priority: 🟠` `Complexity: S` *Issue: #719. See worklogs/2026-11-12-ICONS-NAME-TOOLTIP.md*

- [/] **[ICON-FIXES]** Fix two reported icon issues: one incorrect icon name and one SVG requiring regeneration. Details and exact source-of-truth changes will be scoped after the maintainer provides the issue descriptions. `Priority: 🟠` `Complexity: S`

- [/] **[METADATA-AUDIT]** Audit and correct semantic errors in the hand-curated icon metadata, keep generated explorer descriptions synchronized, and maintain regression checks for known false-positive tags. Do not change Fuse or search semantics. `Priority: 🔴` `Complexity: L`

- [/] **[SKILL-DISCOVERY]** Benchmark skills.sh icon skills, finalize `skills/solar-icons/` on `npx @solar-icons/cli`, and document skills.sh maintenance/security rules. `Priority: 🟠` `Complexity: M` *See worklogs/2026-11-12-SKILL-DISCOVERY.md*

- [ ] **[DOCS-MOBILE-AUDIT]** Manually verify mobile viewport responsiveness, mobile Drawer, and transient Tooltip hover/focus states on `apps/docs-start` (follow-up from closed UI refresh tasks). `Priority: 🔵` `Complexity: S` *See: ISSUE-UI-FOUNDATION-REFRESH*

- [ ] **[STATIC-ICON-FONT]** Evaluate and optionally add icon font generation to `@solar-icons/static` (deferred from `STATIC-PKG`). `Priority: ⚪` `Complexity: M`
