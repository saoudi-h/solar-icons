# Catalog — how to search

## Data files

- `packages/core/src/metadata-descriptions.json` in the monorepo: an array of `{ name, category, categoryTags, tags, deprecatedAliases? }`. `name` is kebab-case (`home`, `arrow-up`, `chat-round-money`); `category` is the catalog category; `tags` are per-icon synonyms; `categoryTags` are shared category terms.
- `@solar-icons/static` publishes `dist/metadata-descriptions.json` and `dist/icons/{style}/{kebab}.svg`. The CLI reads this published data as its source of truth (`npx @solar-icons/cli overview`).

## CLI — source of truth (no hardcoded counts)

```bash
npx @solar-icons/cli overview --json          # current catalog, packages, and project links
npx @solar-icons/cli search "shopping cart" --limit 20 --json
npx @solar-icons/cli search "arrow" --category arrows --json
npx @solar-icons/cli get home --style bold --framework react --json
npx @solar-icons/cli info arrow-up --json
npx @solar-icons/cli list --category home --limit 20 --json
npx @solar-icons/cli categories --json
npx @solar-icons/cli styles --json
```

For agents and MCP, always use `--json`. Text mode is for humans. `overview` returns a `catalog` object with `icons`, `categories`, `styles`, and `variations`, plus `packages`, `cliVersion`, `figma`, `docs`, and `iconsExplorer`.

## Search tips

- Prefer an exact canonical `name`, then tags and category terms. Deprecated aliases resolve to their canonical entry and are identified in the result.
- Use `categories --json` to discover valid category filters instead of guessing them.
- Use `info <name> --json` to inspect all framework snippets and style variants before writing an import.
- See `/docs/v2/migration-to-v2/icon-renames` for historical renames and the current deprecated-alias policy; do not assume an old name is canonical.

## Inventory drift

The CLI is the preferred runtime source; do not generate or commit a separate hand-maintained cheat sheet. In the monorepo, run `pnpm catalog:sync` after a catalogue change, then `pnpm check:icon-inventory` and `pnpm check:skill-counts` to verify derived files and this skill.
