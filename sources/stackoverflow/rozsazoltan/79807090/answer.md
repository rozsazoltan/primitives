# Stack Overflow Question 79807090 — Answers

- Question ID: 79807090
- Question title: Radix UI's global CSS cannot be overridden with TailwindCSS utilities - only with !important
- Question URL: https://stackoverflow.com/questions/79807090/radix-uis-global-css-cannot-be-overridden-with-tailwindcss-utilities-only-wit
- Question author: PerfDev.
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79807110
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79807090/radix-uis-global-css-cannot-be-overridden-with-tailwindcss-utilities-only-wit/79807110#79807110
- Question author: PerfDev.

### Answer Markdown

**TL;DR**: Place the Radix `styles.css` in [the `components` layer by `layer(components)`](https://stackoverflow.com/q/79441698/15167500).

```css
@import 'tailwindcss';
@import '@radix-ui/themes/styles.css' layer(components);
```

Place your own default styles in the `base` or `components` layer (depending on priority): use `components` if you want to override Radix's default styles, or `base` if you don't.

```css
@import 'tailwindcss';
@import '@radix-ui/themes/styles.css' layer(components);

@layer base {
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    /* override default font-family, but it will be weaker than all Radix UI styles, which is not a problem */
    font-family: "Lato", sans-serif;   /* avoid using !important modifier */
  }

  html {
    color-scheme: light;
    @variant dark {                    /* use @variant and CSS-nesting instead of @media (prefers-color-scheme: dark) */
      color-scheme: dark;
    }
  }
}

@layer components {
  /* Override radix component library fonts */
  /* Note: I don't fully understand this part - the many listings in the question - but * is sufficient to select all elements */

  * {
    /* it will properly override the styling of Radix UI components, but it will be weaker than the TailwindCSS utilities, so for example the font-serif class will remain strong */
    font-family: "Lato", sans-serif;  /* avoid using !important modifier */
  }
}
```

### Always avoid using `!important` - it's a red flag

Now that you've fixed the errors, can address `!important`. From v4 onward, this has also changed - important should be written after the utility, not before: `bg-red-500!` instead of `!bg-red-500`.

But in CSS, if you have to force `!important`, that's a bad sign. If you're using Radix and TailwindCSS together, you need to order the CSS layers properly, so that Radix's layers are smaller than the `@layer utilities` where TailwindCSS places its own classes.

Related for `@layer`:
* [What is the order of precedence for CSS?](https://stackoverflow.com/a/79777221/15167500)
* [In which order do CSS stylesheets override?](https://stackoverflow.com/a/79777970/15167500)

### CSS layers play an important role in determining priority between different systems

Here are a few examples where using `@layer`s makes it much easier to achieve consistency between two systems working together:
* [TailwindCSS v4 utilities are too weak to override the styling of Ant Design v5 components](https://stackoverflow.com/q/79758662/15167500)
* [chakra-ui overwrites tailwind classes](https://stackoverflow.com/a/79674300/15167500)

#### Solution: Proper handle declaration for Radix

Let's see what can be done in the case of Radix:

> Don’t use `@tailwind base`. Set up separate CSS layers for Tailwind and Radix Themes.
> 
> <hr>
> 
> Source: [Tailwind base styles for Radix UI](https://www.radix-ui.com/themes/docs/overview/styling#tailwind-base-styles)

This is an outdated description for TailwindCSS v3. In v4, there's no `@tailwind base` anymore. Instead, `@import "tailwindcss";` automatically imports the base styles. So in v4, you need to customize the `@import "tailwindcss";` code, which by [default looks like this](https://tailwindcss.com/docs/preflight#overview):
> ```css
> @layer theme, base, components, utilities;
> 
> @import "tailwindcss/theme.css" layer(theme);
> @import "tailwindcss/preflight.css" layer(base);
> @import "tailwindcss/utilities.css" layer(utilities);
> ```

* [`radix-ui/themes` issue #109: CSS specificity issues with TailwindCSS](https://github.com/radix-ui/themes/issues/109#issuecomment-1747345743)

So, following the mentioned example (from issue #109) - which was written for v3 - in v4 it corresponds to something like this:
* [**How can I insert a custom layer between TailwindCSS's default base, components and utilities layers?**](https://stackoverflow.com/q/79714575/15167500)

```css
/* Added new radix layer between base and components */
/* Sort: theme < base < radix < components < utilities */
@layer theme, base, radix, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);

/* Import radix styles to new radix layer */
@import "@radix-ui/themes/styles.css" layer(radix);
```

That is, set the Radix themes (in `radix` layer) to be _weaker than the `utilities` layer_ but _stronger than the `base` layer_.

#### Handle your own styling for Radix UI, which is still weaker than TailwindCSS

And if you want to completely separate Radix's original styles from your own, then introducing Radix is fine, and the components layer can remain entirely for Radix, always the stronger layer.
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/q/79441698/15167500)

```css
@layer theme, base, radix, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "@radix-ui/themes/styles.css" layer(radix);
@import "tailwindcss/utilities.css" layer(utilities);

/* weaker than radix layer */
@layer base {
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    font-family: "Lato", sans-serif;   /* avoid using !important modifier */
  }

  html {
    color-scheme: light;
    @variant dark {                    /* use @variant and CSS-nesting instead of @media (prefers-color-scheme: dark) */
      color-scheme: dark;
    }
  }
}

/* stronger than radix layer */
@layer components {
  /* Override radix component library fonts */
  /* Note: I don't fully understand this part - the many listings in the question - but * is sufficient to select all elements */

  * {
    font-family: "Lato", sans-serif;  /* avoid using !important modifier */
  }
}
```

#### Extra: can use an existing layer without creating a new one

Just note without new `radix` layer: if you don't want to introduce a separate new layer, the default layer named `components` can also work. Since it's _stronger than `base`_ but _weaker than `utilities`_ (as you saw earlier).

```css
@import 'tailwindcss';
@import '@radix-ui/themes/styles.css' layer(components);
```

## Answer 2 of 2

- Answer ID: 79807102
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79807090/radix-uis-global-css-cannot-be-overridden-with-tailwindcss-utilities-only-wit/79807102#79807102
- Question author: PerfDev.

### Answer Markdown

**Important note**: _The question contains too many inaccuracies; this answer can be deleted after the question is revised, as it is no longer relevant._

### Breaking changes from v4

From v4 onward, there's no need for a `tailwind.config.js` - just delete it.
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)

Starting with v4, the `@tailwind` directive has been removed - you only need a single import instead:
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)

Avoid relying on `@media prefers-color-scheme` if you want to switch dark mode manually. From v4 onward, use the `@variant dark` instead:
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)

And from v4 onward, they rely heavily on CSS layers, so unlayered CSS (like the one you're using) is too strong compared to TailwindCSS utilities:
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/q/79441698/15167500)
* [What is the order of precedence for CSS? How working CSS Cascade Layers?](https://stackoverflow.com/a/79777221/15167500) - StackOverflow

Place them in `@layer base` if they are considered default styles:
```css
/* See more: https://stackoverflow.com/a/79807110/15167500 */
@import 'tailwindcss';
@import '@radix-ui/themes/styles.css' layer(components);

@custom-variant dark (&:is(.dark *));
/* @tailwind components; */ /* Removed */
/* @tailwind utilities; */ /* Removed */

@layer base {
  /* @media (prefers-color-scheme: dark) { */ /* Ignore this */
  @variant dark { /* Successfully for manual dark mode */
    html {
      color-scheme: dark;
    }
  }

  html,
  body {
    max-width: 100vw;
    overflow-x: hidden;
    font-family: "Lato", sans-serif !important;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    font-family: "Lato", sans-serif !important;
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
    font-family: "Lato", sans-serif;
  }

  /* Override component library fonts */
  [data-radix-collection-item], [data-radix-scroll-area-viewport], [data-radix-select-content], [data-radix-select-item], [data-radix-select-trigger], .radix-themes, .radix-themes *, button, input, select, textarea, h1, h2, h3, h4, h5, h6, p, span, div {
    font-family: "Lato", sans-serif !important;
  }
  
  a {
    color: inherit;
    text-decoration: none;
  }
}
```

Extra: avoid using `@apply` if possible:
* [Why stop using `@apply`](https://stackoverflow.com/a/79449440/15167500)

And create the missing settings. For example, in the case of `border-border`, your `border` color doesn't exist yet; for `outline-ring`, your `ring` color doesn't exist; for `bg-background`, a color named `background` doesn't exist; etc.
* [**Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?**](https://github.com/tailwindlabs/tailwindcss/discussions/19020)
* [**How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`**](https://stackoverflow.com/a/79691838/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)

For global colors:
```css
@theme {
  --color-border: #ccc; /* should use border-border, but also text-border, bg-border, etc. */
  --color-ring: #ddd;
  --color-background: #eee;
}
```

Undocumented, for utility-specific colors:
```css
@theme {
  --border-color-border: #ccc; /* only for border-border */
  --outline-color-ring: #ddd; /* only for ring-ring and outline-ring */
  --background-color-background: #eee; /* only for bg-background */
}
```

And I see you're using a plugin in the config file. From v4 onward, the new `@plugin` directive allows this in the CSS-first configuration, like this:
```css
@plugin "tailwindcss-animate";
```
