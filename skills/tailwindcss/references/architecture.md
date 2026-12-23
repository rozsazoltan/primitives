# Where configuration belongs

**Start at the final page.** Which process emits its stylesheet? That application owns the adapter, source set, global reset and any app-specific overrides. Share design decisions between applications, not a second Tailwind build inside each component. A repository root that only schedules tasks does not need its own CSS build.

## One application

For a Vite app, keep the setup near its `package.json`. Start with two files, `vite.config.ts` and `src/app.css`. Split tokens or utilities only when there is a second consumer or the entry becomes hard to review.

```text
web/
  package.json           tailwindcss and @tailwindcss/vite
  vite.config.ts         register the plugin once
  index.html
  src/
    main.ts              import "./app.css"
    app.css              Tailwind entry
    design.css           optional shared tokens and utilities
    components/
      Badge.module.css   only if local CSS is needed
```

```css
/* src/app.css */
@import "tailwindcss";
@import "./design.css";

@layer base {
  body { color: var(--color-ink); }
}
```

```css
/* src/design.css */
@theme { --color-ink: #172033; }
@utility tabular-price { font-variant-numeric: tabular-nums; }
```

If `design.css` doesn't exist, place its definitions directly after the Tailwind import. For a CSS module under `src/components/`, `@reference "../app.css";` supplies the definitions without emitting a second copy. No reference is needed for plain `var(--color-ink)` if that variable is emitted and in scope.

For PostCSS, the application owns `postcss.config.mjs` instead of a Tailwind Vite plugin. Keep the framework's existing global import. Do not invent a `tailwind.config.js` for v4. If migrating an existing root config, `@config "../tailwind.config.js";` goes in `src/app.css` after imports.

## Workspace with two applications and shared UI

```text
repo/
  package.json                  workspace scripts
  apps/
    shop/
      package.json              Tailwind and Vite adapter
      vite.config.ts
      index.html
      src/
        app.css
        main.ts
    admin/
      package.json              Tailwind and PostCSS adapter
      postcss.config.mjs
      src/
        app.css
        app/layout.tsx
  packages/
    design/
      tokens.css
      utilities.css
    ui/
      styles.css
      src/Price.tsx
```

### Register package sources and import shared definitions

Use explicit roots when builds may run from either `repo/` or an app directory. Paths below are relative to the file containing the directive, not the command's working directory. Examples use v4.1+.

```css
/* packages/design/tokens.css */
@theme { --color-action: #075985; }
```

```css
/* packages/design/utilities.css */
@utility price { font-variant-numeric: tabular-nums; }
```

```css
/* packages/ui/styles.css — source registration only */
@source "./src";
```

```css
/* apps/shop/src/app.css */
@import "tailwindcss" source(none);
@import "../../../packages/design/tokens.css";
@import "../../../packages/design/utilities.css";
@import "../../../packages/ui/styles.css";
@source "../index.html";
@source "./";
```

```css
/* apps/admin/src/app.css */
@import "tailwindcss" source(none);
@import "../../../packages/design/tokens.css";
@import "../../../packages/design/utilities.css";
@import "../../../packages/ui/styles.css";
@source "./";

@theme { --color-action: #6b21a8; }
```

`Price.tsx` can now use `className="price text-action"`. Shop and admin each generate the selector with their own color. Neither scans the other. The shop imports its entry in `main.ts`; admin imports `../app.css` in `src/app/layout.tsx`. Keep shared package code independent of either app. For a shared CSS module, reference a **shared** context file that imports Tailwind and the shared definitions, not an app path. Do not also load that context as a global stylesheet.

## Publishing beyond the workspace

