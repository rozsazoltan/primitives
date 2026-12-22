# Design a utility or variant

Start from the desired CSS declaration. Check whether an existing utility accepts the value, whether the property is supported in target browsers, and whether the name conflicts with a core utility or a class-merging helper. A new `@theme` namespace does not create an arbitrary family of utilities on its own.

## One-off, fixed or parameterized?

```html
<div class="overflow-clip [overflow-clip-margin:8px]">...</div>
```

For one occurrence, the arbitrary property is enough. An underscore represents a space where CSS expects whitespace. Use `bg-[position:50%_25%]` for an ambiguous background value, `text-[length:var(--label)]` for font size, `text-(color:--label)` for color. Preserve real underscores with an escape where ambiguous; `String.raw` can preserve the backslash in JSX.

For repeated behavior with several declarations, register a top-level utility, not a class hidden inside a layer. Nested selectors may use `&`.

```css
@utility scroll-edges {
  overflow: auto;
  overscroll-behavior: contain;
  &:focus-visible { outline: 2px solid currentColor; }
}
```

`md:scroll-edges` is now a valid candidate. Give a keyboard-scrollable region an accessible name and focus behavior where necessary. If the goal is a single component with fixed markup, prefer a component instead.

## Functional utility: define its input domain

```css
@theme {
  --progress-empty: 0%;
  --progress-half: 50%;
  --progress-full: 100%;
}

@utility progress-* {
  --progress-width: --value(--progress-*, [percentage]);
}
```

```html
<div class="progress-half md:progress-[72%] w-(--progress-width)"></div>
```

`progress-half` looks up `--progress-half`; `progress-[72%]` accepts an arbitrary percentage. `progress-72` and `progress-[4px]` do not satisfy either branch. `--progress-width` is a local runtime property, not another theme token. If bare integers are part of the public API, add `--progress-width: calc(--value(integer) * 1%);` inside the utility. Unresolved declarations drop out; keep the units consistent. Clamp a bounded result at the point of use.

```css
@utility clip-margin-* {
  overflow-clip-margin: --spacing(--value(integer));
  overflow-clip-margin: --value([length]);
}

@utility -offset-start-* {
  inset-inline-start: calc(--value(integer) * var(--spacing) * -1);
}

@utility offset-start-* {
  inset-inline-start: calc(--value(integer) * var(--spacing));
}
```

Use `overflow-clip clip-margin-2` or `clip-margin-[7px]`. Define a separate negative pattern only when negative values are meaningful. Do not silently interpret unitless numbers as pixels. Test the output, not just class completion.

| API | Use it for | Example |
| --- | --- | --- |
| `--value(--color-*)` | Existing named palette | `@utility ink-* { color: --value(--color-*); }` |
| `--value("auto", "inherit", [length])` | Explicit keywords or typed arbitrary input | `auto` is not a token lookup |
| `--value(ratio)` | Fraction consumed as one value | A `3/2` aspect ratio is not a value and modifier |
| `--modifier(integer)` | Optional slash parameter | `@utility steps-* { columns: --value(integer); gap: calc(--modifier(integer) * 1px); }` |
| `--default()` (4.3+) | Bare form or omitted modifier | `@utility lanes-* { column-count: --value(integer, --default(2)); }` |

For `steps-3/8`, expect three columns with an 8px gap; without `/8` only the columns declaration resolves. Avoid `[*]` when a narrower type works. Multiple values like `[10px_20px]` arrive as one CSS expression, not a destructured argument list. For independent values, compose classes or use separate CSS variables.

## Worked examples from the archive

**Independent background axes.** A combined `background-position` shorthand will reset the other axis. Expose a utility per axis if components need to vary them independently:

```css
@utility image-x-* {
  background-position-x: --spacing(--value(integer));
  background-position-x: --value("left", "center", "right", [length], [percentage]);
}
@utility image-y-* {
  background-position-y: --spacing(--value(integer));
  background-position-y: --value("top", "center", "bottom", [length], [percentage]);
}
```

`image-x-right image-y-[15%] md:image-x-4` changes only the horizontal position at `md`. `image-x-top` should emit nothing. See [axis-specific inputs](https://stackoverflow.com/a/79685819).

**Two properties with different value types.** A color and a line width can share a family when their names are unambiguous. The compiler drops unresolved declarations:

```css
@utility glyph-stroke-* {
  -webkit-text-stroke-width: --value([length]);
  -webkit-text-stroke-color: --value(--color-*, [color]);
}
```

Combine `glyph-stroke-[1px] glyph-stroke-sky-800` and inspect both computed longhands. Do not rely on the stroke alone for readability. A class-merging helper might mistakenly discard one of the two, so check the final DOM. See [text stroke](https://stackoverflow.com/a/79691173).

**A namespace is not a loop.** `--border-style-draft: dashed` will not create `border-draft` by analogy with colors. Register `@utility edge-* { border-style: --value(--border-style-*); }` and use `edge-draft border-2`. For a single base color alias set `--color-brand: var(--color-brand-600)` rather than expecting the compiler to pick a shade. Generate a whole set of aliases from a reviewed palette only if needed. See [border styles](https://stackoverflow.com/a/79704580) and [base colors](https://stackoverflow.com/a/79938383).

## Conditions are variants, not utilities

```css
@custom-variant expanded (&[aria-expanded="true"]);
@custom-variant short-screen {
  @media (height < 36rem) { @slot; }
}
```

`expanded:rotate-180` tests the same element. Use `group-aria-expanded:rotate-180` on a child of a `group` button instead. Prefer the built-in `aria-expanded:` if an alias adds no meaning. For a container, sibling or theme condition, see [variants](variants.md).

## CSS first, JS only where needed

For output that must be computed from external data, generate a reviewed CSS token file before the Tailwind step or retain a compatible JS plugin. Do not depend on private `tailwindcss/lib/...` imports such as historical palette flatteners. For a shared plugin, test its supported Tailwind majors and actual published entry.

```css
@import "tailwindcss";
@plugin "@tailwindcss/forms" {
  strategy: "class";
}
```

This requires the installed plugin and its option API. CSS plugin options are not JavaScript callbacks. In v3 use `plugins` in the JS config; `addUtilities` registers fixed selectors, `matchUtilities` accepts values, `addVariant` or `matchVariant` registers conditions. In v4 prefer `@utility` and `@custom-variant` for the same simple cases.

**Review contract:** compile a valid name, an invalid value, a responsive variant and a consumer override. Check the custom property on the correct element. Verify editor completion separately and test the class-merging helper if used.

Evidence: [functional progress](https://stackoverflow.com/a/79760469), [namespace choice](https://stackoverflow.com/a/79656982), [multiple inputs](https://stackoverflow.com/a/79464174), [palette](https://stackoverflow.com/a/79771971), [options](https://stackoverflow.com/a/79396352). Docs: [custom styles](https://tailwindcss.com/docs/adding-custom-styles), [v3 plugins](https://v3.tailwindcss.com/docs/plugins), [4.3 changes](https://tailwindcss.com/blog/tailwindcss-v4-3).
