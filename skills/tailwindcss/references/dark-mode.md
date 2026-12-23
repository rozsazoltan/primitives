# Color schemes, themes and first paint

First decide **who chooses the mode**. A system media query, a user override, a library theme provider and a brand attribute are different mechanisms. Pick one source of truth for the color scheme.

## System only or manual

With `@import "tailwindcss";` the default `dark:` follows `prefers-color-scheme: dark`. A `dark` class alone does not replace that media query. If the class disappears yet the page stays dark, inspect the generated selector or media condition before changing JavaScript. First try `bg-yellow-200 dark:bg-indigo-900` in both modes. [White with black text](https://stackoverflow.com/a/79633702) can look correct even when no CSS arrived.

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

html { color-scheme: light; }
html.dark { color-scheme: dark; }
```

For an attribute-based provider use `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` **instead**, then set `data-theme` consistently. `:where()` avoids extra specificity. `color-scheme` changes browser-rendered controls and scrollbars, not the `dark:` selector. For light-only UI, remove dark utilities or use manual activation and never set the trigger.

In v3.4.1+ configure `darkMode: "selector"` or `darkMode: ["selector", '[data-theme="dark"]']` in the JS config. Earlier v3 examples commonly use `"class"`. Migrating that file without loading it does not change v4's default.

## Light, dark and system with one class

Run the initial selection before the first paint in the document head using the project's CSP-approved mechanism. For SSR, a validated cookie and a server-rendered class can avoid an extra client correction for explicit choices. Never access `window` during server rendering.

```js
const system = window.matchMedia("(prefers-color-scheme: dark)");
function readChoice() {
  try { return localStorage.getItem("scheme"); }
  catch { return null; }
}
let choice = readChoice();
function syncScheme() {
  const dark = choice === "dark" || (choice !== "light" && system.matches);
  document.documentElement.classList.toggle("dark", dark);
}
function setScheme(next) {
  choice = next === "dark" || next === "light" ? next : null;
  syncScheme();
  try {
    if (choice === null) localStorage.removeItem("scheme");
    else localStorage.setItem("scheme", choice);
  } catch { /* The in-memory choice still works when storage is unavailable. */ }
}
syncScheme();
system.addEventListener("change", syncScheme);
```

Call `setScheme("system")` to clear the override. Install the listener once, or remove it on component teardown. Do not mount another provider that immediately rewrites the same class. Match SSR markup to the initial client state. If only text flashes, inspect font loading and `transition-colors` before changing theme logic.

### Three states without JavaScript

If the browser only needs to follow the OS until the user chooses an override, one class on `<html>` can encode all three states. The `dark` variant contains both the explicit `.dark` branch and a media-query branch for `.system`:

```css
@custom-variant dark {
  &:where(.dark, .dark *) { @slot; }
  @media (prefers-color-scheme: dark) {
    &:where(.system, .system *) { @slot; }
  }
}

html { color-scheme: light dark; }
html.dark { color-scheme: dark; }
html.light { color-scheme: light; }
```

Default to `class="system"` on `<html>`; switching the class to `.light` or `.dark` overrides the OS preference, and switching back to `.system` follows it again without a JS `matchMedia` listener. `color-scheme: light dark` lets native controls follow the same signal; the explicit classes pin it. There is no need to add a second `<style>` block or duplicate every `dark:` rule. See [CSS-only three-state setup](https://stackoverflow.com/a/79830581).

Check both OS preferences. With `.system`, the page follows each change. With `.light` or `.dark`, it stays fixed. Compare a `dark:` utility and a native input in all six cases: the variant controls the former, `color-scheme` the latter.

## `light-dark()` depends on `color-scheme`

CSS `light-dark()` resolves from the element's computed `color-scheme`, not from a `.dark` class or Tailwind's `dark:` variant. Both functions can coexist, but setting `.dark` alone does not switch a `light-dark()` value:

```css
@theme {
  --color-pink: light-dark(#eb6bd8, #8e0d7a);
}

html { color-scheme: light; }
html.dark { color-scheme: dark; }
```

With that `color-scheme` rule, `bg-pink` changes through `light-dark()`; without it, the value stays on its initial branch even when `.dark` is present. `light-dark()` is newer than the Tailwind v4 browser baseline (Baseline 2024: Chrome 123 and Safari 17.5), and Tailwind does not emit a fallback around a value you supply. Prefer a custom variant when those older browsers matter. Do not depend on private `--tw-light` or `--tw-dark` variables as a compatibility shim; they are not a stable API. See [`light-dark()` and color-scheme](https://stackoverflow.com/a/79740843).

## Light overrides versus the opposite of dark

`not-dark:` negates whatever `dark` currently means. With a manual selector variant, `not-dark:bg-purple-200` applies outside `.dark`; with the default media query, it applies while the OS reports light. `light:` is not automatically its complement: a common custom variant uses `@media (prefers-color-scheme: light)`, which disagrees with a manual `.light` class when the OS preference or a nested subtree says otherwise.

- **Default is dark:** start with `bg-black` and override with `light:bg-white` when light is the exception. Define `light:` explicitly rather than assuming `dark:` has an inverse.
- **Manual override:** define both selectors if both classes are supported: `@custom-variant light (&:where(.light, .light *));` and `@custom-variant dark (&:where(.dark, .dark *));`.
- **Media-driven light:** `@custom-variant light (@media (prefers-color-scheme: light));` follows the OS and ignores a manual `.light` class.

Test forced overrides against the opposite OS setting and inside nested regions, because an ancestor `.dark` still matches descendants and a media query listens to the device, not the nearest theme root. See [not-dark and manual variants](https://stackoverflow.com/a/79553440) and [default-dark light override](https://stackoverflow.com/a/79434267).

## Nested themes and brands

An outer `.dark *` still matches descendants of an inner `.light`. A more specific dark selector alone does not implement “nearest theme wins”. Prefer inherited semantic values for independent subtrees:

```css
:root, [data-mode="light"] { --surface: white; --ink: #172033; }
[data-mode="dark"] { --surface: #172033; --ink: white; }
[data-brand="ocean"] { --accent: #0369a1; }
[data-brand="forest"] { --accent: #166534; }

@theme inline {
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-action: var(--accent, #075985);
}
```

`bg-surface text-ink` now follows the nearest mode. `bg-action` varies independently by brand. A brand or flavor axis can also be its own custom variant, such as `@custom-variant coffee (&:where(.coffee, .coffee *));`, so `coffee:bg-surface` composes with `dark:bg-surface`. If both variants change the same semantic token, the last matching declaration in source order wins; keep independent tokens or explicit precedence when combinations are valid. Ensure dialogs rendered into a portal inherit from the intended root. Test both nestings, explicit overrides against the opposite OS setting, live preference changes, reload with blocked storage and form controls in both modes. See [independent variants](https://stackoverflow.com/a/79798616).

## Transition the theme without animating startup

Transition only the properties that change between themes and keep initial state stable before first paint. A global `transition-all` or a transition attached only to `body` can animate unrelated properties or miss color changes on descendants. Prefer `transition-colors` on the changing surface and controls, or a scoped rule in `@layer theme` that targets color-related properties:

```css
@layer theme {
  * {
    transition-property: color, background-color, border-color, outline-color,
      text-decoration-color, fill, stroke;
    transition-timing-function: ease;
    transition-duration: 500ms;
  }
}
```

An unlayered rule can outrank Tailwind layers unexpectedly. Select the initial theme before the first paint, keep one component or inline head script responsible for setting the class and `color-scheme`, and respect `motion-reduce:transition-none` for users who request reduced motion. CSS transitions do not animate an element's first computed style; a visible startup flash usually means a second class change after paint or a mismatch between SSR and client state. See [transition scope](https://stackoverflow.com/a/79768550) and [theme-layer transition](https://stackoverflow.com/a/79757414).

Evidence: [CSS-only three-state](https://stackoverflow.com/a/79830581), [`light-dark()`](https://stackoverflow.com/a/79740843), [not-dark](https://stackoverflow.com/a/79553440), [light override](https://stackoverflow.com/a/79434267), [independent variants](https://stackoverflow.com/a/79798616), [transition scope](https://stackoverflow.com/a/79768550), [theme transition](https://stackoverflow.com/a/79757414), [nested selectors](https://stackoverflow.com/a/79744184), [dynamic themes](https://stackoverflow.com/a/80008880), [first paint](https://stackoverflow.com/a/79832376). Docs: [v4 dark mode](https://tailwindcss.com/docs/dark-mode), [v3 dark mode](https://v3.tailwindcss.com/docs/dark-mode).
