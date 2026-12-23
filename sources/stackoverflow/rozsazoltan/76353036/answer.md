# Stack Overflow Question 76353036 — Answers

- Question ID: 76353036
- Question title: Trouble with Dynamic Color in Tailwind Component
- Question URL: https://stackoverflow.com/questions/76353036/trouble-with-dynamic-color-in-tailwind-component
- Question author: Wamz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79745129
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76353036/trouble-with-dynamic-color-in-tailwind-component/79745129#79745129
- Question author: Wamz

### Answer Markdown

What [Wongjn wrote back in v3 is still completely relevant](https://stackoverflow.com/a/76353115/15167500). With the introduction of the new CSS-first configuration in v4, the way safelisting is handled has changed, so I'll leave this here for you to stay informed about the updates:

### Safelist

* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500)

Specifically, the patterns in his answer can be written like this in v4:
```css
@import "tailwindcss";

@source inline "text-{red,green,blue}-700";
@source inline "bg-{red,green,blue}-300";
```

And by combining bg, text and hover: variant from 50 to 950, the example would look like this:

```css
@import "tailwindcss";

@source inline "{hover:,}{text,bg}-{red,green,blue}-{50,{100..900..100},950}";
```

### Static theme variables

In addition to all this, a so-called static theme declaration option has been introduced. It doesn't generate the utilities themselves but places the corresponding variables into the generated CSS, making it easier to use those variables more dynamically even without utilities:

* [Generating all CSS variables with `@theme static { ... }`](https://tailwindcss.com/docs/theme#generating-all-css-variables)
* [Custom colors are not working as expected, despite the CSS-first declaration](https://stackoverflow.com/a/79695235/15167500)

```css
@import "tailwindcss";

@theme static {
  --color-primary: var(--color-red-500);
  --color-secondary: var(--color-blue-500);
}
```

Now, if you haven't used the primary color in any form - for example, neither `bg-primary` nor `text-primary` nor in any other way - then originally `var(--color-primary)` would not be included in the generated CSS by `@theme { ... }`. However, due to the `@theme static { ... }` static import, it still gets included.

```js
import React from "react";

type ExampleProps = {
  type: "primary" | "secondary";
};

export default function Example({ type }: ExampleProps) {
  return (
    <p style={{ color: `var(--color-${type})` }}>
      This text uses {type} color
    </p>
  );
}
```
```html
<Example type="primary" />
<Example type="secondary" />
```

**Important**: `text-${type}` class name is still **invalid**! Keep in mind that the examples use CSS variables, which work independently of TailwindCSS.
