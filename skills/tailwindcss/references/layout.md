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

This example deliberately gives the inner regions their own scrollbars. For a normal document, use `min-h-dvh flex flex-col` and let `main` grow with `flex-1`; remove forced inner scrolling. Keep browser UI behavior in mind: `h-screen` is `100vh`, `h-dvh` tracks the dynamic viewport and `h-svh` uses the small viewport.

| Symptom | Root check | Pattern |
| --- | --- | --- |
| `h-full` or `max-h-full` ignored | Does the containing block have a definite height? `h-fit` is not a viewport constraint. | Constrain the intended ancestor or use a flex/grid track. |
| Content pushes the page instead of scrolling | Which flex/grid item refuses to shrink? | Put `min-h-0` on intermediate column items, `min-w-0` on row items and `overflow-auto` on the intended scroller. |
| Image or avatar squashes | Flex items shrink by default. | `size-10 shrink-0 rounded-full object-cover`; allow the text sibling to shrink. |
| Columns exceed 100% | Two `w-1/2` items plus `gap` need extra space. | Use `grid grid-cols-2 gap-4` or two `min-w-0 flex-1` children. |
| `justify-between` appears inert | The container has no spare main-axis space or wraps. | Inspect `flex-direction`, parent size and the effect of `grow`. Use `gap` for fixed spacing. |
| Shorter column should stay visible | Grid stretch may make a sticky item as tall as its track. | Use `self-start sticky top-4` and enough parent scroll distance. |
| Horizontal scrollbar without obvious cause | `w-screen` may include the scrollbar; a long token or fixed child can exceed the parent. | Compare `scrollWidth` with `clientWidth`. Prefer `w-full` inside existing containers. |

`sticky` needs an inset and room to travel. An ancestor with `overflow-hidden` or `overflow-auto` may change the scrolling ancestor even if it never visibly scrolls. A larger `z-index` does not escape clipping or an ancestor stacking context. For clipped shadows reserve padding, move the shadow outside the scroller or render a floating overlay in a suitable portal. `overflow-x-visible` with vertical scrolling can compute to `auto`.

For scroll snapping put `snap-x snap-mandatory overflow-x-auto` on a constrained row and `shrink-0 snap-start` on each child. Use `scroll-pt-*` on a scroller for a fixed toolbar, `scroll-mt-*` on an anchor for its own offset. Check keyboard navigation and oversized content.

## Grid, alignment and direction

- For fluid cards use `grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4`. `auto-fit` collapses unused tracks, `auto-fill` retains them. `min(100%,16rem)` prevents a single track exceeding a very narrow parent.
- For a continuous grid border, let a parent background show through `gap-px` and give each tile an opaque background. Check the last incomplete row. A full-width divider should be a `col-span-full` grid item, not an absolutely positioned child of a single cell.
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

Evidence: [viewport](https://stackoverflow.com/a/79842784), [percentage height](https://stackoverflow.com/a/79809311), [clipping](https://stackoverflow.com/a/79030174), [grid borders](https://stackoverflow.com/a/79764242), [clamp](https://stackoverflow.com/a/79634869), [direction](https://stackoverflow.com/a/79674329), [checkbox](https://stackoverflow.com/a/79774659), [picker](https://stackoverflow.com/a/79774902). Docs: [wrapping](https://tailwindcss.com/docs/overflow-wrap), [line clamp](https://tailwindcss.com/docs/line-clamp), [field sizing](https://tailwindcss.com/docs/field-sizing).
