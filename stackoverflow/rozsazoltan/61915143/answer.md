# Stack Overflow Question 61915143 — Answers

- Question ID: 61915143
- Question title: How can I apply a media query to height and width using Tailwind?
- Question URL: https://stackoverflow.com/questions/61915143/how-can-i-apply-a-media-query-to-height-and-width-using-tailwind
- Question author: user11828577
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79881388
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61915143/how-can-i-apply-a-media-query-to-height-and-width-using-tailwind/79881388#79881388
- Question author: user11828577

### Answer Markdown

### TailwindCSS v4

In Tailwind CSS, you can introduce your own variants. Among the default variants, breakpoints (known as screens in v3) define breakpoints that wrap the given utility in a @media query. These are interpreted by default only in terms of screen width for responsiveness.

You can also define custom breakpoints using the `--breakpoint-*` namespace.

By default, there is no support for creating breakpoints based on screen height or combinations of width and height, as this goes against the underlying logic. Instead, you need to declare a fully custom variant using `@custom-variant`, for example:

```css
@import "tailwindcss";

@theme {
  --breakpoint-*: initial;
}

@custom-variant pc (@media (max-width: 1535px));
@custom-variant tablet (@media (max-width: 1279px));
@custom-variant phone (@media (max-width: 1023px));

@custom-variant oldschool (@media screen and (max-width: 995px) and (max-height: 700px));
```

With these short variant declarations, you can immediately start using them, and they effectively behave like an if-condition: if the variant evaluates to true, the utility that follows is applied.

```html
<div class="oldschool:hidden pc:bg-sky-900 tablet:bg-sky-700 phone:bg-sky-500 oldschool">...</div>
```

With `@custom-variant`, you can implement more complex CSS code. You can define multiple conditions using standard CSS, and use `@slot` to indicate where the utility declarations controlled by the variant should be placed.

```css
@custom-variant oldschool {
  @media screen and (max-width: 995px) and (max-height: 700px)) {
    @slot;
  }
}
```

or

```css
/* Custom variant with multiple conditions */
@custom-variant oldschool {
  /* condition 1: max width */
  @media screen and (max-width: 1200px) {
    @slot;
  }

  /* or condition 2: max height */
  @media screen and (max-height: 800px) {
    @slot;
  }

  /* or condition 3: combination of width and height */
  @media screen and (max-width: 995px) and (max-height: 700px) {
    @slot;
  }

  /* or condition 4: landscape orientation */
  @media screen and (orientation: landscape) {
    @slot;
  }
}
```

**Note**: _For the purposes of this question, a longer explanation isn't strictly necessary, and it was difficult to quickly find an example. Among the references, there is a [better example answer](https://stackoverflow.com/a/79730528/15167500) that helps to better understand the purpose of extending `@custom-variant`. In most cases, the simpler variant is sufficient by default._

References:
* [How to make custom media query variant for TailwindCSS v4 desktop-first layout](https://stackoverflow.com/a/79607480/15167500)
* [TailwindCSS @screen how to use](https://stackoverflow.com/a/79431283/15167500)
* [Readable cross-browser (webkit, moz) input slider styling using custom-variants](https://stackoverflow.com/a/79730528/15167500)
