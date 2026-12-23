# Stack Overflow Question 79763562

- Question ID: 79763562
- Title: Tailwind @container query behavior
- URL: https://stackoverflow.com/questions/79763562/tailwind-container-query-behavior
- Question author: Damian
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a local setup of Tailwind v4.1 the below header **occupies the whole screen** on mobile viewports, with container queries

```html
  <div id="app" class="@container">
    <div class="wrapper w-full">
      <header class="fixed z-50 @4xl:top-10 @4xl:start-1/10 @4xl:min-w-0 @4xl:w-8/10 @3xs:min-w-full @3xs:top-5 @3xs:px-4">
        <nav class="flex w-full">
        </nav>
      </header>
    </div>
  </div>
```

while this header **doesn't occupy the full width of the screen** in mobile viewports
```html
  <div id="app">
    <div class="wrapper w-full">
      <header class="fixed z-50 4xl:top-10 4xl:start-1/10 4xl:min-w-0 4xl:w-8/10 3xs:min-w-full 3xs:top-5 3xs:px-4">
        <nav class="flex w-full">
        </nav>
      </header>
    </div>
  </div>
```

Below a screenshot of the `<header>` element in 412px viewport with :focus-visible on Chrome devtools:
[![header without @container in 412px viewport][1]][1]


  [1]: https://i.sstatic.net/GBbg95QE.png


my main & only style.css is:
```css
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

I've also tried `.sm:max-4xl:w-full` in the place of `.3xs:min-w-full` and it doesn't work either.

Is the use of `@container` mandatory in Tailwind CSS?
