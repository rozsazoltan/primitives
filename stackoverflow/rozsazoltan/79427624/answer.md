# Stack Overflow Question 79427624 — Answers

- Question ID: 79427624
- Question title: Cannot apply unknown utility class rounded-r-lg, but it's a valid TailwindCSS class
- Question URL: https://stackoverflow.com/questions/79427624/cannot-apply-unknown-utility-class-rounded-r-lg-but-its-a-valid-tailwindcss-cl
- Question author: dennis_10-33
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79427728
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79427624/cannot-apply-unknown-utility-class-rounded-r-lg-but-its-a-valid-tailwindcss-cl/79427728#79427728
- Question author: dennis_10-33

### Answer Markdown

### Update

Just a note: I wrote this answer in the early days of TailwindCSS v4, and it was valid at the time. Since then, Flowbite has released documentation with support for TailwindCSS v4 as well.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Get Started Flowbite with Vue and TailwindCSS v4](https://flowbite.com/docs/getting-started/vue) - Flowbite Docs

Make sure that starting from v4, using `@reference` in a CSS module is required in order to access `@apply`.

* [@reference directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs
* [Make TailwindCSS v4 not ignore CSS files](https://stackoverflow.com/a/79615795/15167500)- StackOverflow
* [Tailwind is not getting applied to individual components](https://stackoverflow.com/a/79545877/15167500)- StackOverflow
* [Alternatives instead of `@apply`](https://stackoverflow.com/a/79449440/15167500)- StackOverflow

**./src/global.css**
```css
@import "tailwindcss";
```

**./src/components/app.module.css** (or `<style>` blocks)
```css
@reference "tailwindcss"; /* include default TailwindCSS variables and utilities */

.hero {
  @apply rounded-r-lg;
}
```

alternative with your main TailwindCSS settings:
```css
@reference "./../global.css";

.hero {
  @apply rounded-r-lg;
}
```

* [Use `package.json` aliases with TailwindCSS `@reference` directive](https://stackoverflow.com/a/79687963/15167500) - StackOverflow

### Original

The Flowbite documentation still recommends installing TailwindCSS v3. However, the documentation hasn't been updated with the release of TailwindCSS v4. The recommended `npm install tailwindcss` command will now install v4 instead of v3.

To install TailwindCSS v3, you just need to modify this in the Flowbite steps or run the following afterwards:

```
npm install tailwindcss@3
```

* <s>[Get Started Flowbite with Vue and TailwindCSS v3](https://flowbite.com/docs/getting-started/vue)</s> - Flowbite Docs (It's not version-tracked documentation, so the old v3 guide is no longer available.)
* [Get Started TailwindCSS v3 with Vite and Vue](https://v3.tailwindcss.com/docs/guides/vite#vue) - TailwindCSS v3 Docs
* [`tailwindlabs/tailwindcss.com` #1971: Updating old installation guides](https://github.com/tailwindlabs/tailwindcss.com/issues/1971) - GitHub
