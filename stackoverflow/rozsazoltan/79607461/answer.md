# Stack Overflow Question 79607461 — Answers

- Question ID: 79607461
- Question title: How to make TailwindCSS v4 desktop-first breakpoints
- Question URL: https://stackoverflow.com/questions/79607461/how-to-make-tailwindcss-v4-desktop-first-breakpoints
- Question author: Shape
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79607480
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79607461/how-to-make-tailwindcss-v4-desktop-first-breakpoints/79607480#79607480
- Question author: Shape

### Answer Markdown

### Max-breakpoint variants are available by default

By the way, inverted breakpoints are available by default (since the default is min-width), but you can achieve the opposite with `max-{breakpoint}`.

For example, from `md` to `xl`: `md:max-xl:bg-black` or from the `default` to `xl`: `max-xl:bg-black`.

* [Targeting a breakpoint range (`max-{breakpoint}:{class}`)](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range) - TailwindCSS v4 Docs

Of course, it's tedious to do this for every single class, and it's definitely better to override the default breakpoints if you prefer a desktop-first layout.

### Declaring custom desktop-first breakpoints

With the `@custom-variant` directive, you can declare your own variant, which can even work like a reversed breakpoint, as you demonstrated.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

Just to be safe, I also disabled the default breakpoints separately, so now only the new custom variants will work.

* [Removing default breakpoints](https://tailwindcss.com/docs/responsive-design#removing-default-breakpoints) - TailwindCSS v4 Docs

Based on the JS-based configuration you provided, this is how it looks in the v4 CSS-first configuration:

```css
@import "tailwindcss";

@theme {
  --breakpoint-*: initial;
}

@custom-variant 2xl (@media (max-width: 1535px));
@custom-variant xl (@media (max-width: 1279px));
@custom-variant lg (@media (max-width: 1023px));
@custom-variant md (@media (max-width: 767px));
@custom-variant sm (@media (max-width: 639px));
```

* [How to use @screen in TailwindCSS?](https://stackoverflow.com/a/79431283/15167500) - StackOverflow
* [How can I convert print: and screen: to the new CSS-first configuration?](https://stackoverflow.com/a/79432129/15167500) - StackOverflow
