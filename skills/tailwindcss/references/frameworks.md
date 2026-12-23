# Integration recipes

Find the process that actually handles the stylesheet. A working development server, a Vite dependency or a PostCSS config on disk does not prove a specific framework loads that plugin. Choose the [build adapter](build.md) first, then verify the entry, templates and output in the host.

If styling depends on the route visited first, trace which layout imports the CSS and when its chunk loads.

## Client and server frameworks

| Host | v4 starting point | First check when it fails |
| --- | --- | --- |
| React or Vue with Vite | Register `@tailwindcss/vite` alongside the framework plugin. Import `./app.css` in `src/main.tsx` or `src/main.ts`. | Remove conflicting demo CSS only after inspecting `#root`, `body` and `button` defaults. In React, a custom component must actually forward `className`. |
| Next.js | Use `@tailwindcss/postcss` in the Next app. Import `./globals.css` in the root App Router layout, or global CSS in `pages/_app` for the Pages Router. | Check which layout wraps the failing route. Include external UI sources. Use a route wrapper for per-route backgrounds. `next/font` variables need a common ancestor. |
| SvelteKit | Register the Vite adapter with `sveltekit()`. Import `../app.css` from `src/routes/+layout.svelte`. | Check literal `class:` candidates and add `@reference` only in separately compiled styles using Tailwind directives. |
| Astro | Register the Tailwind Vite plugin under `vite.plugins` in Astro config. Import global CSS in the shared layout. | Do all pages use that layout? Check static production paths, asset base and legacy `@astrojs/tailwind` setup before mixing generations. |
| Nuxt | Use the Vite plugin and Nuxt's `css` entry, or the integration already supplied by Nuxt UI. | Resolve `~/assets/...` against the real `srcDir`. Check module majors and generated CSS before adding a second plugin or a v3 module. |
| Angular / Ionic Angular | Use the Angular builder's supported PostCSS config and a global CSS entry registered under `styles`. | Check the selected build target, working directory and whether it reads `.postcssrc.json`. Ionic shadow parts and CSS variables may be the intended styling API. |
| Create React App | Identify what `react-scripts` actually loads. Some versions hard-code the v3 plugin. | If the pipeline cannot accept the v4 adapter, keep a compatible v3 setup or compile a separate CSS asset. Do not edit installed scripts. |

```json
{
  "plugins": { "@tailwindcss/postcss": {} }
}
```

The JSON above is for hosts reading `.postcssrc.json`. A Vite adapter belongs in Vite configuration, not this file. In Vue, Svelte or CSS Modules prefer global utilities in markup. A local `@apply` needs the [correct compilation context](apply.md). Scoped selectors and shadow roots are different boundaries.

### Framework-owned font and UI hooks

- **Next.js `next/font`:** App Router needs the loader variable class on the root layout's `<html>` (or another common ancestor) and a mapped token such as `@theme inline { --font-sans: var(--font-inter), sans-serif; }`. In the Pages Router, put the variable class **and** `font-sans` on a shared subtree such as `<main>` in `_app`, or set the concrete family in `@theme`; a variable class on a child cannot feed a parent. See [Next.js font placement](https://stackoverflow.com/a/79863807), [root layout](https://stackoverflow.com/a/79616402).
- **Nuxt Fonts / Nuxt UI:** keep a concrete font family in `@theme` when Nuxt Fonts must detect and download it; check `@theme inline` folding and `processCSSVariables`, then inspect the emitted `@font-face` and rendered font. Component `ui` slots and typed color unions are handled in [the ecosystem guide](ecosystem.md).
- **Laravel / Vite:** put component-library plugins in the normal app CSS entry rather than a second build. For daisyUI 5 and Prime integrations, check the layer/plugin setup and align the library's dark class or data attribute with your Tailwind variant. See [daisyUI setup](ecosystem.md) and [component layers](cascade.md).

## Server templates and generated views

```css
/* Laravel: resources/css/app.css */
@import "tailwindcss";
@source "../views";
@source "../js";
@source "../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views";
```

