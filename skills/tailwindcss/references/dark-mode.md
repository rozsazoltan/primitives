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

`bg-surface text-ink` now follows the nearest mode. `bg-action` varies independently by brand. Ensure dialogs rendered into a portal inherit from the intended root. Test both nestings, explicit overrides against the opposite OS setting, live preference changes, reload with blocked storage and form controls in both modes.

Evidence: [manual default](https://stackoverflow.com/a/79830581), [nested selectors](https://stackoverflow.com/a/79744184), [dynamic themes](https://stackoverflow.com/a/80008880), [first paint](https://stackoverflow.com/a/79832376). Docs: [v4 dark mode](https://tailwindcss.com/docs/dark-mode), [v3 dark mode](https://v3.tailwindcss.com/docs/dark-mode).
