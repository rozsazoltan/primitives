# Component libraries, plugins and previews

Check the installed library major before adapting an answer. “Tailwind support” can mean CSS shipped by a library, utility strings in its templates, a plugin supplying theme values, or a runtime component API. A project may need more than one, but not every integration needs a plugin.

## Isolate the missing piece

1. Put a plain `text-sky-600` span next to the library component. If both fail, inspect [delivery](build.md).
2. Put the same literal class on the component. If absent in the DOM, inspect prop forwarding, slot names, generated markup and a possible class merger. A React component does not forward `className` automatically.
3. If only library-specific classes fail, look for the theme definition, plugin import and shipped component files. An `@source` directive cannot load prebuilt vendor CSS or execute a plugin.
4. If the class exists and matches, inspect [layers](cascade.md), inline styles, nested wrappers and variables at the actual target. For a portal, check the destination tree. For a popover that never opens, test behavior separately from styles.

## Common contracts

### shadcn/ui, Radix and copied components

Match the generated components, theme and animation imports to the same generation. For v4, check the CSS entry recorded by the generator and map the semantic tokens it expects; the generated stylesheet typically also contains the dark variant:

```css
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));

:root { --background: white; --foreground: #172033; --border: #cbd5e1; --destructive-foreground: #991b1b; }
.dark { --background: #172033; --foreground: white; --border: #475569; }
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-border: var(--border);
  --color-destructive-foreground: var(--destructive-foreground);
}
```

`border-border`, `text-foreground` and `bg-background` now have a utility vocabulary. Add the component's real missing tokens, not arbitrary fallback colors. Older HSL channel lists require wrapping; modern complete colors do not. Configure [dark variants](dark-mode.md) separately.

