# Stack Overflow Question 79683192 — Answers

- Question ID: 79683192
- Question title: Where do I add styles when working with Tailwind 4 and Rails 8
- Question URL: https://stackoverflow.com/questions/79683192/where-do-i-add-styles-when-working-with-tailwind-4-and-rails-8
- Question author: EastsideDev
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79683232
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79683192/where-do-i-add-styles-when-working-with-tailwind-4-and-rails-8/79683232#79683232
- Question author: EastsideDev

### Answer Markdown

Starting from TailwindCSS v4, `tailwind.config.js` is no longer used. Instead, you can use a CSS-first configuration approach.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

In v4, declaring content is generally unnecessary because it uses automatic source detection. This picks up everything except what's listed in `.gitignore` and packages in `node_modules`. You can further control this with the `@source` directive.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Adding an external source or a package from within node_modules](https://stackoverflow.com/a/79433685/15167500) - StackOverflow

You're referencing your notices.css file incorrectly. Paths that start with `/` are considered absolute and are not resolved relative to the file. Use `./` for relative paths instead.

```css
@import "tailwindcss";
@import "./notices/notices.css";
```

Also, `@apply` and other directives can't be used in module CSS files - you can see that limitation here:

* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"](https://stackoverflow.com/a/79449440/15167500) - StackOverflow
