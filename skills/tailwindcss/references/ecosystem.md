# Component libraries, plugins and previews

Check the installed library major before adapting an answer. “Tailwind support” can mean CSS shipped by a library, utility strings in its templates, a plugin supplying theme values, or a runtime component API. A project may need more than one, but not every integration needs a plugin.

## Isolate the missing piece

1. Put a plain `text-sky-600` span next to the library component. If both fail, inspect [delivery](build.md).
2. Put the same literal class on the component. If absent in the DOM, inspect prop forwarding, slot names, generated markup and a possible class merger. A React component does not forward `className` automatically.
3. If only library-specific classes fail, look for the theme definition, plugin import and shipped component files. An `@source` directive cannot load prebuilt vendor CSS or execute a plugin.
4. If the class exists and matches, inspect [layers](cascade.md), inline styles, nested wrappers and variables at the actual target. For a portal, check the destination tree. For a popover that never opens, test behavior separately from styles.

## Common contracts

### shadcn/ui, Radix and copied components

Match the generated components, theme and animation imports to the same generation. For v4, check the CSS entry recorded by the generator and map the semantic tokens it expects:

```css
:root { --background: white; --foreground: #172033; --border: #cbd5e1; }
.dark { --background: #172033; --foreground: white; --border: #475569; }
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-border: var(--border);
}
```

`border-border`, `text-foreground` and `bg-background` now have a utility vocabulary. Add the component's real missing tokens, not arbitrary fallback colors. Older HSL channel lists require wrapping; modern complete colors do not. Configure [dark variants](dark-mode.md) separately. For `Sheet` width inspect the default `sm:max-w-*` cap, not just `w-full`. For Radix state match `data-[state=open]:...` on the correct part. A copied animation from Aceternity may also depend on custom keyframes or JS.

### daisyUI

For daisyUI 5 with Tailwind v4, after the Tailwind import:

```css
@plugin "daisyui" {
  themes: light --default, dark --prefersdark;
}
```

Check `data-theme` on the real root. A default, a preferred dark theme and an explicit choice have different roles. Setting a theme name does not automatically redefine Tailwind's `dark:`. Match the variant to the provider when needed. Inspect a `.btn` rule's actual layer before adding a competing component selector. For a full-height page plus navbar, let the main region fill remaining space rather than adding the navbar to `100vh`. Older daisyUI 4/v3 examples use JS plugins.

### HeroUI / NextUI, Prime and other kits

- **HeroUI:** v2.8 added support for Tailwind v4. Do not generalize earlier compatibility warnings or v2 configuration to another major. For the plugin-based release, verify the plugin entry, theme package source path and provider. For a modal radius inspect the `radius` prop and slot styles before overriding every `rounded-lg` globally. Test sticky table headers inside the actual scrolling wrapper.
- **PrimeVue / PrimeNG:** distinguish styled mode (theme tokens, color scheme and layer order) from unstyled mode (pass-through classes). When using the v4-compatible `tailwindcss-primeui` integration, import its CSS after Tailwind. A v3 JS plugin snippet is not the same setup. Align dark selectors with the library.
- **Nuxt UI / Nuxt Content:** inspect the component's supported `color` union; adding a CSS token does not widen TypeScript types. Use the exposed `ui` slot for a one-off `UChip` background. Prefer a provided CSS variable, such as a marquee duration, to replacing keyframes. Check which content renderer owns prose styles.
- **FullCalendar, date pickers and Ant Design:** use the component's class hooks, render callbacks or icon slots. Scope any necessary vendor selector overrides to the instance. For Iconify or dynamically selected icons, use a literal mapping or the correct runtime renderer. Scanning `icon-${name}` cannot enumerate an icon set.
- **Headless components and Alpine:** connect state through attributes or bindings in a valid component scope. A `group-*` class cannot create a disclosure, move focus or initialize JavaScript. For Flowbite-style interactive elements verify runtime initialization after client navigation as well as the CSS.

### Typography and forms

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@plugin "@tailwindcss/forms" {
  strategy: "class";
}
```

Installations need the actual packages and compiler, not just the typography plugin. Use `prose dark:prose-invert` on rendered HTML, `not-prose` for an embedded widget and `max-w-none` if the default measure is unwanted. In v4 use `prose-a:hover:text-sky-600`; v3 examples use `hover:prose-a:text-sky-600`. The forms class strategy opts in with `form-input`, `form-checkbox`, etc.; the base strategy changes native controls globally. Verify keyboard focus and forced colors after overrides.

### Storybook and NativeWind

In Storybook import the stylesheet from `.storybook/preview.ts` or the equivalent preview entry. The manager UI is not the preview iframe. Configure the preview builder's actual Vite or webpack adapter, scan stories and shared components and apply theme decorators inside the iframe. A package that works in the app but not the preview points to a different compiler, source set or theme provider. See the [workspace layout](architecture.md).

NativeWind versions are **not** Tailwind versions. NativeWind 4 uses a Tailwind 3 setup; do not install Tailwind 4 based on the matching number. For a CSS-first NativeWind release, verify its own Expo, Metro, Babel, global CSS and native runtime requirements. Check which variables the compiler emits (`@theme static` for externally consumed tokens). Browser DOM selectors and CSS properties need platform support; test on the target device as well as web.

Evidence: [shadcn migration](https://stackoverflow.com/a/79394025), [daisyUI](https://stackoverflow.com/a/79382011), [overrides](https://stackoverflow.com/a/79755359), [HeroUI](https://stackoverflow.com/a/79474867), [Prime](https://stackoverflow.com/a/79488636), [Nuxt slots](https://stackoverflow.com/a/79899994), [icons](https://stackoverflow.com/a/79702284), [typography](https://stackoverflow.com/a/79566735), [Storybook](https://stackoverflow.com/a/79878307), [NativeWind](https://stackoverflow.com/a/79747555). Docs: [plugin directive](https://tailwindcss.com/docs/functions-and-directives).
