# Stack Overflow Question 71439192

- Question ID: 71439192
- Title: How to make Tailwind @layer components responsive?
- URL: https://stackoverflow.com/questions/71439192/how-to-make-tailwind-layer-components-responsive
- Question author: Gabriel
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How do I specify the desktop version of a TailwindCSS `@layer` component class in a div? Below doesn't seem to work, it shows mobile version independent of breakpoint in Chrome:

```html
<button type="button" class="my-button md:my-button-desktop">Click here</button>
```

**main.scss**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .my-button {
    font-size: 1rem;
    font-weight: 100;
    line-height: 130%;
    color: theme("colors.white");
    background-color: theme("colors.btnDefault");
    border:solid;
    border-color: theme("colors.primaryColor100");
    border-width: 0.1rem;
    padding-top: 0.5rem;
    border-radius: 6px;
    padding-bottom: 1.5rem;
    text-align: center;
  }
  .my-button-desktop {
    font-size: 1.2rem;
    font-weight: 400;
    line-height: 150%;
    color: theme("colors.white");
    background-color: theme("colors.btnDefault");
    border:solid;
    border-color: theme("colors.primaryColor100");
    border-width: 0.2rem;
    padding-top: 0.7rem;
    border-radius: 8px;
    padding-bottom: 2.5rem;
    text-align: left;
  }
}
```
