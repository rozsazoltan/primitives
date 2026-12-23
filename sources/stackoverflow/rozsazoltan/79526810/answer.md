# Stack Overflow Question 79526810 — Answers

- Question ID: 79526810
- Question title: How can implement darkmode in TailwindCSS v4 using Vite in React project?
- Question URL: https://stackoverflow.com/questions/79526810/how-can-implement-darkmode-in-tailwindcss-v4-using-vite-in-react-project
- Question author: Eslam Gomaa
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79527127
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79526810/how-can-implement-darkmode-in-tailwindcss-v4-using-vite-in-react-project/79527127#79527127
- Question author: Eslam Gomaa

### Answer Markdown

**TL;DR**: Dark mode should definitely _not_ be declared in `vite.config.js`. Previously, [up until v3](https://v3.tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually), it could be set in `tailwind.config.js`. However, **starting from v4**, it should only be configured using a custom directive **in the CSS file by `@custom-variant dark`**. See more below.

```css
@custom-variant dark (&:where(.dark, .dark *));
```

<hr><br>

You have installed TailwindCSS v4, as seen from the Vite plugin, which has been available since January 2025 with the release of TailwindCSS v4.

In this case, it's important to know that the legacy JavaScript-based `tailwind.config.js` configuration has been deprecated. Instead, a CSS-first configuration approach has been introduced.

* [New CSS-first configuration](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Review the new CSS-first directives, including `@custom-variant`, which allows overriding the default `dark:` variant behavior.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

**app.css**
```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

**template.html**
```html
<html class="dark">
  <body>
    <div class="bg-white dark:bg-black">
      <!-- ... -->
    </div>
  </body>
</html>
```

Some related question:
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
