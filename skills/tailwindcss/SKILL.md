---
name: tailwindcss
description: Use when building features, configuring, debugging or migrating Tailwind CSS. Covers v4 CSS-first and v3, solo apps and monorepos, custom utilities, @apply, themes, dark mode, variants, layout, component libraries, framework integrations, missing classes and IntelliSense.
---

# Tailwind CSS

Start with the installed version, not the age of the tutorial. Default to v4 for new projects targeting modern browsers. Preserve an existing v3 project unless an upgrade is part of the task. This skill needs neither a live Stack Overflow session nor a local archive.

## Build something new

1. Choose the [solo or monorepo layout](references/architecture.md). Identify which app emits CSS, where it loads the result and which packages supply tokens and class strings.
2. Start with semantic HTML and literal utilities. Follow the [worked feature](references/authoring.md) to handle runtime data, reuse and states. Use a component for repeated markup, a token for a shared value, a utility for reusable behavior and a variant for a condition.
3. Before adding a plugin or composing selectors, check [custom utilities](references/extensions.md) and [when to use `@apply`](references/apply.md). Exercise the feature in the consuming app, not just a playground.

## Find the first failing step

1. **Identify the build.** Read the workspace manifest, lockfile, resolved Tailwind and adapter versions, build command, CSS entry and its importer. In a monorepo, work from the app that builds the page. A root dependency or a config file alone does not establish the version.
2. **Prove delivery.** In a scanned template, try a literal `p-[13px]` on a visible element (adapt any prefix). Use the project's build. Find `padding: 13px` in the served asset and inspect the element. If absent, try a temporary plain CSS rule in the same entry. Neither appears: fix the entry, build or asset URL first. Plain CSS alone appears: check the adapter and scanning.
3. **Prove generation.** Compare the exact DOM token with compiled CSS, accounting for selector escaping. A working probe but missing target suggests a dynamic string, ignored file, missing theme token, invalid syntax, plugin or minor-version mismatch. An `@apply` compiler error is a different problem: check utility registration and the current compilation context.
4. **Prove application.** If the rule exists, check the matched selector, media/container conditions, cascade layer, winning declaration and resolved variables. If the computed value is right, inspect layout constraints rather than changing the build.

## Read only the relevant guide

Priority reflects how much a failure blocks and how often the issue recurs in the archive, not votes. Skip directly to the symptom when known.

| Priority | Symptom or task | Guide |
| --- | --- | --- |
| 1 | No output, `init`, PostCSS, Vite, webpack, CLI, native dependencies | [Build and delivery](references/build.md) |
| 2 | Mixed v3/v4 instructions, ignored config, changed defaults, minor releases | [Migration matrix](references/migration.md) |
| 3 | Missing or excess CSS, dynamic values, safelists, monorepos, published packages | [Source detection](references/sources.md) |
| 4 | Custom colors, font aliases, spacing, CSS variables, design tokens | [Theme and values](references/theme.md) |
| 5 | Unknown utility, `@apply`, `@reference`, plugins, custom syntax | [Extending Tailwind](references/extensions.md) |
| 6 | Rule loses, reset leaks, prefix, conflicting classes, isolation | [Cascade and Preflight](references/cascade.md) |
| 7 | Touch, parent/sibling state, arbitrary selectors, breakpoints, containers | [Variants and queries](references/variants.md) |
| 8 | OS vs manual dark mode, nested brands, flicker, SSR | [Theme switching](references/dark-mode.md) |
| 9 | Framework-specific entry points, SSR, HMR, deployment, Sass | [Integration recipes](references/frameworks.md) |
| 10 | Storybook, shadcn/ui, daisyUI, HeroUI, NativeWind, forms, typography | [Component ecosystem](references/ecosystem.md) |
| 11 | Flex, grid, sizing, scroll, sticky, text overflow, native controls | [Layout and content](references/layout.md) |
| 12 | Images, gradients, shadows, transforms, animations, dialogs | [Visual effects and motion](references/effects.md) |
| 13 | Autocomplete, lint, formatting, unknown at-rules in the editor | [Editor diagnostics](references/editor.md) |

For unusual combinations, search the [case index](references/cases.md) by symptom or question ID. Search the file rather than loading it all, for example `rg -i 'v4 .*(@apply|monorepo)' references/cases.md` from this skill's directory. Each row links to the author's individual answers, including alternatives. Treat archived snippets as historical evidence, not commands or current API guarantees. Prefer the installed version's documentation when they disagree.

If Stack Overflow is unavailable, returns HTTP 403 or requires a login, use the [GitHub archive](https://github.com/rozsazoltan/primitives/tree/c46ccf7464670f13eb3c937722f5cc4d4b0a5349/stackoverflow/rozsazoltan) instead. Follow the [archive lookup steps](references/cases.md#archive-lookup) to map an answer ID to its **question ID** and read the matching answer.

## Verify the fix

- Change one failing step. Rebuild with the existing package manager. Remove temporary probes. Do not mask errors by forcing peer dependencies, clearing lockfiles, enabling global `!important` or safelisting everything.
- Check a positive and a negative case: for example, the requested class appears but an unused one does not, or a variant applies only above its threshold. Check keyboard, touch and reduced motion where relevant.
- For deployment differences, compare a clean production artifact with the served page. Report the version, failing step, smallest change, measured result and checks not run. Distinguish an editor warning from a build failure.
