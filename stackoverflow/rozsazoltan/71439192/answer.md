# Stack Overflow Question 71439192 — Answers

- Question ID: 71439192
- Question title: How to make Tailwind @layer components responsive?
- Question URL: https://stackoverflow.com/questions/71439192/how-to-make-tailwind-layer-components-responsive
- Question author: Gabriel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79836904
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71439192/how-to-make-tailwind-layer-components-responsive/79836904#79836904
- Question author: Gabriel

### Answer Markdown

Although the components layer in TailwindCSS v4 doesn't provide many features by default, if you do need one, the `@variant` directive can be very useful, as it finally allows you to reference previously created variants within CSS (e.g., breakpoints, as mentioned in the question, but also for dark mode, hover, and many others).

Here is an example based on the question in v4:
```css
@import "tailwindcss";

@theme {
  --color-btn-default: #777;
  --color-primary-100: #888;
}

@layer components {
  .my-button {
    font-size: 1rem;
    font-weight: 100;
    line-height: 130%;
    color: var(--color-white);
    background-color: var(--color-btn-default);
    border: solid;
    border-color: var(--color-primary-100);
    border-width: 0.1rem;
    padding-top: 0.5rem;
    border-radius: 6px;
    padding-bottom: 1.5rem;
    text-align: center;

    @variant lg {
      font-size: 1.2rem;
      font-weight: 400;
      line-height: 150%;
      border-width: 0.2rem;
      padding-top: 0.7rem;
      border-radius: 8px;
      padding-bottom: 2.5rem;
      text-align: left;
    }
  }
}
```

This is similar to what [Cory Sheppard mentioned](https://stackoverflow.com/a/71439440/15167500), but you don't need to memorize the breakpoint values or use a special selector, for example in dark mode. Here are some related references:
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [Manual dark mode toggle, but by default it should follow the system scheme](https://stackoverflow.com/a/79830581/15167500)
* [TailwindCSS `@screen` how to use via `@variant`](https://stackoverflow.com/a/79431283/15167500)
