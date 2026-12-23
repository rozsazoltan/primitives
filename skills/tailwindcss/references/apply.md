# `@apply` in practice

`@apply` copies declarations from known utilities into a CSS rule **at build time**. It does not import a stylesheet, find arbitrary DOM selectors, expand component markup or activate runtime state. A class that works in HTML is not necessarily a registered utility.

If the build already fails, start with the [unknown utility checklist](#diagnose-cannot-apply-unknown-utility-class). If the build succeeds but a declaration loses, inspect the [cascade](cascade.md).

## Choose the boundary

| Situation | Prefer |
| --- | --- |
| You control the template | Put `rounded-lg px-3 py-2` in the template. Extract a component when markup or behavior repeats. |
| One value in custom CSS | Use `color: var(--color-ink)` or `padding: --spacing(3)` in Tailwind-processed CSS. Ordinary CSS variables need no `@apply`. |
| Markdown, CMS output or third-party HTML offers no class hook | Target a narrow wrapper. Apply a small set of stable utilities there. |
| You need `hover:`, `lg:` or `@apply` to recognize a new behavior | Register a top-level [utility](extensions.md), not a `.class` in `@layer components`. |
| Several variants share custom declarations | Use `@variant` in a CSS rule or a native selector. Use `@custom-variant` to define a reusable condition. |

A `.card` rule in `@layer components` is still ordinary CSS: it does not become a candidate you can prefix with `hover:` or `lg:`. When a component style must compose with variants, move the declaration to a top-level `@utility btn-primary { @apply ...; }` and use `hover:btn-primary` or `md:btn-primary`. Keep the layer class for one-off uncomposable styling, or use `@variant` inside its rule. See [plain class versus utility](https://stackoverflow.com/a/79545919).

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

### Variant-prefixed `@apply` and children

Variant utilities work inside `@apply`, and `@variant` is the explicit block form:

```css
.control {
  @apply cursor-pointer disabled:cursor-not-allowed disabled:opacity-50;
  @variant focus-visible { @apply outline-2 outline-offset-2; }
}
```

Put `disabled` on an actual disabled `<button>` or input so both the selector and keyboard behavior are real. The variant applies to the element carrying the class; it does not find a child input by itself. To style direct children from a wrapper, use an explicit child condition rather than guessing at component markup:

```css
@custom-variant sub-buttons (& > button);

.menu {
  @variant sub-buttons {
    @apply rounded-md px-2 py-1;
    @variant hover { @apply bg-sky-100; }
  }
}
```

For a one-off wrapper the same idea is `@variant [&>button] { ... }`. The child combinator applies only to direct children, and replacing a native button with a styled `div` still loses its keyboard and disabled semantics. See [variants in @apply](https://stackoverflow.com/a/79394126) and [styling children with @variant](https://stackoverflow.com/a/79426610).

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

Spell the import as `@import "tailwindcss";`, not `@import url("tailwindcss");`. The `url()` form is treated as an external module address, so the import is not expanded in a way that registers utilities for a later `@apply`; the resulting “unknown utility” is an import-processing error, not a missing `@reference`. Reserve `url()` for real URLs. See [import syntax versus @reference](https://stackoverflow.com/a/79725831).

### Where `@reference` can find the entry

| Form | Resolution behavior |
| --- | --- |
| Relative path (`./`, `../`) | Resolves relative to the CSS file; safest default across CLI, PostCSS and module styles. |
| `@reference "tailwindcss";` | Registers the default theme and utilities only; no project tokens, prefix or custom variants. |
| `package.json` `imports` subpath such as `#app.css` | Supported by Node-style resolvers and works from CSS modules, CLI and PostCSS; the package must define the subpath. |
| Vite or TypeScript alias such as `@/styles/app.css` | Works for `@import` when Vite resolves it, but do not assume `@reference` uses the same alias. Use a relative path or a package subpath. |
| Importing the full entry into every module | Avoid. It duplicates work or loads styles again; modules need definitions, not a second global copy. |

Keep the reference graph acyclic. If an alias fails in a module, first test the same file with a relative path; that distinguishes a resolver problem from a missing token or utility. See [reference resolution](https://stackoverflow.com/a/79687963) and [alias limitation](https://stackoverflow.com/a/79679616).

## Diagnose `Cannot apply unknown utility class`

1. **Check the compiler.** A VS Code underline with a passing build belongs in [editor diagnostics](editor.md). Literal `@apply` in delivered CSS means this file missed the transformer. A Sass-only pass is not the Tailwind compiler.
2. **Check the input.** In the same rule try `@apply flex;` (or `tw:flex` with `prefix(tw)`). If that fails, inspect the full Tailwind import or reference, adapter, version and prefix. Confirm `@import "tailwindcss"` uses the bare string rather than `url("tailwindcss")`. Do not paste the full import into every module.
3. **Check registration.** If `flex` works but `text-ink` fails, inspect `--color-ink` in this context. `:root { --ink: ... }` alone does not register it. `border-border` needs a `--color-border` token; `bg-black-500` is not a default. Check whether a namespace reset removed a default.
4. **Check the class kind.** `group` and `peer` mark DOM relationships. Put them on the actual elements. A `.card` CSS selector is not a utility in v4. Do not apply a rule to itself or create a cycle of utilities.
5. **Check the result.** A rule emitted but crossed out is a [cascade](cascade.md) issue. An unresolved `var()` requires a runtime value in scope. Safelists address discovery; they cannot register an undefined utility or supply a missing reference.

In the browser Play CDN, `@apply` is processed only inside `<style type="text/tailwindcss">` (or the returned `@import` rules of Tailwind-aware CSS), because that is what the runtime compiler reads. A plain `<style>` block or an HTML class does not prove `@apply` works; a CDN snippet also says nothing about how a production build scans files. See [Play CDN scope](https://stackoverflow.com/a/79613520).

In v3 use a shared Tailwind processing context and the appropriate `@tailwind` layers. An independently processed component cannot assume it knows a class defined in a different stylesheet. Move genuinely reusable v3 utilities into a shared plugin or use ordinary CSS; `@reference` is v4 syntax.

Evidence: [why not apply everything](https://stackoverflow.com/a/79743713), [import syntax](https://stackoverflow.com/a/79725831), [Play CDN @apply](https://stackoverflow.com/a/79613520), [variant utilities in @apply](https://stackoverflow.com/a/79394126), [child variants](https://stackoverflow.com/a/79426610), [class versus utility](https://stackoverflow.com/a/79545919), [Svelte](https://stackoverflow.com/a/79545120), [CSS modules](https://stackoverflow.com/a/79545877), [alias resolution](https://stackoverflow.com/a/79679616), [subpath resolution](https://stackoverflow.com/a/79687963), [unknown border token](https://stackoverflow.com/a/79485966). Docs: [directives](https://tailwindcss.com/docs/functions-and-directives), [compatibility](https://tailwindcss.com/docs/compatibility).
