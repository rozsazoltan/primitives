# Stack Overflow Question 79386725

- Question ID: 79386725
- Title: How `@variant dark` can be combined with `@theme` in a CSS-first configuration to override dark mode colors
- URL: https://stackoverflow.com/questions/79386725/how-variant-dark-can-be-combined-with-theme-in-a-css-first-configuration-t
- Question author: Jaime02
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

TailwindCSS v4 has changed significantly the light/dark theme design due to the removal of `tailwind.config.js` file. 
In TailwindCSS v3 this is how I changed the custom CSS properties depending on the theme:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 4%;
    --foreground: 0 0% 98%;
  }
  .dark {
    --background: 0 0% 98%;
    --foreground: 0 0% 4%;
  }
}
```

However, in TailwindCSS v4, the `@theme`, `@variant` and `@custom-variant` keywords have been introduced.
I have read the docs and tried to use them for getting the same result, for example: **(This does NOT work)**
```css
@import "tailwindcss";
@import "@fontsource-variable/montserrat";

@theme {
  --color-foreground: 0 0% 8%;
  --color-background: 0 0% 98%;
}

@custom-variant dark (&:where(.dark, .dark *));

@variant dark {
  @theme {
    --color-foreground: 0 0% 98%;
    --color-background: 0 0% 3.9%;
  }
}
```

Which is the correct way of doing this in TailwindCSS v4?

[Adding custom variants docs][1]


  [1]: https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants
