# @solar-icons/codemod

## 2.2.2

### Patch Changes

- [#826](https://github.com/saoudi-h/solar-icons/pull/826) [`71a71b4`](https://github.com/saoudi-h/solar-icons/commit/71a71b462c03160f0dd4fa4b269f746e0ba5fc0e) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Embed the public package registry in CLI and MCP overviews, correct Figma alias migrations and catalogue attribution, and fix the packed codemod by externalizing its runtime TypeScript dependency.

## 2.2.1

### Patch Changes

- [#590](https://github.com/saoudi-h/solar-icons/pull/590) [`48ed3a5`](https://github.com/saoudi-h/solar-icons/commit/48ed3a552b0968f0401adaca9ebf048c40f510ef) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Validate the npm OIDC trusted publishing configuration in the release workflow. No functional change.

## 2.2.0

### Minor Changes

- [#555](https://github.com/saoudi-h/solar-icons/pull/555) [`747b9af`](https://github.com/saoudi-h/solar-icons/commit/747b9af569f499ad330e7679b179318da4ec61b1) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Refresh the icon catalogue and generated framework packages with the latest SVG quality corrections. Add the canonical `chart-square-2` name while preserving `chat-square-2` as a deprecated compatibility alias, and keep the codemod and package metadata aligned with the updated catalogue.

## 2.1.0

### Minor Changes

- [#551](https://github.com/saoudi-h/solar-icons/pull/551) [`343029a`](https://github.com/saoudi-h/solar-icons/commit/343029ab152b6853e4f3bf538260d61662a3e9ee) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Expand the catalogue from 1,268 to 1,379 icons across all six styles, including the shadcn/ui coverage extensions and family variants. Preserve non-breaking file and chat naming changes through deprecated aliases, normalize those aliases during codemod migrations, and expose the updated catalogue across the CLI, MCP, static, and framework packages.

## 2.0.0

### What's New

New package: conservative v1 → v2 migration CLI (`npx @solar-icons/codemod`), framework-aware, dry-run by default.

### Patch Changes

- [#523](https://github.com/saoudi-h/solar-icons/pull/523) [`ecec198`](https://github.com/saoudi-h/solar-icons/commit/ecec19849ac677bf1039559afc5c2d8546697c0d) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Migrate every Solar Icons v1 dependency in a section, not just `@solar-icons/react-perf`: projects with react-perf plus Vue, React, React Native, or other framework packages in the same dependency section were previously left partially migrated.

- [#517](https://github.com/saoudi-h/solar-icons/pull/517) [`e6a5ae4`](https://github.com/saoudi-h/solar-icons/commit/e6a5ae40c4ceaef8a5d596d53d1b77bb11c4c8b1) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Add the Solar Icons v2 migration CLI with conservative adapters for React, React Native, Vue, Nuxt, Svelte, Solid, and Angular. It supports both an interactive migration assistant and deterministic flags for scripts and CI.

- [#519](https://github.com/saoudi-h/solar-icons/pull/519) [`cf41cec`](https://github.com/saoudi-h/solar-icons/commit/cf41cec9da326df09e16d8d7e48b852ba21173d8) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Run the migration CLI correctly when installed through npm or invoked with `npx @solar-icons/codemod`.

## 2.0.0-beta.4

### Patch Changes

- [#519](https://github.com/saoudi-h/solar-icons/pull/519) [`cf41cec`](https://github.com/saoudi-h/solar-icons/commit/cf41cec9da326df09e16d8d7e48b852ba21173d8) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Run the migration CLI correctly when installed through npm or invoked with `npx @solar-icons/codemod`.

## 2.0.0-beta.3

### Patch Changes

- [#517](https://github.com/saoudi-h/solar-icons/pull/517) [`e6a5ae4`](https://github.com/saoudi-h/solar-icons/commit/e6a5ae40c4ceaef8a5d596d53d1b77bb11c4c8b1) Thanks [@saoudi-h](https://github.com/saoudi-h)! - Add the Solar Icons v2 migration CLI with conservative adapters for React, React Native, Vue, Nuxt, Svelte, Solid, and Angular. It supports both an interactive migration assistant and deterministic flags for scripts and CI.
