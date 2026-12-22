# Stack Overflow Question 79525926

- Question ID: 79525926
- Title: How to log theme values in a Next.js app using TailwindCSS 4?
- URL: https://stackoverflow.com/questions/79525926/how-to-log-theme-values-in-a-next-js-app-using-tailwindcss-4
- Question author: GʀᴜᴍᴘʏCᴀᴛ
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When using TailwindCSS 3 in a Next.js app you could console log the theme in *layout.tsx* when you were implementing a *tailwind.config.ts*:

```
import resolveConfig from 'tailwindcss/resolveConfig';
import tailwindConfig from '../../tailwind.config';

const { theme } = resolveConfig(tailwindConfig);
console.log({ theme });
```

Since TailwindCSS v4 is going away from the config and using a CSS-first approach and `tailwindcss/resolveConfig` doesn't seem to be present how could someone in *layout.tsx* `console.log` their theme?

## Research

Nothing found when reading through:

- [Adding custom styles](https://tailwindcss.com/docs/adding-custom-styles)
- [Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files)
- [Functions and directives](https://tailwindcss.com/docs/functions-and-directives)
