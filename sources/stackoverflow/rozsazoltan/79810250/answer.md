# Stack Overflow Question 79810250 — Answers

- Question ID: 79810250
- Question title: React TailwindCSS only rendering in mobile view in production
- Question URL: https://stackoverflow.com/questions/79810250/react-tailwindcss-only-rendering-in-mobile-view-in-production
- Question author: myers96
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79810289
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79810250/react-tailwindcss-only-rendering-in-mobile-view-in-production/79810289#79810289
- Question author: myers96

### Answer Markdown

**TL;DR**: _The JS file is completely ignored in v4, which is why the configuration written inside it doesn't work. And the classes you manually wrote inside `@layer utilities` are not recognized by v4, which is why you couldn't apply variants to them. That's what `@utility` is for - but in this case, `@theme` already solves the problem._

Starting from TailwindCSS v4, the `tailwind.config.js` file is no longer needed — TailwindCSS does not take its contents into account anymore. Instead, there's a new CSS-first configuration approach, which in your case would look something like this:
* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)

```css
@import url('https://fonts.googleapis.com/css2?family=Birthstone&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: Quicksand, sans-serif;
  /* This way, generated font-logo utility the variants will work */
  --font-logo: Birthstone, cursive;
}
```

Instead of using `@layer utilities`, you should use `@utility`:
* [Use `@utility` instead of `@layer utilities`](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) 
* [How to can create (functional) utilities with `@utility` without plugin](https://stackoverflow.com/a/79771971/15167500)

```css
/* This way, the variants will work on it,
   but you don't need it, because you've
   already declared it properly in @theme. */
@utility font-logo {
  font-family: 'Birthstone', cursive;
}
```

But in the case of `font-logo`, you don't need `@utility` either, since that was just an attempt to fix the issue because you didn't understand why the font defined in the JS file wasn't working automatically - so you tried to manually add `font-logo` to the utility.

The content property has been replaced by automatic source detection, which can also be customized manually if needed:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

The safelist has been reworked and is now integrated into the automatic source detection directive, but it's recommended to use it carefully to avoid generating an excessively large CSS file. For the `font-logo` declared with `@utility`, you no longer need to generate variants using a safelist. (It's generally never needed, and for your current case, you definitely don't need it.)
* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500)
* ["`@source` paths must be quoted" is the error message I get when I try to use `@source inline` safelist](https://stackoverflow.com/a/79777935/15167500)
