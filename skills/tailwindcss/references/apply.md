# `@apply` in practice

`@apply` copies declarations from known utilities into a CSS rule **at build time**. It does not import a stylesheet, find arbitrary DOM selectors, expand component markup or activate runtime state. A class that works in HTML is not necessarily a registered utility.

## Choose the boundary

| Situation | Prefer |
| --- | --- |
| You control the template | Put `rounded-lg px-3 py-2` in the template. Extract a component when markup or behavior repeats. |
| One value in custom CSS | Use `color: var(--color-ink)` or `padding: --spacing(3)` in Tailwind-processed CSS. Ordinary CSS variables need no `@apply`. |
| Markdown, CMS output or third-party HTML offers no class hook | Target a narrow wrapper. Apply a small set of stable utilities there. |
| You need `hover:`, `lg:` or `@apply` to recognize a new behavior | Register a top-level [utility](extensions.md), not a `.class` in `@layer components`. |
| Several variants share custom declarations | Use `@variant` in a CSS rule or a native selector. Use `@custom-variant` to define a reusable condition. |

## One entry, one context

```css
/* src/app.css */
@import "tailwindcss";
@theme { --color-ink: #172033; }
@utility balanced-title { text-wrap: balance; }

@layer components {
  .article :where(h2) {
    @apply balanced-title text-xl font-semibold text-ink;
    margin-block-start: --spacing(6);
  }
  .article :where(a) {
    @apply underline underline-offset-4;
    @variant hover { text-decoration-thickness: 2px; }
  }
}
```

The `.article` rules are component defaults. A heading with `class="text-sm"` should win over the normal `text-xl` declaration because utilities come later in layer order. Unlayered component CSS would change that outcome. `:where()` avoids adding specificity for the descendant selector.

## Separate compilation units

```css
/* src/components/Title.module.css, processed by Tailwind */
@reference "../app.css";

.title {
  @apply balanced-title text-ink;
  @variant md { font-size: 1.5rem; }
}
```

The same pattern works in separately compiled Vue or Svelte `<style>` blocks. A reference supplies compile-time knowledge, **not** the global stylesheet. Load `app.css` once in the application. When only unmodified defaults are required, `@reference "tailwindcss";` is sufficient. It cannot see custom tokens, a prefix or custom variants from your entry.

Prefer a relative path. For a shared path, supported v4 resolvers accept package subpath imports such as `"imports": { "#app.css": "./src/app.css" }` in the owning `package.json`, then `@reference "#app.css";`. A TypeScript or Vite alias alone is not proof the CSS compiler can resolve it. Keep the import graph acyclic.

## Diagnose `Cannot apply unknown utility class`

1. **Check the compiler.** A VS Code underline with a passing build belongs in [editor diagnostics](editor.md). Literal `@apply` in delivered CSS means this file missed the transformer. A Sass-only pass is not the Tailwind compiler.
2. **Check the input.** In the same rule try `@apply flex;` (or `tw:flex` with `prefix(tw)`). If that fails, inspect the full Tailwind import or reference, adapter, version and prefix. Do not paste the full import into every module.
3. **Check registration.** If `flex` works but `text-ink` fails, inspect `--color-ink` in this context. `:root { --ink: ... }` alone does not register it. `border-border` needs a `--color-border` token; `bg-black-500` is not a default. Check whether a namespace reset removed a default.
4. **Check the class kind.** `group` and `peer` mark DOM relationships. Put them on the actual elements. A `.card` CSS selector is not a utility in v4. Do not apply a rule to itself or create a cycle of utilities.
5. **Check the result.** A rule emitted but crossed out is a [cascade](cascade.md) issue. An unresolved `var()` requires a runtime value in scope. Safelists address discovery; they cannot register an undefined utility or supply a missing reference.

In v3 use a shared Tailwind processing context and the appropriate `@tailwind` layers. An independently processed component cannot assume it knows a class defined in a different stylesheet. Move genuinely reusable v3 utilities into a shared plugin or use ordinary CSS; `@reference` is v4 syntax.

Evidence: [why not apply everything](https://stackoverflow.com/a/79743713), [Svelte](https://stackoverflow.com/a/79545120), [CSS modules](https://stackoverflow.com/a/79545877), [alias resolution](https://stackoverflow.com/a/79679616), [unknown border token](https://stackoverflow.com/a/79485966). Docs: [directives](https://tailwindcss.com/docs/functions-and-directives), [compatibility](https://tailwindcss.com/docs/compatibility).
