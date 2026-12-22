# Design tokens, values and fonts

Separate a design decision (name and value), a generated class (candidate) and a runtime custom property (scope). Debug them independently.

## What should generate classes?

```css
@import "tailwindcss";

@theme {
  --color-brand-600: oklch(48% 0.13 245);
  --spacing-gutter: 1.125rem;
  --font-display: "Ledger", Georgia, serif;
  --text-caption: 0.875rem;
  --text-caption--line-height: 1.4;
  --radius-panel: 1.25rem;
  --shadow-card: 0 2px 6px rgb(0 0 0 / 0.12);
  --breakpoint-wide: 90rem;
  --container-reading: 68ch;
}
```

| Candidate | Expected effect |
| --- | --- |
| `text-brand-600`, `bg-brand-600/80`, `border-brand-600` | One complete color feeds many utility families. |
| `px-gutter`, `gap-gutter` | One named spacing value, not just horizontal padding. |
| `font-display text-caption` | Family plus size and companion line height. `font-*` weight tokens live under `--font-weight-*`. |
| `rounded-panel shadow-card` | Independent radius and shadow. |
| `wide:max-w-reading` | Viewport threshold uses `--breakpoint-*`; width uses `--container-*`. The latter also names container thresholds. |

Use top-level `@theme` for the public utility vocabulary. Use `:root` or a local selector for ordinary CSS variables, especially component internals. `--card-bg-*` is not a built-in utility namespace. Use `--color-card-*` for shared palette entries or implement an explicit [utility](extensions.md). Avoid encoding color values in names that become misleading after a redesign.

Definitions normally extend or override defaults. `@theme { --color-*: initial; --color-ink: #172033; }` **replaces** the palette; even `white` must be reintroduced if needed. `--*: initial` resets all namespaces. Audit existing components before doing either. Use lower-case, consistently spelled identifiers: custom properties are case-sensitive.

## `inline`, `static` and runtime overrides

```css
:root { --tenant-accent: #0369a1; }
[data-tenant="forest"] { --tenant-accent: #166534; }

@theme inline {
  --color-action: var(--tenant-accent);
}

@theme static {
  --color-chart-a: #2563eb;
  --color-chart-b: #ea580c;
}
```

`bg-action` should resolve `var(--tenant-accent)` **where the utility is applied**. Without `inline`, an alias computed at the root may already have resolved before a descendant overrides its input. Prefer a direct `--color-action` override if no alias is required. `inline` does not mean an HTML style attribute.

`static` emits all variables in that block, including ones only consumed by a chart or another tool. It does **not** emit every possible utility. In browser JS, read `getComputedStyle(element).getPropertyValue("--color-chart-a").trim()` after styles load. Read the actual themed element rather than the root. Do not rely on DOM APIs during SSR or parse modern color values as hex by default.

For tokens maintained in JSON or a design tool, keep one source of truth. Convert the supported keys and units to a plain CSS token file during the project's existing build. Import it before application overrides. CSS `@import` does not evaluate JSON. For v3, expose shared values through `theme.extend` or a preset instead.

## Colors and alpha

- `--accent: 204 90% 40%` is a channel list, **not** a color. Use `@theme inline { --color-accent: hsl(var(--accent)); }`. If the source already includes `hsl(...)`, `oklch(...)` or `#`, reference it directly, not through another `hsl()`.
- `bg-accent/40` makes the background translucent. `opacity-40` composites the entire subtree. In processed CSS use `background: --alpha(var(--color-brand-600) / 40%);`. In plain CSS an appropriate `color-mix()` works without Tailwind.
- In v3 a JS palette entry such as `accent: "hsl(var(--accent) / <alpha-value>)"` supports slash opacity for channel values. Do not paste the placeholder into v4 CSS.
- Check the winning variable declaration, its computed color and the background underneath it. An emitted but invalid declaration will not be fixed by another `@source`.

## Spacing is a scale, not a pixel literal

With the default `--spacing: 0.25rem`, `p-6` is `1.5rem`, `mr-1.5` is `0.375rem`, and `-mt-2` is `-0.5rem`. Changing the root font size changes rem-based spacing. Do not assume every decimal multiplier is supported because `1.5` works. Use `mr-[0.325rem]` for an exact one-off value. Before changing the global spacing unit, audit every component using that scale.

Use `w-[calc(100%_-_2rem)]` for one CSS expression, `width: calc(100% - --spacing(8));` in processed CSS, or `w-(--panel-width)` for runtime data. Not every fixed utility is a theme token: use `max-w-[72ch]` or `--container-copy: 72ch` with `max-w-copy` rather than guessing a variable for `max-w-prose`.

## Font request succeeds, fallback still renders

```css
@import "tailwindcss";
@font-face {
  font-family: "Ledger";
  src: url("./fonts/ledger.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@theme { --font-display: "Ledger", Georgia, serif; }
```

Use a weight range only for a variable font. Otherwise register each actual weight and style. Keep CSS imports before other rules, including external font imports. Verify the font URL after bundling, response type, cross-origin policy, family spelling, glyph coverage and **rendered fonts** in DevTools.

With Next's font loader, put the loader's variable class on a common ancestor and map a distinct name with `@theme inline { --font-sans: var(--font-loaded), sans-serif; }`. A self-reference such as `--font-sans: var(--font-sans)` is invalid. With Nuxt Fonts check whether the module sees a concrete family name and emits `@font-face`; a CSS alias alone does not download the font.

Evidence: [missing variables](https://stackoverflow.com/a/79793781), [HSL](https://stackoverflow.com/a/79597344), [fractional spacing](https://stackoverflow.com/a/79758931), [fixed prose width](https://stackoverflow.com/a/79811600), [Nuxt Fonts](https://stackoverflow.com/a/79879293), [JSON](https://stackoverflow.com/a/79554948). Docs: [theme](https://tailwindcss.com/docs/theme), [functions](https://tailwindcss.com/docs/functions-and-directives).
