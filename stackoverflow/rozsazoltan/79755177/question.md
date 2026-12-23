# Stack Overflow Question 79755177

- Question ID: 79755177
- Title: How do you overwrite DaisyUI component's style in a CSS file
- URL: https://stackoverflow.com/questions/79755177/how-do-you-overwrite-daisyui-components-style-in-a-css-file
- Question author: hubvill
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I would like to overwrite some of DaisyUI components using CSS. For example, I would like to overwrite the `.input font-size`. Inside my `components.css` file I put the CSS styles but they are add first then DaisyUI styles overwrite them. I tried putting the styles in the `utilities.css`. This overwrites DaisyUI styles however I can no longer use the utility class `text-2xl` in HTML.

**components.css**
```css
@layer components {
  .input {
	font-size: 20px;
  }
}
```

```css
@import "tailwindcss/theme";
@import "./tailwind/tailwind-theme.css";

@import "tailwindcss/preflight";

@import "./tailwind/custom/base.css";
@plugin "daisyui" {
  styled: true;
  themes: light --default;
}

@import "./tailwind/custom/components/components.css";

@import "tailwindcss/utilities";
@import "./tailwind/custom/utilities.css";
```
