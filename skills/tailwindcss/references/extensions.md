# Design a utility or variant

Start from the desired CSS declaration. Check whether an existing utility accepts the value, whether the property is supported in target browsers, and whether the name conflicts with a core utility or a class-merging helper. A new `@theme` namespace does not create an arbitrary family of utilities on its own. Defining a same-name `@utility flex-1` does not reliably replace the built-in rule; both rules can be emitted. Choose a distinct public name instead of relying on override order or patching the core class in a base layer. See [same-name utility collision](https://stackoverflow.com/a/79651615).

For recipes, [jump to the examples](#worked-examples-from-the-archive) and search the headings for axes, stroke, spacing, viewport, animation or image layers. For a class that works in markup but fails in a CSS module, check [compilation context](apply.md#separate-compilation-units) first.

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
  --progress-width: calc(--value(integer) * 1%);
  --progress-width: calc(--value([ratio]) * 100%);
}
```

```html
<div class="progress-half md:progress-[72%] w-(--progress-width)"></div>
```

`progress-half` looks up `--progress-half`, `progress-[72%]` accepts an arbitrary percentage, `progress-72` uses the integer branch and `progress-1/2` uses the ratio branch. The fraction is a **value**, not a slash modifier: modifiers come from `--modifier(...)`. Unresolved declarations drop out, so you can list value shapes on one property. Values outside the intended range still parse; clamp or validate them at the point of use. Keep the units consistent and inspect the compiled CSS. See [progress functional utility](https://stackoverflow.com/a/79760469).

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
| `--value(ratio)` | Fraction consumed as one value | `progress-1/2`; the slash belongs to the value, not a modifier |
| `--modifier(integer)` | Optional slash parameter | `@utility steps-* { columns: --value(integer); gap: calc(--modifier(integer) * 1px); }` |
| `--modifier(--color-*)` | Optional named color as a second value | `@utility pair-* { color: --value(--color-*); background-color: --modifier(--color-*); }` |
| `--default()` (4.3+) | Bare form or omitted modifier | `@utility lanes-* { column-count: --value(integer, --default(2)); }` |

For `steps-3/8`, expect three columns with an 8px gap; without `/8` only the columns declaration resolves. Avoid `[*]` when a narrower type works. Multiple values like `[10px_20px]` arrive as one CSS expression, not a destructured argument list. For independent values, compose classes or use separate CSS variables.

### Optional modifiers and multiple inputs

A modifier can be a second named color or an opacity input. Keep the missing case valid, and test an invalid modifier because unresolved declarations are dropped rather than reported as a class error:

```css
@utility pair-* {
  --pair-bg: --modifier(--color-*);
  color: --value(--color-*);
  background-color: var(--pair-bg, transparent);
}
```

For an alpha modifier, add a separate declaration such as `background-color: color-mix(in srgb, --value(--color-*) calc(--modifier(integer) * 1%), transparent);` and keep a plain fallback or `@supports` branch when older browsers matter. `pair-sky-500` uses the fallback background; `pair-sky-500/emerald-950` supplies both colors. A CSS variable such as `--btn-bg-primary` is only a value: register it through an explicit `@utility btn-bg-* { background-color: --value(--btn-bg-*); }`, and use a separate utility for another property. See [named color modifiers](https://stackoverflow.com/a/79771971), [multiple input branches](https://stackoverflow.com/a/79838966) and [component-scoped names](https://stackoverflow.com/a/79690478).

Within one utility, multiple `--value()` and `--modifier()` references are each retained for every invocation, and nested variant blocks re-evaluate those inputs:

```css
@utility bordershadow-* {
  --optional-border-color: --modifier(--color-*);
  box-shadow: --value(--color-*) 0 10px 10px 0,
    var(--optional-border-color, --value(--color-*)) 0 0 0 3px;

  @variant lg {
    box-shadow: --value(--color-*) 0 10px 10px 0,
      var(--optional-border-color, --value(--color-*)) 0 0 0 3px;
  }
}
```

`bordershadow-sky-400/yellow-100` resolves both colors; `hover:bordershadow-amber-600` still applies the hover condition to the whole utility. When a branch declares a separate custom property, verify the composed value in computed styles rather than assuming a missing modifier keeps a previous declaration. A standalone example also shows numeric widths through `--value(integer)` with a unit conversion and `--modifier(integer)` for the second width.

## Worked examples from the archive

### Independent background axes

A combined `background-position` shorthand will reset the other axis. Expose a utility per axis if components need to vary them independently:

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

### Text stroke: two properties with different value types

A color and a line width can share a family when their names are unambiguous. The compiler drops unresolved declarations:

```css
@utility glyph-stroke-* {
  -webkit-text-stroke-width: --value([length]);
  -webkit-text-stroke-color: --value(--color-*, [color]);
}
```

Combine `glyph-stroke-[1px] glyph-stroke-sky-800` and inspect both computed longhands. Do not rely on the stroke alone for readability. A class-merging helper might mistakenly discard one of the two, so check the final DOM. See [text stroke](https://stackoverflow.com/a/79691173).

### A namespace is not a loop

`--border-style-draft: dashed` will not create `border-draft` by analogy with colors. Register `@utility edge-* { border-style: --value(--border-style-*); }` and use `edge-draft border-2`. For a single base color alias set `--color-brand: var(--color-brand-600)` rather than expecting the compiler to pick a shade. To expose a whole generated scale such as `bg-base-500` from another palette, copy the shades into `@theme` or generate a reviewed CSS token/plugin mapping; there is no built-in palette-alias directive. Avoid names that collide with core utility families and test a merging helper. See [border styles](https://stackoverflow.com/a/79704580) and [base colors and palette aliases](https://stackoverflow.com/a/79938383).

### Override one axis without changing the spacing scale

Do not redefine `--spacing` to fix a single margin. A fixed utility or a local declaration is enough:

```css
@utility mx-max { margin-inline: 100vh; }
```

Use `mx-[100vh]` for a one-off. Theme namespaces accept named tokens, not arbitrary new utility families, so a new value on an unknown namespace silently does nothing. See [single-axis override](https://stackoverflow.com/a/79518140).

### Viewport height minus a header

A parameterized utility can subtract spacing or an explicit length from `100dvh` without hard-coding the page header height:

```css
@utility h-dvh-minus-* {
  height: calc(100dvh - var(--spacing) * --value(integer));
  height: calc(100dvh - --value([length]));
}
```

`h-dvh-minus-14` subtracts 14 spacing units; `h-dvh-minus-[64px]` subtracts a fixed length. Maintain a simple unit convention and prefer a flex column with `min-h-0 flex-1` for the main region when it should simply fill the remaining space. Repeat the pattern only for a real second axis; do not generate dozens of one-off heights. See [viewport-minus-header utility](https://stackoverflow.com/a/79546693).

### Animation duration and repeat count

`duration-*` is for transitions, not animations. Register separate functional utilities and never multiply an iteration count by a time unit:

```css
@utility animate-duration-* {
  animation-duration: calc(--value(integer) * 1s);
}

@utility animate-repeat-* {
  animation-iteration-count: --value(integer);
}

@utility animate-repeat-infinite {
  animation-iteration-count: infinite;
}
```

Then use `animate-duration-2 animate-repeat-3` or `animate-repeat-infinite`. If you need milliseconds, document or implement one convention; do not let the same bare number mean seconds in one utility and milliseconds in another. Check computed `animation-duration`, `animation-iteration-count` and reduced-motion behavior. The archived snippet mistakenly multiplied the repeat count by `1s`; the corrected pattern above keeps count unitless. See [animation duration and repeat](https://stackoverflow.com/a/79570405).

### Independent image and color layers

Tailwind's slash modifier already handles color alpha, so do not rebuild the legacy `bg-opacity-*` utility unless an external API requires it. For a photo panel where tint color and opacity vary independently, keep local CSS variables and layer a `linear-gradient` over the image value:

```css
@property --photo-alpha {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 50%;
}

@utility photo-tint-* {
  --photo-tint: --value(--color-*);
  background-image:
    linear-gradient(
      color-mix(in srgb, var(--photo-tint) var(--photo-alpha), transparent),
      color-mix(in srgb, var(--photo-tint) var(--photo-alpha), transparent)
    ),
    var(--photo-image);
  @supports (color: color-mix(in lab, red, red)) {
    background-image:
      linear-gradient(
        color-mix(in oklab, var(--photo-tint) var(--photo-alpha), transparent),
        color-mix(in oklab, var(--photo-tint) var(--photo-alpha), transparent)
      ),
      var(--photo-image);
  }
}
```

Set `--photo-image: url(...)` and `--photo-alpha` on the element. Use a distinct `@utility` name rather than overriding built-in `bg-*`; check the supported browser baseline for `color-mix()` and `@property` (both are within the v4 target baseline, but verify if your project supports older browsers). See [image plus tint](https://stackoverflow.com/a/79837167), [background opacity layer](https://stackoverflow.com/a/79837064) and [legacy bg-opacity replacement](https://stackoverflow.com/a/79705012).

## Conditions are variants, not utilities

```css
@custom-variant expanded (&[aria-expanded="true"]);
@custom-variant short-screen {
  @media (height < 36rem) { @slot; }
}
```

`expanded:rotate-180` tests the same element. Use `group-aria-expanded:rotate-180` on a child of a `group` button instead. Prefer the built-in `aria-expanded:` if an alias adds no meaning. For a container, sibling or theme condition, see [variants](variants.md).

## CSS first, JS only where needed

Start with `@utility` and `@custom-variant`. Use a compatible JS plugin when behavior needs build-time JavaScript, an existing plugin package or v3 compatibility. For authoring, `@plugin` options, custom namespaces, shared config and monorepo ownership, follow [plugins, namespaces and configuration](plugins.md).

```css
@import "tailwindcss";
@plugin "@tailwindcss/forms" {
  strategy: "class";
}
```

A package plugin must be installed; an option block is literal data, not a JavaScript callback. Keep v3 registration in its `plugins` config and v4 registration in CSS. Do not duplicate the same behavior as both a JS plugin and `@utility`; check its [cascade layer](cascade.md) and public package exports. The plugin guide covers verification.

Evidence: [functional progress](https://stackoverflow.com/a/79760469), [same-name collision](https://stackoverflow.com/a/79651615), [named modifiers](https://stackoverflow.com/a/79771971), [multiple inputs](https://stackoverflow.com/a/79838966), [component-scoped names](https://stackoverflow.com/a/79690478), [axis override](https://stackoverflow.com/a/79518140), [viewport utility](https://stackoverflow.com/a/79546693), [animation timing](https://stackoverflow.com/a/79570405), [image tint](https://stackoverflow.com/a/79837167), [namespace choice](https://stackoverflow.com/a/79656982), [multiple arbitrary values](https://stackoverflow.com/a/79464174), [palette aliases](https://stackoverflow.com/a/79938383), [options](https://stackoverflow.com/a/79396352). Docs: [custom styles](https://tailwindcss.com/docs/adding-custom-styles), [v3 plugins](https://v3.tailwindcss.com/docs/plugins), [4.3 changes](https://tailwindcss.com/blog/tailwindcss-v4-3).
