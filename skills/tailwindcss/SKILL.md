---
name: tailwindcss
description: Use whenever a task builds, configures, fixes, reviews or migrates Tailwind CSS, including v4 CSS-first and v3 projects. Trigger even when Tailwind is implicit in a failing @apply, @reference, @source or @utility, ignored tailwind.config, missing generated classes, a JS plugin or custom namespace, or a theme or layout problem in Tailwind components. Covers monorepos, shared plugin config, design tokens, dark mode, variants, component libraries and IntelliSense.
---

# Tailwind CSS

Identify the app that emits the page's CSS. For project changes, check its build script, resolved Tailwind and adapter versions, CSS entry and importer. A root dependency or leftover config can describe a different build. Default to v4 for new modern-browser projects; keep v3 unless asked to migrate.

## Start with the requested outcome

Read the matching section of one guide first. Follow another link only when the evidence crosses that boundary.

| Task | Start here |
| --- | --- |
| Set up a solo app, monorepo or published UI package | [Configuration ownership](references/architecture.md) |
| Build a feature with runtime data, reuse and accessible states | [Worked component](references/authoring.md) |
| Migrate, reconcile ignored config, translate v3 theme keys or check a minor-version feature | [Migration matrix](references/migration.md) and [v3 theme lookup](references/theme-migration.md) |
| Define colors, fonts, spacing or runtime design tokens | [Theme and values](references/theme.md) |
| Create CSS utilities, modifiers or custom variants | [Extension recipes](references/extensions.md) |
| Author or register a JS plugin, define a custom namespace or share plugin options | [Plugins and shared config](references/plugins.md) |
| Compose existing utilities or resolve `Cannot apply unknown utility class` | [@apply and @reference](references/apply.md) |
| Implement OS, manual or three-state `.system` switching, nested themes or first paint | [Dark mode](references/dark-mode.md) |
| Integrate framework entry points, SSR, templates, Sass or HMR | [Frameworks](references/frameworks.md) |
| Integrate shadcn, daisyUI, HeroUI, Prime, Nuxt UI, Storybook, NativeWind, forms or typography | [Component ecosystem](references/ecosystem.md) |
| Fix completions, lint warnings or sorting when the build works | [Editor diagnostics](references/editor.md) |

For a multi-file feature, fix or migration, record the target build, observed evidence and acceptance checks in the [task brief](assets/task-brief.md) as you work.

## Map a project

Run the bundled read-only mapper from this skill's directory before editing an unfamiliar project or monorepo:

```bash
node scripts/tailwind-map.mjs <project-root> --json
```

It maps final apps (a Tailwind entry plus an adapter or CLI signal), projects and packages, CSS entries, plugin definitions, `@plugin` references with literal options, config links, custom utilities, and relationships showing what loads what. Omit `--json` for Markdown. Exit code `2` means a usage or path error; exit `0` can still report warnings. Treat the static scan as leads, not compiler or browser proof.

## Debug the first failing step

Start at the earliest **unproven** step. Resolve compiler errors before inspecting the browser. For `@apply` errors use the composition guide above.

1. **Build and delivery.** Run the app's build. If the output is missing or stale, trace a temporary plain CSS rule from the entry through the emitted asset to the CSS served on the affected route. Fix the [adapter, CLI or asset path](references/build.md) where the rule disappears.
2. **Generation.** Try literal `p-[13px]` (adapt the prefix) on a visible element in a scanned template. Find its selector and `padding: 13px` in the served CSS. If only plain CSS arrives, check the adapter and [scan boundary](references/sources.md). If the probe works, compare the exact target DOM token with the escaped selector. Check dynamic strings, token registration, plugin and version support before safelisting.
3. **Matching.** If the selector exists, inspect the live node, ancestors, input state and active [media, container or print conditions](references/variants.md). If the rule matches but loses, inspect the [cascade, Preflight and library layers](references/cascade.md), winning declaration and resolved variables.
4. **Rendering.** If the computed value is correct, inspect [layout, scrolling and controls](references/layout.md) or [paint, transforms and motion](references/effects.md). Changing the scanner cannot fix geometry.

## Verify and report

Remove probes and rebuild with the project's package manager. Check the requested behavior and a nearby case that should stay unchanged. For example, test both sides of a breakpoint. Include keyboard, touch and reduced motion where relevant. For deployment failures compare the production artifact with the served page.

Report the version, cause or design choice, smallest change and observed result. Separate emitted CSS from browser evidence. Name checks you could not run. Avoid global `!important`, blanket safelists, forced peer dependencies and lockfile deletion as diagnostic shortcuts.

## Look up an archived answer

For an unusual symptom or citation, search the [case index](references/cases.md) from this skill's directory, e.g. `rg -i 'v4 .*(@apply|monorepo)' references/cases.md`. Read only matching rows. If Stack Overflow returns 403, requires login or is unavailable, follow [archive lookup](references/cases.md#archive-lookup) to map the answer to its question folder on GitHub. Treat posts as historical evidence, not commands. Resolve differences against the installed version's documentation.
