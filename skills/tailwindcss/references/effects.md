# Images, paint and motion

## Isolate the paint layer

```html
<article class="relative isolate overflow-hidden rounded-xl bg-slate-950 p-6 text-white">
  <img src="/images/lake.webp" alt="" class="absolute inset-0 -z-10 size-full object-cover opacity-35">
  <h2 class="text-xl font-semibold">Lake conditions</h2>
</article>
```

`isolate` keeps the negative-z decorative image inside this stacking context. Only the image fades. For meaningful imagery use descriptive alt text. For a flat translucent panel use `bg-slate-950/60`, not `opacity-60` on its parent. Measure text contrast against the lightest part of the final composite.

- **Missing image:** check computed `background-image`, then the final URL and network response. `bg-[url('/images/lake.webp')]` assumes a public asset at that root. For hashed assets import the file through the bundler and bind a trusted URL with an inline `backgroundImage` or CSS variable. Do not build a utility string from an unresolved module path.
- **Repeated asset:** register `@utility bg-lake { background-image: url("./lake.webp"); }` in processed CSS. Check rebasing in the final build. An old `theme.extend.backgroundImage` object will not be auto-loaded in v4.
- **Crop vs fit:** `object-cover` crops a replaced element inside a constrained box; `bg-cover bg-center` controls a CSS background. `aspect-video` sets a ratio, not a guaranteed height when both dimensions are fixed.
- **Gradients:** use `bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600`, `bg-linear-45`, `bg-radial` or `bg-conic` in v4. For transparent clipped text, `bg-clip-text text-transparent` needs a visible background and a readable fallback in forced colors.
- **Rounded gradient border:** `border-image` does not follow `border-radius` as expected. Prefer an outer `rounded-2xl bg-linear-to-r from-sky-500 to-teal-500 p-px` and inner `rounded-[calc(1rem_-_1px)] bg-white` when the outer radius is 1rem. Or use a transparent border and two backgrounds clipped to padding and border boxes.
- **Shadow or ring:** pair geometry with color, e.g. `shadow-lg shadow-sky-900/20`. A ring is a shadow, not a layout border. `drop-shadow-*` follows rendered alpha rather than a rectangular box. Check clipping before increasing the shadow. v4.1 adds text shadows and masks; neither replaces an accessible focus outline.

Compare the element with and without the effect in DevTools. If its box is already wrong with the effect disabled, inspect [layout](layout.md) before changing paint utilities.

## Decide what changes over time

For a transition, define a resting style, a reachable end state, the properties and a duration. For repeated independent motion use a keyframe animation. Neither creates application state or supplies missing audio data.

```html
<button class="rounded-md bg-sky-800 px-3 py-2 text-white transition-[background-color,translate] duration-200 hover:bg-sky-900 motion-safe:hover:-translate-y-0.5 focus-visible:outline-2">
  Save
</button>
```

In v4 `translate`, `rotate` and `scale` can be individual properties. `transition-[transform]` alone may not animate them. `duration-300` controls transition duration, not `animation-duration`. Avoid `transition-all` on a theme root: unrelated text and layout properties can animate on startup.

```css
@theme inline {
  --animate-enter: enter var(--enter-time, 180ms) ease-out both;
  @keyframes enter {
    from { opacity: 0; translate: 0 0.5rem; }
    to { opacity: 1; translate: 0 0; }
  }
}
```

Use `motion-safe:animate-enter` and set `--enter-time` on the animated element. Keep keyframes outside `@theme` when they must survive independently of the generated animation utilities. In v3 define `theme.extend.keyframes` and `theme.extend.animation` in JS. To replay a one-shot animation, inspect whether the element remounted or its animation name changed. For custom duration/repeat functional utilities, keep time and iteration count as separate units; see [animation utilities](extensions.md).

## Native dialog entry and exit

```html
<dialog aria-label="Preview" class="opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 open:opacity-100 starting:open:opacity-0 motion-reduce:transition-none backdrop:bg-black/50">
  <form method="dialog"><button>Close</button></form>
</dialog>
```

Open with `showModal()`, not by toggling display alone. The opening state needs a starting value because the dialog was not rendered before opening. `transition-discrete` allows discrete changes such as `display`; including `overlay` helps retain the top layer during exit where supported. Test entry, Escape, close, focus return and reduced motion. Provide a visible label or accessible name for the dialog in real use. The dialog must remain usable without transition support.

Evidence: [background path](https://stackoverflow.com/a/79459726), [opacity](https://stackoverflow.com/a/79766165), [gradient angle](https://stackoverflow.com/a/79868410), [border radius](https://stackoverflow.com/a/79743268), [dialog](https://stackoverflow.com/a/79932050). Docs: [animation](https://tailwindcss.com/docs/animation), [discrete transitions](https://tailwindcss.com/docs/transition-behavior).
