# When a generated class loses

Inspect the matched declaration on the actual node, including pseudo-elements and inherited properties. A missing rule, a nonmatching rule and a crossed-out rule require different fixes.

If the class is absent from the DOM, compare component inputs with the final class string first. A [class merger](#mergers-and-conflict-groups) can remove a token before the browser sees it.

## Resolve conflicts at the right level

1. **DOM:** Is the class there after rendering? A class combiner joins strings. A merging helper may remove a conflict before the browser sees it. Compare its input and output, especially with a prefix, a custom scale or a new Tailwind major.
2. **Condition:** Check the selector, pseudo-state and active media or container query. A parent cannot override a child's explicit `color` by inheritance alone. A slotted component may style an inner element rather than the wrapper.
3. **Cascade:** For normal author rules, unlayered CSS outranks layered CSS. Among layers, later layers win before specificity matters. Within the winning layer compare specificity and then order for otherwise tied rules. Inline styles, important declarations, animations and transitions require separate inspection.
4. **Value:** Resolve `var()` at the element. Inspect longhands after shorthands, such as `background` resetting `background-image`. `width` can win and still be constrained by flex shrinking or `max-width`.

`class="p-2 p-6"` and `class="p-6 p-2"` provide the same selector matches. Tailwind orders generated CSS; the rightmost HTML token is not a cascade rule. Choose a single value at the component boundary. `p-4 md:p-8` deliberately assigns two different conditions. For caller overrides, define whether the component accepts a variant prop, a slot class or a merger with tested conflict groups.

## Put defaults below overrides

```css
@layer theme, base, vendor, components, utilities;
@import "tailwindcss";
@import "./widget.css" layer(vendor);

@layer base {
  h1 { font-weight: 700; }
}
@layer components {
  .notice { padding: 1rem; }
}
```

Declare order before any layer is established. With ordinary declarations `class="notice p-2"` uses `p-2`. Loading the vendor CSS again unlayered defeats the example. For CSS-in-JS libraries such as MUI, configure the library's layer support and actual layer name instead of assuming import order controls runtime injection. For Radix themes, inspect the real wrapper, portal root and inherited variables.

For `!important`, layer order reverses and important layered declarations outrank important unlayered ones. Use `text-red-600!` for a narrowly justified v4 override. A global `@import "tailwindcss" important;` affects utility declarations broadly, not just the broken widget. Prefer controlling the layer or component API.

## Preflight or no Preflight?

Preflight removes default margins, normalizes borders, unstyles headings and lists, and makes media like images block-level and responsive. It does not imply a failed build. Restore intentional defaults with a local wrapper or `@layer base`. Preserve list semantics for assistive technology; use `role="list"` where unstyled lists lose those semantics. In v4 use `cursor-pointer` on interactive controls where the design requires it. An anchor without `href` is not a working link.

For an existing host with its own reset, import just theme and utilities:

```css
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme) prefix(tw);
@import "tailwindcss/utilities.css" layer(utilities) prefix(tw) source(none);
@source "./widget";
```

Use `tw:flex tw:hover:bg-sky-600 tw:-mt-2`. With a full import use `@import "tailwindcss" prefix(tw);`. Define theme keys without the prefix; emitted variable names are prefixed. In v3 the comparable knobs are `corePlugins: { preflight: false }` and `prefix: "tw-"`, not the split import syntax.

A prefix avoids many naming collisions; it does not scope resets, inherited styles or arbitrary vendor rules. Without Preflight explicitly check `box-sizing`, border style (`border-solid`), images and form controls. A scoped component selector limits its own rules, not global utilities. Shadow DOM needs its own stylesheet inside the root; portal content outside that root needs a separate plan. Use an iframe when the host and widget must have independent documents.

Evidence: [specificity](https://stackoverflow.com/a/79827474), [Radix](https://stackoverflow.com/a/79807110), [MUI](https://stackoverflow.com/a/79996759), [partial prefix](https://stackoverflow.com/a/79903966), [duplicated output](https://stackoverflow.com/a/79748371), [cursor](https://stackoverflow.com/a/79776675). Docs: [Preflight](https://tailwindcss.com/docs/preflight), [utility conflicts](https://tailwindcss.com/docs/styling-with-utility-classes).

## Integrate a CSS-in-JS or component library

Put third-party defaults in a named layer below `components` (or the layer the library documents), and keep Tailwind utilities last. Declare the full order up front; the adapter must actually emit or wrap its rules into that layer.

| Library | Layer setup | Library-side switch |
| --- | --- | --- |
| MUI (Emotion) | `@layer theme, base, mui, components, utilities;` | Wrap the app in `<StyledEngineProvider enableCssLayer>` so Emotion emits into `mui`. Utilities can then override MUI without `!important`. |
| Ant Design | `@layer theme, base, antd, components, utilities;` with partial Tailwind imports if needed. | Wrap in `<StyleProvider layer>` from `@ant-design/cssinjs`. |
| Radix Themes | `@import "@radix-ui/themes/styles.css" layer(components);` after Tailwind. | Prefer component props and tokens; keep app defaults in `base` or `components`. |
| Chakra UI | `@layer reset, tokens, theme, base, recipes, components, utilities;` after reducing reset conflict. | Decide which preflight/reset survives; Chakra is not designed around Tailwind, so consider one styling system. |

```css
/* MUI example: declaration must come before imports/rules */
@layer theme, base, mui, components, utilities;
@import "tailwindcss";
@import "./app.css" layer(components);
```

```tsx
<StyledEngineProvider enableCssLayer>
  <App />
</StyledEngineProvider>
```

Do not solve a layer-order mismatch with `!important`: it inverts layer priority and makes the next override harder. See [Radix and layer order](https://stackoverflow.com/a/79807110), [MUI layers](https://stackoverflow.com/a/79996759), [Ant Design layers](https://stackoverflow.com/a/79758663), [Chakra layers](https://stackoverflow.com/a/79674300).

Library components may ship their own reset assumptions. Inspect the actual class on the rendered element and whether it is a utility, a library class, or a CSS-in-JS rule. A utility that loses is usually in an earlier layer or overridden by a more specific component selector.

## Restore browser defaults inside one wrapper

Preflight is global, so do not undo it globally just for one rendered document. Scope a reset or restoration to the host element and make it win only inside that subtree:

```css
.editor-document {
  margin: 0;
}

.editor-document :where(h1, h2, h3, p, ul, ol) {
  margin-block: revert;
}

.editor-document :where(h1, h2, h3) {
  font-size: revert;
  font-weight: revert;
  line-height: revert;
}

.editor-document :where(ul, ol) {
  list-style: revert;
  padding-inline-start: revert;
}
```

`revert` restores the user-agent value at that cascade level; if a third-party editor already resets everything, give the scope a stronger selector (or put the restore in the editor's own layer) and inspect computed styles. Avoid `all: unset` on arbitrary content: it erases useful inherited typography and can break editor internals. Prefer `:where()` for wrapper selectors so Tailwind utilities still win on individual elements. See [partial Tailwind setup](https://stackoverflow.com/a/79430661) and [scoped editor restore](https://stackoverflow.com/a/79430689).

## Mergers and conflict groups

A class merger such as `tailwind-merge` is not a compiler. It removes candidate strings using its own class-group table, so a custom utility may be unknown to it and both classes remain. After upgrading Tailwind or adding `@utility`, test the merger output directly. Extend its theme/class groups when the new utility owns a property that must conflict with an existing family, and prefer one naming family for variants of the same width or radius. See [tailwind-merge custom classes](https://stackoverflow.com/a/79666459).

## Layers and `@import` rules

- Declare `@layer theme, base, components, utilities;` before importing or declaring layered rules. An undeclared layer gets appended at first use, which can put vendor CSS after utilities.
- Unlayered author CSS outranks layered CSS. Importing a library without `layer(...)` keeps it unlayered even if a layer order exists.
- `@import` must precede ordinary style rules. Local CSS layer statements may be placed before imports per CSS cascade rules, but keep the same order in every entry and avoid ordinary rules before imports. Put `@import` statements first, then ordinary `@layer` rule blocks and `@theme`/`@utility`. See [import placement](https://stackoverflow.com/a/79648397), [cascade layers](https://stackoverflow.com/a/79777221), [layer order](https://stackoverflow.com/a/79777970). General CSS rule (X1): when a host stylesheet overrides a utility, first determine whether it is unlayered, in a later layer or more specific; then assign it to the documented layer, scope it, or raise only the one utility (`text-red-600!`). Avoid raising all utilities globally.
