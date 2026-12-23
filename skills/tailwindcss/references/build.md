# Build and deliver CSS

Read the installed dependency tree from the app directory. For npm use `npm ls tailwindcss @tailwindcss/vite @tailwindcss/postcss @tailwindcss/cli vite postcss` or the workspace manager's `why` command. Compare actual versions with the lockfile. A package declared at the repository root may not resolve from the app.

Compare the same selector in the build output and the route’s network response. If only the output contains it, trace the asset URL, manifest and cache before changing the compiler.

## Pick one v4 compiler path per entry

All paths below start with a plain CSS input containing `@import "tailwindcss";`. Keep other framework plugins and unrelated CSS processing intact. The browser needs the **output**, not an unprocessed npm import.

### Vite

Dependencies: `tailwindcss` and `@tailwindcss/vite`. Merge into the existing configuration:

```ts
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({ plugins: [tailwindcss()] });
```

Import `./app.css` from the client entry or link the source through Vite's HTML pipeline. Do not put `@tailwindcss/postcss` in Vite's `plugins` array. If the framework already configures Tailwind, inspect the resolved plugins before adding another copy.

### PostCSS

Dependencies: `tailwindcss`, `postcss` and `@tailwindcss/postcss`. Use the host's supported config format.

```js
// postcss.config.mjs
export default {
  plugins: { "@tailwindcss/postcss": {} },
};
```

For CommonJS use `.cjs` and `module.exports = ...`. A JSON-only host needs plain JSON, not an ESM file renamed to `.json`. `tailwindcss` itself is the **v3** PostCSS plugin. In v4 its use here triggers the “trying to use `tailwindcss` directly as a PostCSS plugin” error. Import bundling and prefixing are handled by v4; remove redundant processors only after checking other entries rely on neither.

### CLI or standalone

For npm projects use `tailwindcss` and `@tailwindcss/cli`. With the CLI installed locally, define scripts that use its executable:

```json
{
  "scripts": {
    "css:dev": "tailwindcss -i ./src/app.css -o ./public/app.css --watch",
    "css:build": "tailwindcss -i ./src/app.css -o ./public/app.css --minify"
  }
}
```

Serve `/app.css` when `public/` is the server root. Run the finite build before packaging; a watch process alone is not a deployment step. A standalone executable for the target OS/architecture can take the same input/output flags without Node. Keep it outside scanned folders. For offline use, bundle required assets locally and verify plugins are available to that executable.

`npm error could not determine executable to run` after `npx tailwindcss init` usually means a v3 tutorial met v4. The v4 core package does not provide that CLI or `init`. No generated config is expected. Check the version before changing PATH or reinstalling npm.

### webpack

With v4.2+ and a configurable loader chain, `@tailwindcss/webpack` is a loader. For an existing development setup using `style-loader` the CSS rule can use `use: ["style-loader", "css-loader", "@tailwindcss/webpack"]` (rightmost runs first). Preserve the production extraction loader if present. Otherwise use `postcss-loader` with the PostCSS adapter. Do not compile the same entry twice.

### Disposable HTML reproduction

The v4 Play CDN uses `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>` and `<style type="text/tailwindcss">` for Tailwind-aware CSS. Use it for experiments, not production, offline pages, or proving a build scanner finds a generated string. Runtime DOM observation and a production text scan are different tests. `@apply` works in a Play CDN page only inside `<style type="text/tailwindcss">`; a plain `<style>` block is not compiled by the runtime. See [Play CDN scope](https://stackoverflow.com/a/79613520).

### Host CSS optimizers

In v4.2+ webpack/custom pipelines can encounter a second CSS transformer. Rolldown/Vite may run Lightning CSS with its own default targets and convert `oklch()` colors to LAB; configure the host optimizer targets to match the browser baseline (`css.lightningcss.targets` or the framework equivalent) or disable duplicate minification where appropriate. Tailwind passes its own targets to the Lightning CSS it runs internally, but it does not control a separate optimizer in the host chain. Check `npm why lightningcss` and the framework's optimizer version when a valid utility or selector fails only after the production build. Old Lightning CSS versions do not understand newer selectors such as `::picker()`; current releases (1.30+) support them. See [OKLCH conversion in host optimizer](https://stackoverflow.com/a/79829664), [old Lightning CSS and `::picker()`](https://stackoverflow.com/a/79774902).

## Triage by first error

| Observation | Discriminating check | Smallest fix |
| --- | --- | --- |
| `Unknown word "use strict"` | Is a CSS importer parsing a JS package entry? | Correct the major-specific input and resolver. Check old `postcss-import` and loader order. |
| `PostCSS plugin tailwindcss requires PostCSS 8` | Which PostCSS instance does the framework loader run? | Align the host loader and plugin generation. A top-level dependency alone may not replace a nested processor. |
| `Cannot find module '../lightningcss.win32-x64-msvc.node'` or Oxide load failure | Compare OS, architecture, libc, optional dependency policy and each resolved parent version. | Restore optional dependencies for the build host using the existing lockfile. Do not copy `node_modules` between hosts or force an unrelated binary version. |
| Vite peer range excludes the installed major | Read the adapter's actual peer range and any package alias. Vite+ may expose a different package version. | Pick a compatible adapter release or the PostCSS route. Do not ignore peers globally. |
| Watch restarts after API requests | Which generated log, cache or template changed? | Exclude generated paths or use explicit [sources](sources.md). |
| Output works locally, production is plain HTML | Inspect the build working directory, dev dependencies in the build stage, artifact URL, MIME type and CSS response body. | Build before pruning dependencies. Ship and link the emitted asset, including its hashed name or base path. |
| Colors or selectors break only in the framework production build | Which CSS optimizer runs after Tailwind, and what are its browser targets/version? | Align host Lightning CSS targets or upgrade the optimizer; check `npm why lightningcss`. |

If a page includes compiled CSS but not your classes, continue with [source detection](sources.md). If a framework owns the build, see [integration recipes](frameworks.md).

Evidence: [init](https://stackoverflow.com/a/79380522), [PostCSS](https://stackoverflow.com/a/79415114), [Vite peer versions](https://stackoverflow.com/a/79879526), [native modules](https://stackoverflow.com/a/79882599), [webpack](https://stackoverflow.com/a/79882632), [output vs input](https://stackoverflow.com/a/79883322), [host Lightning CSS targets](https://stackoverflow.com/a/79829664), [Lightning CSS and `::picker()`](https://stackoverflow.com/a/79774902), [Play CDN @apply](https://stackoverflow.com/a/79613520). Docs: [Vite](https://tailwindcss.com/docs/installation/using-vite), [PostCSS](https://tailwindcss.com/docs/installation/using-postcss), [CLI](https://tailwindcss.com/docs/installation/tailwind-cli), [Play CDN](https://tailwindcss.com/docs/installation/play-cdn).