1. **Tailwind consumers:** expose the CSS registration file in the UI package's `exports` (for example `"./styles.css": "./styles.css"`). Ship it with the referenced files. If the published package contains `dist/` rather than `src/`, use `@source "./dist";` in that root file. Check the packed files, not a workspace symlink.
2. In the consumer, replace the relative UI import with `@import "@acme/ui/styles.css";`. A bare package specifier belongs in an import; `@source` needs a filesystem path. A compiled stylesheet no longer carries build-time instructions.
3. Scanning every component generates utilities for every component, even unused exports. For large kits, provide per-component CSS registration files or group by feature. JS tree shaking does not filter text scanned by Tailwind.
4. **Consumers without Tailwind:** a separate, prebuilt CSS export can be appropriate. Document its reset, prefix, required variables and import order. Do not also compile the same utilities from source. For an embedded widget, consider [isolation](cascade.md).
5. **Do not compile Tailwind inside the UI package.** The UI package only exports source files and CSS registration metadata (for example a `styles/index.css` containing `@source "./src";`). Remove `tailwindcss` and `@tailwindcss/vite` from that package when they were only there to build a private stylesheet. The consuming app imports `tailwindcss` first, then the package's CSS entry, and generates the single final stylesheet. See [package without its own Tailwind build](https://stackoverflow.com/a/79820755).
6. **Expose per-component CSS entries for large kits.** Split registration files by component or feature, ship each file in `exports` and `files`, and let consumers import only the entries they render. Scanning every component generates utilities for every component, even unused exports; JS tree shaking does not filter text scanned by Tailwind. A single `styles.css` is fine for a small kit; add `styles/button.css`, etc. when CSS weight matters. Check the packed tarball rather than a workspace symlink.
7. **Treat Storybook as its own consumer.** Give Storybook a `.storybook/preview.*` entry that imports Tailwind and registers the stories plus shared components, and run Storybook through its framework's Vite/webpack builder with that entry. In a monorepo, Storybook often needs its own Tailwind dependency even if a UI package has none. Use `@theme static` for JS-only tokens, and include the Storybook app in Turborepo/Nx build inputs so its preview CSS is rebuilt. See [Storybook preview entry](https://stackoverflow.com/a/79878307), [Storybook in monorepo](https://stackoverflow.com/a/79736453), [explicit sources](https://stackoverflow.com/a/79488554).

```css
/* packages/ui/styles/index.css */
@source "./src";
```

```json
{
  "exports": {
    "./styles": "./styles/index.css"
  },
  "files": ["styles", "src"]
}
```

```css
/* apps/shop/src/app.css */
@import "tailwindcss";
@import "@acme/ui/styles";
@source "./";
```

If a package is published with `dist/` rather than `src/`, point its registration file at `./dist`. Do not expose a compiled CSS export and source registration at the same time: consumers should choose one mode. Keep shared CSS and UI sources in workspace cache inputs so a token or component change invalidates the app build.

### Shared JS plugins and options

Keep plugin code in the shared package and the Tailwind build in each app. An app that needs the plugin installs it and registers `@plugin "@acme/tailwind-plugin";` with its own literal options in its CSS entry; an app that does not use it does not register it. Shared tokens stay in CSS imports. Do not put a plugin registration in a CSS file every app imports unless every app should run it with identical options. See [plugin and monorepo ownership](plugins.md#monorepo-ownership).

## What stays different in v3

Each app owns `tailwind.config.cjs` and its `content` paths. A shared preset owns `theme.extend` and compatible plugins. Avoid a root `content` glob that compiles unrelated apps or depends on where a task runner started.

```js
// apps/shop/tailwind.config.cjs (v3)
module.exports = {
  presets: [require("../../packages/design/preset.cjs")],
  content: {
    relative: true,
    files: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "../../packages/ui/src/**/*.{js,ts,jsx,tsx}"],
  },
};
```

Run the v3 build from the app or pass the correct config path. For a published dependency, resolve its exported entry and point the glob at the actual shipped templates. Do not transplant `presets` into a CSS file: replace shared theme values with imports and source paths with app-local registrations.

**Check the boundary:** add a distinct literal to the shared component, another only to admin and another only to shop. Build both from the normal CI working directory. The shared rule must appear twice across the two outputs, each private one only in its own output. Change a shared token and check both rebuild. Repeat against a packed dependency if publishing.

Evidence: [two apps](https://stackoverflow.com/a/79797567), [package-relative sources](https://stackoverflow.com/a/79772779), [package without Tailwind build](https://stackoverflow.com/a/79820755), [per-component exports](https://stackoverflow.com/a/79799493), [Storybook ownership](https://stackoverflow.com/a/79878307), [Storybook monorepo](https://stackoverflow.com/a/79736453), [unused exports](https://stackoverflow.com/a/79799493). Docs: [v4 sources](https://tailwindcss.com/docs/detecting-classes-in-source-files), [v3 content](https://v3.tailwindcss.com/docs/content-configuration).
