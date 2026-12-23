# Stack Overflow Question 79422451

- Question ID: 79422451
- Title: How to change Tailwind's color format?
- URL: https://stackoverflow.com/questions/79422451/how-to-change-tailwinds-color-format
- Question author: moonstar-x
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Let's assume the following `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        black: '#000000'
      }
    }
  }
};
```

When compiling my app, Tailwind generates the following class for whatever color utility used in the project:

```css
.bg-black {
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}
```

This works on newer browsers, but I'm stuck with a strange requirement where I have to support older browsers (from like 2015), and this notation wasn't supported back then.

Is there a way to tell Tailwind to generate colors as `rbga` instead?

Maybe something like:

```css
.bg-black {
  --tw-bg-opacity: 1;
  background-color: rgba(0, 0, 0, var(--tw-bg-opacity, 1));
}
```
