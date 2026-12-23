# Stack Overflow Question 79889680

- Question ID: 79889680
- Title: How to handle @source for a React UI Library in production?
- URL: https://stackoverflow.com/questions/79889680/how-to-handle-source-for-a-react-ui-library-in-production
- Question author: brainlesslukas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am currently building a custom React UI library (monorepo structure) using **Tailwind CSS v4**.

During development with Storybook, my styles only render correctly if I explicitly point to the source files using the `@source` directive in my CSS entry point:

```
/* index.css */
@import "tailwindcss";
@import "@nuvra-ui/theme/styles.css";

/* This works in Storybook, but feels wrong for production */
@source "../../../packages/react/src/**/*.{js,ts,jsx,tsx}";
```

**The Issue:** 

When I publish the library, the end-user won't have my local source folder structure. If I remove the `@source` line, the Tailwind styles are not generated because Tailwind doesn't know which classes to "extract" from my pre-compiled components.

**My Goal:** 

I want users of `@nuvra-ui` to be able to use the library without having to manually add my library's `node_modules` path to their own Tailwind config/CSS.

**Question:** 

What is the best practice for a UI library to ensure styles are bundled or detectable by the consumer's Tailwind compiler?
