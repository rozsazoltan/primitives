# Stack Overflow Question 79393540 — Answers

- Question ID: 79393540
- Question title: How to use @keyframes in Tailwind CSS version 4?
- Question URL: https://stackoverflow.com/questions/79393540/how-to-use-keyframes-in-tailwind-css-version-4
- Question author: Zayd
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79393666
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79393540/how-to-use-keyframes-in-tailwind-css-version-4/79393666#79393666
- Question author: Zayd

### Answer Markdown

### New configuration

##### Use legacy JavaScript-configuration

Starting from TailwindCSS v4, you can automatically use a [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration). However, if you still want to use a `tailwind.config.js` similar to v3, follow "[TailwindCSS v4 is backwards compatible with v3
](https://stackoverflow.com/a/79383770/15167500)" steps with the [`@config`](https://tailwindcss.com/docs/functions-and-directives#config-directive) directive.

##### Use new CSS-configuration

In the CSS-first setup, you can inject custom styles and @keyframes using the [`@theme`](https://tailwindcss.com/docs/functions-and-directives#theme-directive) directive.

```css
@import "tailwindcss";

@theme {
  --animate-fade-in-scale: fade-in-scale 0.3s ease-out;

  @keyframes fade-in-scale {
    0% {
      opacity: 0;
      transform: scale(0.95);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
}
```

* [Define animation keyframes: `@theme` with `@keyframes`](https://tailwindcss.com/docs/theme#defining-animation-keyframes) - TailwindCSS v4 Docs
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

### Some outdated configurations

> The `corePlugins`, `safelist` and `separator` options from the JavaScript-based config are **not supported in v4.0**.
> <hr>
>
> Source: [Use the `@config` directive to load a legacy JavaScript-based configuration](https://tailwindcss.com/docs/functions-and-directives#config-directive)
