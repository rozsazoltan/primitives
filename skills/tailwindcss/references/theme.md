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

- `--accent: 204 90% 40%` is a channel list, **not** a color. Use `@theme inline { --color-accent: hsl(var(--accent)); }`. If the source already includes `hsl(...)`, `oklch(...)` or `#`, reference it directly, not through another `hsl()`. Wrap channel lists only when every consumption site expects channels.
- `bg-accent/40` makes the background translucent. `opacity-40` composites the entire subtree. In processed CSS use `background: --alpha(var(--color-brand-600) / 40%);`. In plain CSS use `color-mix(in srgb, var(--color-brand-600) 40%, transparent)` or the equivalent `--alpha()` form; avoid splicing a complete `oklch()`/`hsl()` value into an `hsl(var(--x))` template. See [color conversion](https://stackoverflow.com/a/79547757).
- In v3 a JS palette entry such as `accent: "hsl(var(--accent) / <alpha-value>)"` supports slash opacity for channel values. Do not paste the placeholder into v4 CSS. For derived hues in modern browsers, relative color syntax such as `--color-primary-darken: hsl(from var(--color-primary) h s calc(l - 5));` or a precomputed token can work; check the project's browser baseline. See [derived shades](https://stackoverflow.com/a/79597344).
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

Use a weight range only for a variable font. Otherwise register each actual weight and style. Keep CSS imports before other rules, including external font imports. Verify the font URL after bundling, response type, cross-origin policy, family spelling, glyph coverage and **rendered fonts** in DevTools. A correct font request can still render a fallback: inspect the computed `font-family` and which font actually painted. Watch for fallback lists that put an emoji font before the intended text family (metrics can come from the emoji face), missing weights, a misspelled family or a path that only differs by letter case on a case-sensitive deployment host. See [emoji fallback metrics](https://stackoverflow.com/a/79401892), [font-face order](https://stackoverflow.com/a/79625482), [deployment path checks](https://stackoverflow.com/a/79575119).

### Next.js

With `next/font`, the loader exposes a CSS variable class, but it does not by itself tell Tailwind's default `font-sans` or `font-display` which variable to use.

- **App Router:** apply the variable class on the root layout's `<html>` (or the common ancestor of all routes) and map a distinct token, e.g. `@theme inline { --font-sans: var(--font-inter), sans-serif; }`. Then `font-sans` works anywhere below. Do not define the variable class on a leaf element while expecting an ancestor to inherit from it.
- **Pages Router:** Next does not inject the loader variable into a global Tailwind token. If `font-sans` is needed, put the variable class **and** `font-sans` on a common subtree (such as `<main>` in `_app`), or set `--font-sans` in `@theme` to the concrete family. A variable defined on the same element can be read by declarations on that element; a descendant-only rule cannot feed it upward. See [Pages Router placement](https://stackoverflow.com/a/79863807), [Geist root layout](https://stackoverflow.com/a/79616402), [font token approach](https://stackoverflow.com/a/79683264).

### Nuxt Fonts

Nuxt Fonts scans CSS output and must see the concrete font family that it can turn into `@font-face` rules. `@theme { --font-sans: "Rubik", sans-serif; }` generally leaves a readable family and generated variable; `@theme inline` can fold the alias into `--default-font-family`, which Nuxt Fonts may not detect. If a token must stay indirect, check the module's `processCSSVariables` option (it can inspect many variables and has a build cost), or use `@theme static` and verify the emitted `@font-face` and rendered font. Do not assume that a CSS variable alias alone downloads a font. See [Nuxt Fonts inline behavior](https://stackoverflow.com/a/79879293), [CSS variable processing](https://stackoverflow.com/a/79878970).

## JSON or Figma tokens

Keep one source of truth (for example a tokens JSON file or design-tool export) and convert it during the existing build to a plain CSS token file. Import that file before application overrides, and validate dimensions: `px` and unitless numbers are not interchangeable in `--spacing-*`, `--radius-*` or `--text-*`. Map token names to actual Tailwind namespaces (`--color-*`, `--font-*`, `--spacing-*`) instead of pasting arbitrary names into `@theme`. In v3 the equivalent is generated JS or a preset consumed by `theme.extend`. See [token pipeline](https://stackoverflow.com/a/79691842), [JSON tokens](https://stackoverflow.com/a/79516861).

Evidence: [missing variables](https://stackoverflow.com/a/79793781), [HSL conversion](https://stackoverflow.com/a/79547757), [HSL tokens](https://stackoverflow.com/a/79597344), [fractional spacing](https://stackoverflow.com/a/79758931), [fixed prose width](https://stackoverflow.com/a/79811600), [Nuxt Fonts](https://stackoverflow.com/a/79879293), [Nuxt Fonts detection](https://stackoverflow.com/a/79878970), [Next.js fonts](https://stackoverflow.com/a/79863807), [font diagnostics](https://stackoverflow.com/a/79401892), [JSON](https://stackoverflow.com/a/79554948). Docs: [theme](https://tailwindcss.com/docs/theme), [functions](https://tailwindcss.com/docs/functions-and-directives).
