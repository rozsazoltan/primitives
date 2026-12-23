# Stack Overflow Question 79064518 — Answers

- Question ID: 79064518
- Question title: How to make responsive percentage div with fluid-tailwind
- Question URL: https://stackoverflow.com/questions/79064518/how-to-make-responsive-percentage-div-with-fluid-tailwind
- Question author: naticap
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79774633
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79064518/how-to-make-responsive-percentage-div-with-fluid-tailwind/79774633#79774633
- Question author: naticap

### Answer Markdown

### Use variants

So the original example would look like this, with the following TailwindCSS code being correct:
```html
<div class="w-full lg:w-1/2 2xl:w-1/3">...</div>
```

### Use `fluid-tailwind` (so, how to use `clamp()` instead of variants)

And your question is how you can transform this using the `fluid-tailwind` plugin into the proper syntax.

The answer is: you can't. The `fluid-tailwind` plugin isn't meant for this. In this case, you're specifying percentages relative to the original width, but the fluid-tailwind plugin can only apply `clamp()` to minimum and maximum values, not to groupings. Not very useful.

```html
<!-- error - Start value `1/2` is not a length -->
<div class="~w-[1/2]/[1/3]">...</div>

<!-- error - Invalid syntax -->
<div class="~w-full/[1/3]">...</div>

<!-- error - Start value `full` is not a length -->
<div class="~w-[full]/[1/3]">...</div>

<!-- error - Start value `100%` is not a length -->
<div class="~w-[100%]/[50%]">...</div>
```

And successfully syntax, like this:

```html
<div class="~w-2/6">...</div>
```

```css
/* generated css */

.\~w-2\/6 {
  /* fluid from 0.5rem at 20rem to 1.5rem at 64rem */
  width: clamp(0.5rem,0.05rem + 2.27vw,1.5rem);
}
```

Here, it's not about `2/6` (`100% / 6 * 2`), but about a starting value of `2` and an ending value of `6`. That is,
* `0.25rem * 2 = 0.5rem` is the minimum value,
* and `0.25rem * 6 = 1.5rem` is the maximum value.

Between these, `clamp()` will calculate the value responsively based on the screen width and font size, e.g., `0.05rem + 2.27vw`. But the calculated value must be at least `0.5rem` and no more than `1.5rem`.

### Conclusion

So, the `fluid-tailwind` plugin doesn't replace the use of variants. Instead, independent of variants, it calculates a unique value for each screen size (pixel by pixel) using `clamp()` based on the font size and screen width. However, in the `utilityName-x/y` syntax, it forces the value between `x` as the minimum and `y` as the maximum.

> The `clamp()` CSS function clamps a value within a range of values between a defined minimum bound and a maximum bound. The function takes three parameters: a minimum value, a preferred value, and a maximum allowed value. - Source: [`clamp()` CSS function](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