Keep the Laravel Vite plugin and add the Tailwind plugin alongside it. Make sure `@vite` points to the built entry or its JS importer. A Livewire update can insert classes but cannot add them to a finished production build. Check the actual pagination view (framework, published or customized), relevant `vendor` files and policy for generated Blade caches. A Filament panel may have its own theme entry and Tailwind major; use its supported preset rather than importing a missing internal config.

| Environment | Practical split |
| --- | --- |
| Rails | Determine whether `tailwindcss-rails` owns a standalone build or a JS toolchain owns it. Check the gem version, input, generated asset and `bin/dev` process. Scan view helpers as well as ERB. |
| Symfony / Encore | Check whether Encore enables PostCSS or a separate CLI emits CSS. Scan `templates/`, include the correct built entry in Twig and verify the manifest in production. |
| Spring Boot | Scan `src/main/resources/templates` for server markup. Compile to an asset served from the static resource path **before** packaging the JAR. Check the packaged resource, not just the source tree. |
| ASP.NET / Blazor | Include `.cshtml` and `.razor` templates, build to the served `wwwroot` path and run the finite CSS build before publish. Keep generated output out of source globs. |
| Shopify / Liquid | Include sections, snippets and layout templates. Map settings to complete class names or CSS variables. Upload the generated asset and reference its final theme URL. |

## Less conventional pipelines

- **Sass, Less and Stylus:** Tailwind v4 is designed to process plain CSS. Keep an existing legacy preprocessor in a separate entry if still needed. Do not run `@theme` or `@utility` through a chain that rewrites them. A Sass `@use` does not install a Tailwind adapter. Verify native `@import` order and distinguish Sass deprecations from Tailwind errors.
- **Bun SSR or custom servers:** serving HTML is not CSS compilation. Ensure the actual bundler transforms the CSS import, or run the CLI as a separate build step and serve its output. Check production paths independently of dev hot reload.
- **Electron:** register the plugin in the renderer's Vite configuration, not the main or preload process. Check packaged asset paths and the renderer's actual document.
- **Stencil / web components:** do not assume automatic PostCSS discovery. Configure a supported CSS transform or precompile with the CLI. A global sheet cannot style internals of a shadow root. Load the relevant styles inside it or expose parts and properties.
- **Docker / CI:** install locked build dependencies for the build platform, copy template and workspace inputs before compilation, then copy generated artifacts into the runtime stage. Reuse caches only when changes to shared tokens and templates invalidate them.
- **Print / headless PDF:** check `print:` and page width, load fonts before capture and isolate print styles. Puppeteer header/footer templates are separate contexts: use self-contained styles and preserve its `pageNumber` and `totalPages` placeholders.

**Check:** open a route directly, navigate to it client-side, change a shared class in development, then serve a clean production artifact. Compare the HTML token, CSS request and matching selector at each stage.

Evidence: [Next](https://stackoverflow.com/a/79714911), [Angular](https://stackoverflow.com/a/79761697), [Astro](https://stackoverflow.com/a/79744606), [pagination](https://stackoverflow.com/a/79494071), [Rails](https://stackoverflow.com/a/79683232), [Spring](https://stackoverflow.com/a/79513779), [ASP.NET](https://stackoverflow.com/a/79531601), [Stencil](https://stackoverflow.com/a/79877326), [Electron](https://stackoverflow.com/a/79562636), [Bun](https://stackoverflow.com/a/79814674), [PDF](https://stackoverflow.com/a/79486074).

Official recipes: [Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs), [Angular](https://tailwindcss.com/docs/installation/framework-guides/angular), [Laravel](https://tailwindcss.com/docs/installation/framework-guides/laravel/vite), [Astro](https://tailwindcss.com/docs/installation/framework-guides/astro), [Nuxt](https://tailwindcss.com/docs/installation/framework-guides/nuxt), [SvelteKit](https://tailwindcss.com/docs/installation/framework-guides/sveltekit).
