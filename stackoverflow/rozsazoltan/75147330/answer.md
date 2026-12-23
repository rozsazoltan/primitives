# Stack Overflow Question 75147330 — Answers

- Question ID: 75147330
- Question title: How to use custom CSS colors in my tailwind preset?
- Question URL: https://stackoverflow.com/questions/75147330/how-to-use-custom-css-colors-in-my-tailwind-preset
- Question author: Louis Emard
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79838937
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75147330/how-to-use-custom-css-colors-in-my-tailwind-preset/79838937#79838937
- Question author: Louis Emard

### Answer Markdown

### TailwindCSS v4

In TailwindCSS v4, the former JS-based configuration has been replaced with a CSS-first configuration model. This means we no longer use `tailwind.config.js`. Instead, all configuration is done directly in CSS using custom TailwindCSS directives.

The `element-base` color mentioned in the question can therefore be declared and overridden across multiple "themes" as follows:

```css
@import "tailwindcss";

@theme {
  --color-element-base: rgb(255, 255, 255);
}

@layer theme {
  #bright-theme {
    --color-element-base: rgb(0, 0, 0);
  }
}
```
```html
<div class="bg-element-base">White</div>
<div class="bg-element-base" id="bright-theme">Black</div>
```

**Note**: _Yes, as you may have noticed, in v4 you no longer need to worry about the alpha value, because opacities are calculated using special CSS functions._

**Note**: _I don't recommend binding the theme to an ID, but I used it in the example because of the question._

You can also declare a custom variant for themes using `@custom-variant`. After that, if you need to reference more complex theme declarations in multiple places, you don't have to repeat yourself - you can simply use `@variant` to reference the previously created selector.

```css
@import "tailwindcss";

@custom-variant bright (&:where([data-theme=bright], [data-theme=bright] *));

@theme {
  --color-element-base: rgb(255, 255, 255);
}

@layer theme {
  :root, :host {
    @variant bright {
      --color-element-base: rgb(0, 0, 0);
    }
  }
}
```
```html
<div class="bg-element-base">White</div>
<div class="bg-element-base" data-theme="bright">Black</div>
```

References:
* [**How to use custom color themes in TailwindCSS v4**](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
