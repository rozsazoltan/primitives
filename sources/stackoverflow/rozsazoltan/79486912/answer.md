# Stack Overflow Question 79486912 — Answers

- Question ID: 79486912
- Question title: How to make Angular 19+, PrimeNG 19+, and Tailwind 4+ work together?
- Question URL: https://stackoverflow.com/questions/79486912/how-to-make-angular-19-primeng-19-and-tailwind-4-work-together
- Question author: Santa Monica
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79488636
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79486912/how-to-make-angular-19-primeng-19-and-tailwind-4-work-together/79488636#79488636
- Question author: Santa Monica

### Answer Markdown

### TailwindCSS v4

Follow the playground provided by `tailwindcss-primeui`.

* [`tailwindcss-primeui` with TailwindCSS v4](https://github.com/primefaces/tailwindcss-primeui/tree/main/playgrounds/tailwindcss-v4)

TailwindCSS v4 introduces several breaking changes. One of the most significant is the removal of support for Sass, Less, and Stylus preprocessors.

* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)

Another change is the introduction of `@import "tailwindcss";`, which deprecates the use of all `@tailwind` directives, making their usage obsolete. If you want to implement v4 styles under multiple custom @layer, this is how you can do it:

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)

```css
@import "tailwindcss"; /* Although in your case, it's not ideal to import under layers */
@import "tailwindcss-primeui";

@layer tailwind-base {
  /* @tailwind base; - deprecated */
}

@layer primeng {
}

@layer tailwind-utilities {
  /* @tailwind components; - deprecated */
  /* @tailwind utilities; - deprecated */
}
```

To import into the appropriate layers, use it like this:

```css
@layer theme, tailwind-base, primeng, tailwind-utilities;

@import "tailwindcss-primeui";

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(tailwind-base); 
@import "tailwindcss/utilities.css" layer(tailwind-utilities);

@layer primeng {

}
```

However, according to the PrimeUI guide linked at the beginning of the answer, this should be sufficient:

* [`tailwindcss-primeui/tailwind.css` with TailwindCSS v4](https://github.com/primefaces/tailwindcss-primeui/blob/main/playgrounds/tailwindcss-v4/tailwind.css)

```css
@import 'tailwindcss';
@import 'tailwindcss-primeui';
```

In TailwindCSS v4, the `tailwind.config.js` legacy JavaScript-based configuration has been removed. Instead, a CSS-first configuration has been introduced. However, it is still possible to use the legacy JavaScript-based configuration through the `@config` directive. See more:

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500)

### TailwindCSS v3

Follow the playground provided by `tailwindcss-primeui`.

* [`tailwindcss-primeui` with TailwindCSS v3](https://github.com/primefaces/tailwindcss-primeui/tree/main/playgrounds/tailwindcss-v3)

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```