- **React 19:** the shadcn upgrade path removes `forwardRef` from generated components; use the current template rather than hand-editing old wrappers. When keeping a custom component with a `ref` or `asChild`, ensure it forwards the ref and props to its real DOM child. See [shadcn migration](https://stackoverflow.com/a/79394025).
- **Validation text looks muted:** `FormMessage` commonly uses `text-destructive-foreground`. If that token resolves to a pale color, correct `--destructive-foreground` (or the current shadcn `color-destructive` mapping) and restart the build; a scoped override on `[data-slot="form-message"]` can handle a legacy component without changing every destructive button. See [form message color](https://stackoverflow.com/a/79482789).
- **Sheet width:** inspect the generated `SheetContent` default `sm:max-w-*`; a `w-full` class alone can be capped at the breakpoint. Override the width on the content element and check portals and `overflow-hidden` ancestors. See [Sheet layout](https://stackoverflow.com/a/79713014).
- **Mobile Tooltip:** hover-only Radix Tooltip needs controlled `open` state with touch/pointer handling and a close path on Escape; `TooltipTrigger asChild` requires the child to forward ref/props. Do not turn a tooltip into the only way to access an essential action on touch devices. See [mobile tooltip behavior](https://stackoverflow.com/a/79637959).
- **Image in Dialog:** make the image container shrinkable (`min-w-0 flex-1 overflow-hidden`) and use `h-auto max-h-full w-auto max-w-full object-contain` on the image. A flex item defaults to `min-width: auto` and can overflow the dialog. See [dialog image sizing](https://stackoverflow.com/a/79633581).

For Radix Themes in a Tailwind v4 app, keep Radix's prebuilt CSS in a lower layer rather than unlayered: `@import "@radix-ui/themes/styles.css" layer(components);`. Prefer Radix props/tokens for its components; if both libraries emit competing rules, see [layer recipes](cascade.md).

### daisyUI 5

Install the daisyUI 5 plugin for Tailwind v4 and configure themes in CSS. In a Vite or Laravel app, this goes in the same global CSS entry that imports Tailwind; no separate daisyUI build or Sass step is required for v5.

```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: light --default, dark --prefersdark;
}

@plugin "daisyui/theme" {
  name: "mytheme";
  default: true;
  prefersdark: false;
  color-scheme: light;
  --color-base-100: oklch(100% 0 0);
  --color-base-200: oklch(96% 0.005 250);
  --color-primary: oklch(55% 0.18 250);
  --color-primary-content: oklch(99% 0 0);
}
```

Place at least one theme as default; if all themes are marked non-default, components can fall back to a theme you did not intend. Put `data-theme="mytheme"` (or the chosen name) on the real `<html>`/root that the components inherit from. daisyUI's theme choice and Tailwind's `dark:` variant are separate: setting a daisyUI theme does not automatically rewrite Tailwind's dark selector. Add an aligned `@custom-variant dark` if you use both. See [daisyUI theme setup](https://stackoverflow.com/a/79507135), [theme tokens](https://stackoverflow.com/a/79516442).

daisyUI 5 emits its component styles in the **utilities layer**. To change a component safely, define a top-level utility with the same class name after the plugin:

```css
@utility input {
  @apply rounded-lg border-2;
  font-size: 1rem;
}
```

A plain `.input { ... }` nested inside `@layer utilities` is not processed as a Tailwind utility and can lose to daisyUI's later layer rule; the old answer's specificity hack is not the default recommendation. Prefer utility declarations, `@apply` inside that `@utility`, or supported daisyUI CSS variables. Check a `.btn` or `.input` rule in DevTools to verify the winning layer. See [daisyUI override strategy](https://stackoverflow.com/a/79755359).

### HeroUI

- **HeroUI:** v2.8+ supports Tailwind v4 and requires explicit source registration for the theme package. Minimal v4 CSS when using the plugin-based setup:

```css
@import "tailwindcss";
@plugin "./hero.ts";
@source "../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}";
@custom-variant dark (&:is(.dark *));
```

```ts
// hero.ts
import { heroui } from "@heroui/react"; // or "@heroui/theme" for individual packages
export default heroui();
```

Adjust the `@source` path to the installed package's actual `dist` location, and check the provider/plugin entry documented for the installed HeroUI release. Do not mix pre-v2.8 configuration with v2.8+.

  For a sticky table header, HeroUI applies a shadow to `thead`'s first row (`[&>tr]:first:shadow-small`). Override it through the `thead` slot: `classNames={{ thead: "[&>tr]:first:shadow-none" }}`. A class on `th` or a global `tr` selector may not win. For modal/input radius, inspect the `radius` prop and slot styles before overriding every `rounded-*` class. See [HeroUI setup](https://stackoverflow.com/a/79474867), [sticky table slot](https://stackoverflow.com/a/79481946).

### PrimeVue and PrimeNG

Distinguish styled mode (theme tokens, color scheme and layer order) from unstyled mode (pass-through classes). For Tailwind v4, import `tailwindcss-primeui` after Tailwind and put Prime's layer below components/utilities:

```css
@layer theme, base, primeng, components, utilities;
@import "tailwindcss";
@import "tailwindcss-primeui";
@import "primeicons/primeicons.css";
```

```ts
providePrimeNG({
  theme: {
    preset: Aura,
    options: { cssLayer: { name: "primeng", order: "theme, base, primeng" } },
  },
});
```

For PrimeVue styled mode, override tokens inside `definePreset`'s `components.<name>.colorScheme.light/dark`; these rules are stronger than a top-level component rule and avoid `!important`. Align the library's dark trigger (for example `html.dark`) with the class or data attribute your Tailwind custom variant watches. In unstyled mode, use pass-through `pt` classes and style the rendered markup rather than stacking design-system selectors. See [PrimeVue integration](https://stackoverflow.com/a/79488636), [PrimeVue color scheme](https://stackoverflow.com/a/79509140), [PrimeNG layers](https://stackoverflow.com/a/79683264).

### Nuxt UI and Nuxt Content

Adding a CSS token does not widen a component's TypeScript `color` union; use a supported color name, configure the Nuxt UI theme/type extension, or upstream the missing token. For a one-off slot override use the component's `ui` prop, e.g. `<UChip :ui="{ base: 'bg-emerald-900' }">`. Prefer provided CSS variables over replacing keyframes; for `UMarquee` set the duration variable through `ui` (`:ui="{ root: '[--duration:40s]' }"`). For Nuxt Content prose not applying, check which renderer owns the HTML, whether the content template is scanned, and where the global CSS is imported. See [custom color union](https://stackoverflow.com/a/79716389), [slot override](https://stackoverflow.com/a/79899994), [marquee duration](https://stackoverflow.com/a/79807600).

### Typography and forms

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@plugin "@tailwindcss/forms" {
  strategy: "class";
}

@utility prose-pink {
  @apply prose;
  & > * {
    --tw-prose-body: var(--color-pink-800);
    --tw-prose-headings: var(--color-pink-900);
    --tw-prose-links: var(--color-pink-600);
  }
}
```

Installations need the actual packages and compiler, not just the typography plugin. Use `prose dark:prose-invert` on rendered HTML, `not-prose` for an embedded widget and `max-w-none` if the default measure is unwanted. The typography plugin's `className` option can rename `prose` (for example to `wysiwyg`). In v4 use `prose-a:hover:text-sky-600`; v3 examples use `hover:prose-a:text-sky-600`. The forms class strategy opts in with `form-input`, `form-checkbox`, etc.; the base strategy changes native controls globally. Verify keyboard focus and forced colors after overrides. See [typography theme utility](https://stackoverflow.com/a/79626930).

For HTML produced by a renderer (CMS, Markdown, Nuxt Content), confirm the generated markup actually has the wrapper class and that the stylesheet importing the typography plugin is loaded on that route. For django-crispy-forms, put the icon in a positioned wrapper with the input as the layout anchor; absolute positioning relative to the wrong parent is a common misaligned-caret cause. Prefer the form helper/template override over global `input` positioning. See [crispy caret wrapper](https://stackoverflow.com/a/79626263).

### Flowbite, FlyonUI, FullCalendar and Ant Design Vue

- **Flowbite React:** override color scales with Tailwind theme tokens (`@theme { --color-primary-500: ...; }` in v4; `theme.extend.colors` in v3) so utilities and the plugin read the same scale. Flowbite's interactive components still need their JS initialization/provider; CSS alone does not open menus. Verify after client-side navigation as well as first load. See [Flowbite colors](https://stackoverflow.com/a/79691207).
- **FlyonUI:** match the plugin generation to Tailwind. v2 works with Tailwind v4 without Sass; v1 belongs to the v3/Sass workflow. Use the installed version's plugin import and verify custom theme variables against its docs. See [FlyonUI version boundary](https://stackoverflow.com/a/79546077).
- **FullCalendar:** use its React render props (`classNames`, `eventContent`, `dayCellContent`) to attach literal Tailwind classes and render custom event/day markup. Scope any vendor CSS override to the calendar wrapper instead of mutating global selectors. See [FullCalendar render hooks](https://stackoverflow.com/a/79417272).
- **Ant Design Vue:** customize tree icons through the component's `#switcherIcon`/`#icon` slots and render a Vue icon component; global CSS targeting generated icon spans is fragile. See [Ant Design Vue tree slots](https://stackoverflow.com/a/79707887).
- **Iconify and runtime icons:** use a literal icon-name map or the correct runtime renderer. `icon-${name}` is not discovered as a finite set of candidates, and a runtime component may render an SVG at hydration rather than a utility class. See [runtime icons](https://stackoverflow.com/a/79702284).
- **Headless components and Alpine:** connect state through attributes or bindings in a valid component scope. A `group-*` class cannot create a disclosure, move focus or initialize JavaScript. For Flowbite/FlyonUI collapses, verify the runtime JS or plugin attributes and re-test after client-side navigation.

### Storybook and NativeWind

In Storybook import the stylesheet from `.storybook/preview.ts` or the equivalent preview entry. The manager UI is not the preview iframe. Configure the preview builder's actual Vite or webpack adapter, scan stories and shared components and apply theme decorators inside the iframe. A UI package need not compile Tailwind itself; export its CSS source-registration file and let the consuming app (including Storybook) build the final stylesheet. See the [workspace layout](architecture.md).

NativeWind versions are **not** Tailwind versions. NativeWind 4 uses a Tailwind 3 setup; do not install Tailwind 4 based on the matching number. For a CSS-first NativeWind release, verify its own Expo, Metro, Babel, global CSS and native runtime requirements. Check which variables the compiler emits: `@theme static` keeps tokens needed only by JS/native props. For non-class native props use the library's variable hook where available (for example `useUnstableNativeVariable("--color-primary")` in the experimental API) or resolve the value through the library's theme provider; a plain CSS `var()` string is not guaranteed to resolve in native views. Test on the target device as well as web. See [NativeWind tokens](https://stackoverflow.com/a/80009077), [version distinction](https://stackoverflow.com/a/79747555).

Evidence: [shadcn migration](https://stackoverflow.com/a/79394025), [shadcn form color](https://stackoverflow.com/a/79482789), [shadcn tooltip](https://stackoverflow.com/a/79637959), [shadcn sheet](https://stackoverflow.com/a/79713014), [shadcn dialog image](https://stackoverflow.com/a/79633581), [daisyUI setup](https://stackoverflow.com/a/79507135), [daisyUI theme](https://stackoverflow.com/a/79516442), [daisyUI](https://stackoverflow.com/a/79382011), [overrides](https://stackoverflow.com/a/79755359), [HeroUI](https://stackoverflow.com/a/79474867), [HeroUI table](https://stackoverflow.com/a/79481946), [PrimeVue](https://stackoverflow.com/a/79488636), [PrimeVue colorScheme](https://stackoverflow.com/a/79509140), [PrimeNG](https://stackoverflow.com/a/79683264), [Nuxt color union](https://stackoverflow.com/a/79716389), [Nuxt slots](https://stackoverflow.com/a/79899994), [Nuxt marquee](https://stackoverflow.com/a/79807600), [typography](https://stackoverflow.com/a/79626930), [crispy caret](https://stackoverflow.com/a/79626263), [Flowbite](https://stackoverflow.com/a/79691207), [FlyonUI](https://stackoverflow.com/a/79546077), [FullCalendar](https://stackoverflow.com/a/79417272), [Ant Design Vue](https://stackoverflow.com/a/79707887), [icons](https://stackoverflow.com/a/79702284), [Storybook](https://stackoverflow.com/a/79878307), [NativeWind](https://stackoverflow.com/a/80009077). Docs: [plugin directive](https://tailwindcss.com/docs/functions-and-directives).
