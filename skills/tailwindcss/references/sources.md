# Missing utilities, dynamic data and excess CSS

The scanner reads text. It does not evaluate JSX, Liquid, a PHP expression, a string passed to `cn()`, a database query or a list of modules imported at runtime. Three separate decisions matter: **where to look**, **which complete candidates exist**, and **whether each candidate is valid**.

To separate a bad candidate from a missed file, move the exact literal temporarily into a known scanned template. If it now emits, fix the [scan boundary](#control-the-scan-boundary). If it still fails while a stock utility works, inspect the [token](theme.md) or [utility definition](extensions.md).

## Choose a representation

```js
const tones = {
  info: "bg-sky-100 text-sky-900 hover:bg-sky-200",
  danger: "bg-red-100 text-red-900 hover:bg-red-200",
};
const classes = Object.hasOwn(tones, status) ? tones[status] : tones.info;
```

Use the complete strings in a scanned file. `` `hover:bg-${color}-500` `` is not a complete candidate. Joining valid strings is fine. If a helper filters them, inspect its final DOM output before blaming the scanner.

For arbitrary measurements use a fixed class and a validated runtime value:

```html
<div class="w-(--amount) bg-(--swatch)" style="--amount: 42%; --swatch: #0369a1"></div>
```

For a runtime image or any complete CSS value, put the **whole value** in the variable and keep the utility as a static type hint: `bg-(image:--background-image)` with `style="--background-image: url('/hero.jpg')"`, or `shadow-(--card-shadow)` with a complete shadow value. A bare number or a swatch that holds only `url(...)` without the correct image hint does not match the expected utility. In v3 the equivalent is `bg-[image:var(--background-image)]`; `@theme static` keeps tokens available when JS builds an inline `style` string, whereas a class string built dynamically still cannot be discovered. See [runtime CSS values](https://stackoverflow.com/a/79543088), [JS-only static theme tokens](https://stackoverflow.com/a/79745137).

In v3 use `w-[var(--amount)] bg-[color:var(--swatch)]`. For arbitrary data, validate ranges and color formats; apply the site's CSP. Never compile untrusted markup or expose an unrestricted class API as a substitute for sanitization. For CMS blocks, offer a finite palette or generate a trusted list of literal candidates before building. Content saved after deployment cannot change static CSS on its own.

## Control the scan boundary

Automatic detection starts from the build working directory by default. It normally skips ignored files, `node_modules`, CSS, binary files and common lockfiles. Inspect `.gitignore`, workspace roots, file extensions and actual package contents. A `.gitignore` in a parent directory can exclude a large subtree or cause surprising scan/cache behavior in monorepos; use `source(none)` plus explicit `@source` paths when auto-detection crosses a boundary. `node_modules` is excluded by default in current v4.0.x (4.0.18+); older 4.0 releases may scan it unless excluded, and explicit `@source` can include a chosen dependency. Do not initialize a Git repository as a CSS fix. See [external source path](https://stackoverflow.com/a/79644284), [parent gitignore scan](https://stackoverflow.com/a/79694694), [node_modules default exclusion](https://stackoverflow.com/a/79424690).

```css
/* src/styles/app.css: scan src plus an external UI dependency */
@import "tailwindcss" source("../");
@source "../../node_modules/@acme/ui/dist";
@source not "../generated";
```

Use the actual filesystem path relative to the CSS file. A package may not be hoisted to that location. Prefer [package-relative registration](architecture.md) for reusable packages. `@source` scans candidates, `@import` includes CSS, `@reference` shares definitions. None replaces the others.

For independent admin and storefront bundles, use `@import "tailwindcss" source(none);` in each entry, then add only its own `@source` paths plus shared components. Include the HTML entry and server templates when they live outside the source directory. After changing a source list, rebuild each affected entry and compare the emitted CSS: the target literal should appear only in the intended bundle, and the unaffected bundle should not gain shared UI candidates.

## Force a small known set

```css
/* v4.1+ */
@import "tailwindcss";
@source inline("{hover:,focus:,}bg-{sky,red}-{100,{200..400..100}}");
@source not inline("underline");
```

The first directive requests 3 states (including the empty base), 2 colors and 4 shades: 24 candidates. It is brace expansion, not a regex. The second explicitly excludes `underline`, even if detected. Keep exclusions local to a deliberate bundle; check downstream consumers. If the compiler says paths must be quoted for valid `inline()` syntax, check for a pre-4.1 compiler.

For v4.0, put the required complete strings in a small text file registered with `@source "./required.txt";`. In v3 use the JS config:

```js
module.exports = {
  content: ["./src/**/*.{html,js,tsx}"],
  safelist: [
    { pattern: /^bg-(sky|red)-(100|200|300|400)$/, variants: ["hover", "focus"] },
  ],
};
```

v3 patterns match base utilities, not variant prefixes or arbitrary values invented by a regex. List unusual literals directly. In either version, do not safelist an entire color scale to fix one missing class.

## When too much CSS appears

1. Compare a fresh finite build with watch output. Separate Preflight, theme variables, registered properties, plugin CSS, custom rules and generated utilities. A nonempty stylesheet is expected with zero candidates. Remember that the Play CDN/compiler scans a different unit than the CLI: Playground compiles a single file, while CLI scans the whole project; Preflight, theme variables, `@property` definitions and plugin CSS remain even when no utility is used. See [CSS weight comparison](https://stackoverflow.com/a/79947847).
2. Search for unexpected tokens in docs, stories, tests, package distributions, logs and generated files. A text scan can match prose. Scanning `packages/ui` includes components the app never imports.
3. Use a single explicit source as a control, then expand one path at a time. Avoid scanning the output directory or the standalone executable. Historical standalone builds up to 4.3.0 could even scan their own binary.
4. If a variable is missing rather than a selector, check [theme emission](theme.md). If the CSS rule exists but loses, inspect the [cascade](cascade.md). Do not add a second purge step before establishing the cause.

Evidence: [runtime values](https://stackoverflow.com/a/79543088), [static theme tokens](https://stackoverflow.com/a/79745137), [dynamic classes](https://stackoverflow.com/a/79745137), [4.1 safelists](https://stackoverflow.com/a/79406229), [4.0 alternative](https://stackoverflow.com/a/79478878), [HMR](https://stackoverflow.com/a/79877696), [separate entries](https://stackoverflow.com/a/79535922), [CSS weight](https://stackoverflow.com/a/79947847), [standalone scan](https://stackoverflow.com/a/79950202). Docs: [v4 detection](https://tailwindcss.com/docs/detecting-classes-in-source-files), [v3 configuration](https://v3.tailwindcss.com/docs/content-configuration).
