# Stack Overflow Question 79515937 — Answers

- Question ID: 79515937
- Question title: DaisyUI Custom Theme Not Loading
- Question URL: https://stackoverflow.com/questions/79515937/daisyui-custom-theme-not-loading
- Question author: marcelo.delta
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79516442
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79515937/daisyui-custom-theme-not-loading/79516442#79516442
- Question author: marcelo.delta

### Answer Markdown

You are overriding the default Light theme. However, you are setting it to be `false` by default, which means there is no default theme left. You have two options: either set Light as the default or choose another theme as the default.

Additionally, you can declare the themes used for DaisyUI like this:
```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: light --default, dark --prefersdark;
}
```

Incomplete solutions are when you disable the default Light theme, like this:
* [Your example without default theme: not working](https://play.tailwindcss.com/9xkTRT8aoe?file=css)

### Solution

Declare the themes and do not override the default status of the Light theme, so it remains `true`. (Or assign the default value to at least one other theme.)

```css
@import "tailwindcss";
@plugin "daisyui";
@plugin "daisyui/theme" {
  name: "light";
  default: true; /* here */
  prefersdark: false;
  color-scheme: light;
  --color-base-200: oklch(70% 0.1357 157.76); /* example change */
}
```

* [Example with default theme: **working**](https://play.tailwindcss.com/o768wdr71a?file=css)
