# When a generated class loses

Inspect the matched declaration on the actual node, including pseudo-elements and inherited properties. A missing rule, a nonmatching rule and a crossed-out rule require different fixes.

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
