# Stack Overflow Question 79681828 — Answers

- Question ID: 79681828
- Question title: How to change the default font for entire Angular project?
- Question URL: https://stackoverflow.com/questions/79681828/how-to-change-the-default-font-for-entire-angular-project
- Question author: João Morais
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79683264
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79681828/how-to-change-the-default-font-for-entire-angular-project/79683264#79683264
- Question author: João Morais

### Answer Markdown

### Font declaration with TailwindCSS v4

First of all, the `--default-font-family` namespace does not exist in TailwindCSS v4. The `--font-*` namespace is used instead.

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

```css
@theme {
  --font-custom: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --font-serif: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* ... */
}
```

You can define your custom font list using `--font-custom`. For example, you can register your `"Exo 2"` font under `font-exo`.

```css
@theme {
  --font-exo: "Exo 2", sans-serif;
}
```

After that, you should override the default font in the html, body selectors. However, it's important to note the use of CSS layers. Place all your default styling in the base layer to avoid higher specificity than TailwindCSS or PrimeNG styles.

* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow

```css
@layer base {
  html,
  body,
  body .p-component {
     font-family: var(--font-exo);
  }
}
```

### Set default font family in PrimeNG v19

> There is no design for fonts as UI components inherit their font settings from the application.
>
> Source: https://primeng.org/theming#font

So I would use something like this for TailwindCSS v4 with PrimeNG v19:

* [PrimeNG with TailwindCSS v4](https://primeng.org/tailwind) - PrimeNG v19 Docs

```css
@import url("https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,100..900;1,100..900&display=swap");

@import "tailwindcss";
@plugin "tailwindcss-primeui";
@import "primeicons/primeicons.css";

@theme {
  --font-exo: "Exo 2", sans-serif;
}

@layer base {
  html,
  body,
  body .p-component {
    font-family: var(--font-exo);
  }
}
```

```js
providePrimeNG({
  theme: {
    preset: Aura,
    options: {
      cssLayer: {
        name: 'primeng',
        order: 'theme, base, primeng'
      }
    }
  }
})
```
