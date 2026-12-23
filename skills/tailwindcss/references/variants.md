# Conditions, selectors and responsive behavior

Translate the requirement to a CSS relationship before choosing a variant. Check the rendered DOM, not the component tree.

| Relationship | Example | Important constraint |
| --- | --- | --- |
| Element's own state | `disabled:opacity-50 aria-expanded:rotate-180 data-[state=open]:block` | The actual attribute or state belongs on that node. ARIA does not implement interaction. |
| Ancestor state | Parent `group/item`, child `group-hover/item:underline group-focus-within/item:underline` | Name nested groups to prevent a matching outer group from triggering unrelated children. |
| Earlier sibling | Checkbox `peer/consent`, following hint `peer-checked/consent:hidden` | CSS `~` needs the same parent and a following target. It cannot reach a preceding sibling. |
| Descendant state | `has-checked:bg-sky-50` on a label, `has-[>input:invalid]:border-red-600` on a wrapper | Use `:has()` on a common ancestor, not a peer with the wrong direction. |
| Direct vs deep child | `*:p-2`, `**:text-sm`, `[&>li:nth-child(3n+1)]:clear-start` | Direct children differ from all descendants. A child utility may lose to the generated child rule. |
| Negation or structural test | `not-disabled:hover:bg-sky-700`, `nth-[3n+1]:font-bold`, `odd:bg-slate-50` | `nth-child` counts siblings, including visually hidden ones. |
| Generated content | `before:content-['New']`, `after:content-[attr(data-unit)]` | Keep essential labels in real accessible text. Escape literal underscores in ambiguous values. |

For an earlier label reacting to a later input, use `[&:has(+_input:checked)]:font-bold` or reorder the markup if that improves semantics. In arbitrary selectors `&` is the current element and `_` can represent a space. For complex reusable conditions, register a named variant instead of repeating an escaped selector.

When a condition fails, inspect the emitted selector or query and toggle just that condition. If it matches but the property still loses, switch to the [cascade guide](cascade.md).

## Responsive decisions

```html
<section class="@container/card">
  <div class="grid grid-cols-1 gap-4 @md/card:grid-cols-2 lg:gap-6">
    <article>Summary</article>
    <article>Details</article>
  </div>
</section>
```

- `md:` means **viewport width at least** the configured `md` (default 48rem). `@md/card:` tests the named ancestor's inline size (default `@md` is 28rem). A query cannot style its own query container by measuring itself. Resize the **parent** while holding the viewport constant to verify this.
- No prefix means every size. Use `md:max-lg:grid-cols-2` for a bounded interval, `max-md:hidden` below `md`, or `min-[52rem]:flex` for a one-off. A desktop-first design can start with desktop defaults and use `max-*`. Include a viewport meta tag on mobile.
- `@container` establishes an inline-size query context. In v4.3 `@container-size` adds block-size containment: supply an appropriate height or the container can collapse. `@min-[30rem]:...` and `@max-md:...` are container conditions, not viewport variants. Tailwind v3 uses the container queries plugin for this pattern.
- `container` without `@` is a **width utility**. Center with `mx-auto`, add `px-4` explicitly or extend it with `@utility container { margin-inline: auto; padding-inline: 1rem; }`. A breakpoint name does not automatically produce a `w-screen-*` family. Use `max-w-[64rem]` or a `--container-*` token for a fixed cap.

```css
@theme {
  --breakpoint-xs: 30rem;
  --breakpoint-3xl: 120rem;
  --container-panel: 34rem;
}
@custom-variant landscape-short {
  @media (orientation: landscape) and (height < 32rem) { @slot; }
}
```

Choose consistent units for sortable breakpoints. `--breakpoint-*: initial` deletes defaults, including `md:`. Use `@panel:grid-cols-2` for the custom container threshold. CSS variables cannot be substituted into native media query conditions with `var()`; use Tailwind's generated variants or literal conditions. For printing use `print:hidden` and verify print preview, not just viewport width.

### Printing is not a viewport breakpoint

Printing renders the page on a paper box, so a `lg:` rule may be false even if the desktop screen was wide. Do not assume `lg:hidden` hides print-only navigation; add `print:hidden` explicitly. If the design intentionally treats print as desktop, register a custom variant that matches either width or print:

```css
@custom-variant lg (@media (width >= 64rem), print);
@theme { --breakpoint-lg: 64rem; }
```

Use this deliberately: it also widens whatever `max-lg:` and other breakpoint-derived rules you generate. Tailwind breakpoint theme values must be static lengths, not expressions containing `@media`; custom media conditions belong in `@custom-variant`. Test in print preview and check page-break, link URLs and background printing. See [print versus `lg:`](https://stackoverflow.com/a/79773446).

## Input and state details

v4 `hover:` requires a hover-capable primary input. A touch device may never activate that rule. Pair it with `focus-visible:` or `focus-within:` and a real button or disclosure for toggles. Treat `active:` as a press, not a persistent selected state. Use `pointer-coarse:` and `any-pointer-fine:` on 4.1+ when input capability matters. Do not infer touch capability from screen width.

`open:` matches native open state, not an arbitrary `data-open` attribute. For a disclosure use `<details class="group">` and `group-open:rotate-180` on its icon. For a library that reports `data-state="open"`, match that attribute. Browser privacy restrictions limit `visited:` to specific color properties and hide history-dependent computed values.

In v4.3 CSS, `@variant hover:focus { ... }` requires both states; `@variant hover, focus { ... }` requires either. On older v4, nest `@variant` for AND or repeat rules for OR. In class strings `hover:focus:` stacks conditions, not alternatives.

Evidence: [peer direction](https://stackoverflow.com/a/79623278), [nth child](https://stackoverflow.com/a/79759038), [visited](https://stackoverflow.com/a/79638610), [width vs query](https://stackoverflow.com/a/79763587), [media queries](https://stackoverflow.com/a/79808150), [print breakpoint](https://stackoverflow.com/a/79773446), [grouped variants](https://stackoverflow.com/a/79934691). Docs: [states](https://tailwindcss.com/docs/hover-focus-and-other-states), [responsive design](https://tailwindcss.com/docs/responsive-design).
