# Migrate deliberately: v3.4 to v4

Before upgrading, capture the current build, supported browsers, plugin majors and representative screenshots. Tailwind v4 targets Chrome 111+, Safari 16.4+ and Firefox 128+. Some individual CSS features need newer browsers. Keep v3.4 when older browsers are required. The official upgrade tool requires Node 20+; that is not a universal runtime requirement for every Tailwind integration.

For a mixed workspace, record the compiler version per CSS entry. Migrate one entry at a time and verify that an untouched v3 consumer still builds with its own configuration.

## Configuration translation

| Concern | v3.4 | v4 |
| --- | --- | --- |
| CLI | `tailwindcss@3` includes CLI and `init` | `@tailwindcss/cli`, no `init` |
| PostCSS | `tailwindcss`, commonly `autoprefixer` | `@tailwindcss/postcss`; Vite can use its dedicated adapter instead |
| CSS entry | `@tailwind base; @tailwind components; @tailwind utilities;` | `@import "tailwindcss";` |
| Project config | Automatically discovered JS config, `theme.extend` | Top-level `@theme`; opt in to a legacy file with `@config` |
| Files | `content` paths, optional `relative: true` | Automatic detection, explicit `@source`, `source()` base |
| Forced generation | `safelist` strings, patterns and variants | `@source inline()` from 4.1; scan a literal file on 4.0 |
| Custom classes | Tailwind processes classes in its layers | Native layers control precedence; `@utility` registers variant-aware utilities |
| Plugins and conditions | JS `plugins`, `addVariant` | CSS `@plugin`, `@custom-variant`, `@variant` |
| CSS token access | `theme('colors.sky.500')` | Prefer `var(--color-sky-500)`; `theme()` is deprecated |
| Manual dark mode | `darkMode: "selector"` from 3.4.1, previously `"class"` | Override `dark` with `@custom-variant` |
| Prefix and negative | `prefix: "tw-"`, `md:-tw-mt-2` | `prefix(tw)`, `tw:md:-mt-2` |
| Important utility | `hover:!bg-red-500` | `hover:bg-red-500!` |
| Variable shorthand | `bg-[--brand]` | `bg-(--brand)` or `bg-[var(--brand)]` |
| Stacked variants | Right to left | Left to right; inspect order-sensitive cases such as `first:*:` vs `*:first:` |

```js
// Before: tailwind.config.cjs
module.exports = {
  content: ["./src/**/*.{html,tsx}"],
  theme: { extend: { colors: { ocean: "#075985" }, screens: { wide: "90rem" } } },
  plugins: [require("@tailwindcss/typography")],
};
```

```css
/* After: src/app.css, v4 */
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@theme {
  --color-ocean: #075985;
  --breakpoint-wide: 90rem;
}
```

Verify `wide:text-ocean` and `prose`. If migrating incrementally, start with the import and `@config "../tailwind.config.cjs";` instead. CSS definitions take precedence where merged. Avoid registering plugins twice. For key-by-key `theme` / `theme.extend` translation, including the undocumented per-utility namespaces, use the [v3 theme key to v4 namespace lookup](theme-migration.md). The legacy `corePlugins`, `safelist` and `separator` config options are not supported in v4. To omit the reset, use [partial imports](cascade.md). To replace `theme.container`, use [container utilities](variants.md).

## Visual regressions even when the build passes

- **Borders, rings, focus:** default border color and ring color now use `currentColor`. Preserve an old gray border with `border border-gray-200`. The former 3px `ring` becomes `ring-3` with an explicit color. Replace old accessibility-preserving `outline-none` with `outline-hidden`; do not remove the only focus indicator.
- **Scale shifts:** old `shadow-sm`, `shadow`, `rounded-sm`, `rounded`, `blur-sm`, `blur` correspond to `shadow-xs`, `shadow-sm`, `rounded-xs`, `rounded-sm`, `blur-xs`, `blur-sm`. Compare actual computed values if the project customized scales.
- **Removed names:** `bg-black bg-opacity-50` becomes `bg-black/50`; `flex-shrink-0` becomes `shrink-0`; `overflow-ellipsis` becomes `text-ellipsis`. Prefer `bg-linear-to-r` to old `bg-gradient-to-r`. A variant that removes a gradient middle stop may need `via-none`.
- **Structure:** `space-*` and `divide-*` now target children other than the last instead of later siblings. Check hidden children, inline elements and margins; prefer `gap` for flex/grid. Check `hidden`, placeholder contrast and default button cursors after Preflight changes.
- **Interaction:** `hover:` is gated by hover capability. Check touch and keyboard. Individual `translate`, `rotate`, `scale` properties are not undone by `transform-none`; reset each changed property. Include individual properties in custom transition lists.
- **Arbitrary syntax:** use underscores for spaces, e.g. `grid-cols-[1fr_2fr]`. Inspect escaped class strings in both source and DOM. In v4, a component style block may need `@reference` even if global styles work.

## Do not assume every v4 release has the same API

| Release | Relevant additions |
| --- | --- |
| 4.0 | CSS-first configuration, native layers, new adapters, automatic detection, built-in container queries |
| 4.1 | `@source inline()`, `@source not`, `text-shadow-*`, masks, `wrap-anywhere`, pointer variants |
| 4.2 | `@tailwindcss/webpack`, expanded logical properties such as `pbs-*` and `inline-*`, new palettes and font features |
| 4.3 | Scrollbar, zoom and tab utilities, `@container-size`, grouped/stacked CSS `@variant`, `--default()` for functional utilities |

When a documented class fails, check the resolved compiler **and** adapter/plugin versions before writing a fallback. A 4.1 compiler cannot learn a 4.2 utility from an editor update.

For an approved migration, work on a clean branch. The official codemod is `npx @tailwindcss/upgrade` (may download and rewrite files). Review changed dependencies, templates, config and ignored files. Rerun the app build, component previews and production checks, including states, dark mode and breakpoints. Keep the pre-upgrade baseline for comparison.

Evidence: [upgrade](https://stackoverflow.com/a/79380559), [version mismatch](https://stackoverflow.com/a/79891714), [prefix](https://stackoverflow.com/a/79903966), [variant grouping](https://stackoverflow.com/a/79934691). Docs: [v3 installation](https://v3.tailwindcss.com/docs/installation), [upgrade guide](https://tailwindcss.com/docs/upgrade-guide), [4.1](https://tailwindcss.com/blog/tailwindcss-v4-1), [4.2 and 4.3](https://tailwindcss.com/blog/tailwindcss-v4-3).
