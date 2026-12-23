# Stack Overflow Question 79718812 — Answers

- Question ID: 79718812
- Question title: Tailwind Error Cannot apply unknown utility class `...`
- Question URL: https://stackoverflow.com/questions/79718812/tailwind-error-cannot-apply-unknown-utility-class
- Question author: Abbas Al-turkmani
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79718826
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79718812/tailwind-error-cannot-apply-unknown-utility-class/79718826#79718826
- Question author: Abbas Al-turkmani

### Answer Markdown

You're using v4, and starting from v4 the legacy JS-based configuration is no longer used by default.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)

That means colors, font families, and other settings defined in it won't be applied the way you expected—this is why `@apply` is throwing the error mentioned in the title.

> Cannot apply unknown utility class `...`

Solution: define your custom styles using the CSS-first configuration approach in v4.

* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500)
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

**globals.css**
```css
@import url("https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap");
@import "tailwindcss";

@theme {
  --breakpoint-*: initial; /* read more about rem-based and px-based breakpoints */
  --breakpoint-xs: 475px;

  --color-primary-100: rgb(255 232 240);

  /* ... */
}
```

* [rem is dynamic. px is not. Together? Chaos.](https://rozsazoltan.vercel.app/blog/2025-05-31-rem-vs-px-based-breakpoints) - related for `--breakpoint-xs: 475px;`

Related to components:
* [How do I use tailwindcss `@apply` directive inside a CSS module or component `<style>`](https://stackoverflow.com/a/79545120/15167500)
* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule `@apply`"](https://stackoverflow.com/a/79449440/15167500)
