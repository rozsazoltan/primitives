# Layout, text and controls

When computed CSS is correct but the page is wrong, inspect the containing block, available space, intrinsic minimums and nearest scrolling ancestor. Reproduce with long content, at least two siblings and an empty state. A single short label hides most sizing bugs.

## Height, scrolling and shrinkage

```html
<div class="flex h-dvh flex-col">
  <header class="shrink-0">Tools</header>
  <main class="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_auto]">
    <section class="min-w-0 overflow-auto">
      <h2 class="sticky top-0 z-10 bg-white">Results</h2>
      <p class="wrap-anywhere">A long unbroken identifier</p>
    </section>
    <aside class="hidden w-56 overflow-auto md:block">Filters</aside>
  </main>
</div>
```

This example deliberately gives the inner regions their own scrollbars. For a normal document, use `min-h-dvh flex flex-col` and let `main` grow with `flex-1`; remove forced inner scrolling. Keep browser UI behavior in mind: `h-screen` is `100vh`, which can be taller than the visible area while mobile browser bars are shown. `h-dvh` tracks the dynamic viewport, `h-svh` uses the small viewport (stable when bars show) and `h-lvh` uses the large viewport. Test on a real mobile viewport with address-bar resizing and page zoom. If a header must be subtracted from the viewport height, use the [viewport-minus utility](extensions.md) instead of editing the global spacing scale. See [viewport height and mobile UI](https://stackoverflow.com/a/79842784), [dynamic viewport utilities](https://stackoverflow.com/a/79546693).

```html
<div class="flex min-h-dvh flex-col">
  <header class="shrink-0">Height-aware header</header>
  <main class="min-h-0 flex-1">Expands into the remaining height</main>
</div>
```

### Locate the size constraint

| Symptom | Root check | Pattern |
| --- | --- | --- |
| `h-full` or `max-h-full` ignored | Does the containing block have a definite height? `h-fit` is not a viewport constraint. | Constrain the intended ancestor or use a flex/grid track. |
| Content pushes the page instead of scrolling | Which flex/grid item refuses to shrink? | Put `min-h-0` on intermediate column items, `min-w-0` on row items and `overflow-auto` on the intended scroller. |
| Image or avatar squashes | Flex items shrink by default. | `size-10 shrink-0 rounded-full object-cover`; allow the text sibling to shrink. |
| Columns exceed 100% | Two `w-1/2` items plus `gap` need extra space. | Use `grid grid-cols-2 gap-4` or two `min-w-0 flex-1` children. |
| `justify-between` appears inert | The container has no spare main-axis space or wraps. | Inspect `flex-direction`, parent size and the effect of `grow`. Use `gap` for fixed spacing. |
| Shorter column should stay visible | Grid stretch may make a sticky item as tall as its track. | Use `self-start sticky top-4` and enough parent scroll distance. |
| Horizontal scrollbar without obvious cause | `w-screen` may include the scrollbar; a long token or fixed child can exceed the parent. | Compare `scrollWidth` with `clientWidth`. Prefer `w-full` inside existing containers. |

### Sticky positioning and scroll containers

`sticky` needs an inset and room to travel. An ancestor with `overflow-hidden` or `overflow-auto` may change the scrolling ancestor even if it never visibly scrolls. A larger `z-index` does not escape clipping or an ancestor stacking context. For clipped shadows reserve padding, move the shadow outside the scroller or render a floating overlay in a suitable portal. `overflow-x-visible` with vertical scrolling can compute to `auto`.

For a shorter sidebar that should remain visible while a taller sibling scrolls, make the **inner** wrapper sticky and align its contents to the end:

```html
<div class="flex items-start gap-6">
  <main class="min-w-0 flex-1">Long article</main>
  <aside class="w-64 self-start">
    <div class="sticky top-4 flex flex-col justify-end gap-4">
      <!--sidebar panes-->
    </div>
  </aside>
</div>
```

The wrapper pins to the top while its flex alignment puts the last pane at the bottom of the available height. Check the wrapper's height against the sidebar content; if the wrapper is taller than the viewport, only part of it can stick. See [sticky shorter sidebar](https://stackoverflow.com/a/79755541).

For two side-by-side tables that share one parent scroll, give each table wrapper its own bounded height (`max-h-* overflow-auto`) and synchronize their `scrollTop` in a scroll handler; `sticky` headers inside each wrapper then travel with their own table. The shared parent is not enough because sticky resolves against the nearest scrolling ancestor. See [synchronized sticky tables](https://stackoverflow.com/a/79735128).

`[scrollbar-gutter:stable]` (or `scrollbar-gutter: stable both-edges`) reserves space for a scrollbar so content does not jump when scrolling starts; it is not a way to hide the scrollbar. For a growing item whose base size depends on content rather than width, inspect `flex-basis` (`basis-*`) versus `width` (`w-*`): in a row flex container `basis` controls the initial main-axis size, and a long `flex-basis` can be constrained by `min-width`/`shrink`. See [scrollbar gutter](https://stackoverflow.com/a/79272231), [flex-basis](https://stackoverflow.com/a/76541474).

For scroll snapping put `snap-x snap-mandatory overflow-x-auto` on a constrained row and `shrink-0 snap-start` on each child. Use `scroll-pt-*` on a scroller for a fixed toolbar, `scroll-mt-*` on an anchor for its own offset. Check keyboard navigation and oversized content.

## Grid, alignment and direction

- For fluid cards use `grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4`. `auto-fit` collapses unused tracks, `auto-fill` retains them. `min(100%,16rem)` prevents a single track exceeding a very narrow parent.
- For a continuous grid border, let a parent background show through `gap-px` and give each tile an opaque background. Check the last incomplete row. A full-width divider should be a `col-span-full` grid item, not an absolutely positioned child of a single cell.
- A grid cannot center an incomplete final row because tracks are fixed columns. Use a wrapping flex row with a calculated child width when the last row must be centered: `flex flex-wrap justify-center gap-4 [&>*]:w-[calc((100%-var(--spacing)*12)/4)]` for four columns with `gap-4` (`3 * 1rem`), or split the grid items into rows. The calc width must match the actual gap and column count; check narrow viewports. See [centering an incomplete row](https://stackoverflow.com/a/79427460), [grid orphan tracks](https://stackoverflow.com/a/79682965).
- Use `relative` on the intended anchor for an `absolute inset-0` overlay. `place-items-center` aligns items in their grid areas; it does not center the entire grid's tracks. Match the positioning context to the requested geometry.
- Use `ms-*`, `me-*`, `ps-*`, `pe-*` and `text-start` for direction-aware UI. Test with `dir="rtl"`. For vertical writing use `[writing-mode:vertical-rl]` and logical sizes, not a rotation that leaves the original layout box in place.

## Overflowing text

```html
<div class="flex items-center gap-2">
  <div class="min-w-0 flex-1">
    <h3 class="truncate">Long single-line title</h3>
    <p class="line-clamp-3 md:line-clamp-none">Long description</p>
  </div>
  <button class="shrink-0">Details</button>
</div>
```

`truncate` combines no wrapping, hidden overflow and ellipsis. It needs a bounded inline size. `line-clamp-*` controls display and overflow; competing `flex`, `block` or vertical padding can reveal extra text. Put padding on a wrapper. `whitespace-pre-wrap` preserves line breaks while allowing wrapping. On 4.1+ `wrap-anywhere` affects intrinsic sizing; `wrap-break-word` permits emergency breaks without the same minimum-size effect. In earlier versions use `[overflow-wrap:anywhere]` where needed. `break-all` can split normal words.

## Native controls and accessibility

Use a real label, `focus-visible` feedback and a useful target (`min-h-11 px-3`, for example). `sr-only` visually hides text while keeping it available to assistive technology; `hidden` removes it from layout and normally the accessibility tree. Do not hide a focusable control without a visible focus indication on its proxy.

`accent-*` changes native accents, not every unchecked background. With `appearance-none`, supply checked, indeterminate, disabled, focus and forced-colors behavior yourself. Prefer native controls unless the design needs a complete replacement. `field-sizing-content` can grow a textarea in supporting browsers; set limits and keep a usable fallback. An arbitrary selector cannot make a browser support `::picker(select)` or style an OS-native popup.

### Textarea autosize

`field-sizing-content` is the CSS-first option where supported; add `max-h-*` and `resize-none`, and test browser support before relying on it. A portable fallback resets height to `auto` before reading `scrollHeight`, and must run on initial render and on every relevant input/change:

```js
const el = document.querySelector("textarea");
const resize = () => {
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
};
el.addEventListener("input", resize);
resize();
```

Set `rows="1"` to avoid an initial flicker, put `max-height` and `overflow-y: auto` on the textarea, and account for borders/padding if the measured height is clipped. Reset to `auto` before measuring is what allows shrinking after deletion; iOS/Safari line wrapping and minimum-height rules may still differ, so test on the target device. See [textarea autosize](https://stackoverflow.com/a/79508708), [`field-sizing`](https://stackoverflow.com/a/79508454).

### Range, number and date controls

Browsers use different pseudo-elements for range tracks and thumbs, so register one named condition that covers both engines:

```css
@custom-variant slider-track {
  &::-webkit-slider-runnable-track { @slot; }
  &::-moz-range-track { @slot; }
}
@custom-variant slider-thumb {
  &::-webkit-slider-thumb { @slot; }
  &::-moz-range-thumb { @slot; }
}
```

Use `slider-track:h-2 slider-thumb:size-4`, or define engine-specific variants (`slider-track--webkit`, `slider-track--moz`) when the engines need different declarations. No single pseudo-element works in all browsers. Keep the input keyboard-focusable. See [range pseudo-element variants](https://stackoverflow.com/a/79730528).

- Number spinners are inconsistent across browsers. Prefer `type="text" inputmode="numeric"` with validation and suitable keyboard, or hide the native spinner with `appearance-none` and provide explicit controls; check accessibility and `aria-valuenow` when building a custom stepper. See [number inputs](https://stackoverflow.com/a/79732287).
- `input.showPicker()` opens a native date/time/select picker on user activation. The input must remain rendered and focusable (for example `sr-only` or a zero-width positioned control), not `display:none`; cross-origin iframes may throw a `SecurityError`. Call it from a click handler and handle unsupported browsers. See [showPicker](https://stackoverflow.com/a/79409625).
- `line-clamp-*` sets `display:-webkit-box` and a line clamp; with `line-height:1` descenders can be clipped. Use a normal line height or override via a utility (`@utility line-clamp-* { line-height: revert; }`), or add bottom padding, then check selection and line height in the rendered font. See [line-clamp descenders](https://stackoverflow.com/a/79689030).
- `::picker(select)` styling requires a new Lightning CSS/optimizer; if an older build pipeline strips or rejects it, update the optimizer/framework rather than assuming a Tailwind class can enable the pseudo-element. See [optimizer version](https://stackoverflow.com/a/79774902).

Evidence: [viewport](https://stackoverflow.com/a/79842784), [viewport minus utility](https://stackoverflow.com/a/79546693), [textarea autosize](https://stackoverflow.com/a/79508708), [field sizing](https://stackoverflow.com/a/79508454), [sticky sidebar](https://stackoverflow.com/a/79755541), [synchronized sticky tables](https://stackoverflow.com/a/79735128), [percentage height](https://stackoverflow.com/a/79809311), [clipping](https://stackoverflow.com/a/79030174), [grid borders](https://stackoverflow.com/a/79764242), [incomplete row](https://stackoverflow.com/a/79682965), [clamp](https://stackoverflow.com/a/79634869), [direction](https://stackoverflow.com/a/79674329), [scrollbar gutter](https://stackoverflow.com/a/79272231), [flex-basis](https://stackoverflow.com/a/76541474), [slider variants](https://stackoverflow.com/a/79730528), [checkbox](https://stackoverflow.com/a/79774659), [number input](https://stackoverflow.com/a/79732287), [showPicker](https://stackoverflow.com/a/79409625), [line-clamp](https://stackoverflow.com/a/79689030), [picker](https://stackoverflow.com/a/79774902). Docs: [wrapping](https://tailwindcss.com/docs/overflow-wrap), [line clamp](https://tailwindcss.com/docs/line-clamp), [field sizing](https://tailwindcss.com/docs/field-sizing).
