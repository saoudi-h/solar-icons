# ADR-002 — Documentation i18n strategy

- Status: accepted (2026-12-08)
- Scope: `apps/docs-start` content, routing, search, typography
- Provenance: session discussion 2026-12-08, triggered by translated pages surfacing a DOM crash (#772); revised after an independent review (Claude Opus 5.5, Antigravity)

## Site-wide French revision (2026-12-08)

The maintainer superseded the documentation-only scope and pilot rollout. French
now covers the home page, icon explorer, blog and both documentation versions.
English keeps its existing URLs, and French uses corresponding paths under
`/fr`. Each layout keeps the header it already had: the site pages use their own
bar, the documentation uses the Fumadocs one through its `languageSelect` slot.
Both keep the current path, query and anchor. There are no translation notices
or language suffixes in the sidebar. Translation provenance and freshness remain repository tooling.

The Fumadocs link adapter resolves site links in the active locale. Technical
identifiers, package names, code snippets and heading IDs are shared across
locales. Fumadocs' static search export indexes both languages and the provider
passes the current locale. The per-page Markdown output follows the page
language. The root machine-readable `llms.txt` and `llms-full.txt` remain
English entry points. Additional locale batches are outside this revision.

The original decision follows for historical context.

## Context

The site is English only. Visitors already translate it with the browser, which is how the crash in #772 was found: page translation rewrote the DOM under React.

Audience is international and growing: several hundred unique visitors per day, six figures of npm downloads per week across packages, and visitors from many countries. English stays the source of truth and the most carefully written version. Translations are progressive: a pilot, then a batch, then more, never a promise of full coverage.

## Decision

1. **One page per locale, generated at build time.** English keeps `/docs/...`; other locales get a prefix (`/fr/docs/...`) through `hideLocale: 'default-locale'`. A client-side dictionary cannot be indexed and long-form prose does not survive in JSON. It stays only for the interface chrome (`defineI18nUI`) and the app UI (icon explorer, buttons).
2. **Scope is documentation only.** The home page, `/icons`, `/blog`, `llms.txt` and `llms-full.txt` stay English. This is explicit, not an omission.
3. **File layout: `parser: 'dir'`.** `content/docs/en/**` and `content/docs/fr/**`; a one-time move of the 57 English pages. `'dot'` avoids the move but gets noisy past three or four locales. Two prerequisites before moving: the 12 `meta.json` sidebar titles are content and must be translated per locale, and `lastModified: true` reads dates from git, so the move must not reset them.
4. **URL slugs stay English in every locale**, and headings get explicit identifiers (`## Install [#install]`). Without that, translating a title changes its anchor and every `#anchor` link breaks. Fumadocs already parses `[#id]`.
5. **Freshness is a commit reference, not a hash.** Each translated page carries `translatedFrom` = the English commit SHA at translation time (the convention MDN uses as `l10n.sourceCommit`), plus `translatedAt` for humans and `reviewed: false|true`. A SHA says which English text it came from and lets `git diff <sha>..HEAD -- <english page>` show exactly what moved; a content hash only says "something changed" and flags pure reformatting as a false positive. No central registry, no PO files: PO splits prose into sentences and destroys MDX, and a translation platform is premature at this size.
6. **SEO.** Each translated page is self-canonical, with absolute and reciprocal `hreflang` links for every locale where the page really exists, plus a self-reference and `x-default` on English. One declaration channel only, either `<head>` or `sitemap.xml` with `xhtml:link`, never both. `hreflang` uses BCP 47 codes (`zh-CN`, `pt-BR`) while the URL prefix stays lowercase. No automatic redirect on `Accept-Language`: crawlers read English, so offer a banner instead.
7. **Untranslated pages are not pre-generated.** No `/fr/docs/x` page when the translation does not exist: the French sidebar links straight to the English page with an `EN` marker. That removes duplicate content by construction, instead of patching it with `noindex`.
8. **Search uses the built-in i18n path.** Fumadocs 16.17 ships a multilingual tokenizer and `createI18nSearchAPI` with one index per locale and a `locale` query parameter; `localeMap` is deprecated in favour of it. Do not hand-roll `/api/search/{locale}` before measuring what the built-in path produces. Acceptance test: a real Chinese and a real Japanese query must return results, otherwise add `@orama/tokenizers` (not installed today) for those locales only.
9. **Typography per locale**, keyed on `:lang()`: system font stack for CJK, slightly smaller size and larger line-height, `line-break: strict` for Japanese, bold instead of italics for emphasis, full-width punctuation preserved. This requires `<html lang>` to follow the locale: it is currently hard-coded `lang="en"` in `routes/__root.tsx`.
10. **Code is never translated**, and the rule is enforced rather than assumed: `translate="no"` on code blocks and icon names (also the real defence against the #772 class of failure), and a machine-readable glossary per locale, injected into the translation prompt and checked by the script.
11. **Progressive batches.** Pilot: French on 6-8 pages. First batch, 5 locales: `fr`, `es`, `pt-BR`, `de`, `zh-CN`. `zh-CN` is there to force typography and search work once; `ja` joins in the second batch, after those two are validated, because nobody here can review either language and both at once doubles an unreadable risk. `pt-BR` rather than `pt` and `zh-CN` rather than `zh-TW` (which comes later as `zh-Hant`). Later, by measured need: `ko`, `ru`, `it`, `pl`, `tr`, `id`, `vi`, `uk`. Deferred: RTL (`ar`), `zh-Hant`, `hi`.
12. **Published translations need a named reviewer.** `reviewed: true` requires one person per locale who can actually read it; until then the page shows a "machine translation" notice and a discreet link to open an issue. With a few hundred visitors a day, spontaneous reports will be rare.
13. **English is never blocked by translations.** An English change merges as it does today; a page whose source moved shows "the English version is newer" and appears in `check:i18n` output.

## What the translation covers

Page prose, frontmatter `title` and `description`, MDX component text passed as props (Callout titles, Tabs labels), `meta.json` sidebar titles, and `og:locale` / `og:locale:alternate`. Open Graph images that contain text are generated per locale or reduced to text-free composition.

## Missing pieces to plan with the work

- **Internal links**: `/docs/x` inside translated MDX must resolve to `/fr/docs/x` when that page exists, and to `/docs/x` otherwise. Needs a remark plugin or link component, not discipline.
- **Language selector**: stays on the current page when it exists, otherwise lands on that locale's home; each language name is written in its own language with its own `lang`.
- **Accessibility**: `lang="en"` on English fragments left inside a translated page, so screen readers switch voice.
- **Feedback and error reporting**: tag with the current locale, otherwise reports cannot be sorted.

## First step, before any translation

An "empty i18n" change: move content to `content/docs/en/`, `I18nConfig` with `en` only, dynamic `<html lang>`, explicit heading identifiers, `translate="no"` on code, and `check:i18n` reading commit SHAs. Acceptance: the generated sitemap is byte-identical before and after, every public URL is unchanged, and `lastModified` dates are intact. Translation starts only once that is green.

## Alternatives considered

- **Client-side dictionary only.** One URL per page in every language: nothing gets indexed. Rejected for prose, kept for chrome.
- **Rely on browser translation.** No maintenance, no indexing, and it is what broke the DOM in #772. A fallback, not a strategy.
- **A per-language version number** instead of a commit reference: needs discipline and says nothing about which English text it came from. Rejected.
- **Translating slugs.** Worse in every operational way. Rejected.
- **Content hash instead of commit SHA.** Simpler to compute, but cannot answer "what changed" and treats reformatting as a change of meaning. Rejected after review.

## Consequences

- Content to maintain grows with each locale; `check:i18n` becomes mandatory rather than decorative.
- Build time grows with page count; hosting does not, output stays static.
- English stays canonical for terminology; translations are reviewed against it, never against each other.
- The first CJK locale forces typography and search work that Latin locales do not; doing it in the first batch prevents a late surprise.
- Wrong or stale translations are the highest risk, and wrong code or prop names are the most damaging kind: they break someone's install.
