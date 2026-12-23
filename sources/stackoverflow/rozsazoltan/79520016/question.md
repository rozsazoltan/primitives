# Stack Overflow Question 79520016

- Question ID: 79520016
- Title: How to Prevent Tailwind CSS Styles from Overriding Host Page Styles and Vice Versa in a Vite + React Widget?
- URL: https://stackoverflow.com/questions/79520016/how-to-prevent-tailwind-css-styles-from-overriding-host-page-styles-and-vice-ver
- Question author: YOUNESS HASSOUNE
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m working on a project using Vite and React to build a widget that users can integrate into their websites. I’m using Tailwind CSS for styling and injecting the styles into the DOM using the vite-plugin-css-injected-by-js plugin. However, I’m facing issues where my widget styles are overriding the host page styles, and sometimes the host page styles are overriding my widget styles.
Here’s apart of my current Vite configuration:

```
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cssInjectedByJsPlugin({ styleId: 'widget-styles' }),
  ],
});
```
And here’s my index.css file:


```
@import 'tailwindcss' important;

@layer base {
  *,
  ::after,
  ::before,
  ::backdrop,
  ::file-selector-button {
    border-color: var(--color-gray-200, currentColor);
  }
}

@layer utilities {
  /* Chrome, Safari and Opera */
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }

  .no-scrollbar {
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none; /* Firefox */
  }
}
```

Questions:
1-How can I ensure that my widget’s Tailwind CSS styles do not override the host page styles?

2-How can I prevent the host page styles from overriding my widget’s styles?

Are there any best practices or Vite/Tailwind configurations I can use to isolate my widget’s styles effectively?




I’ve used the cssInjectedByJsPlugin to inject styles with a unique styleId.

I’ve added @import 'tailwindcss' important; to my index.css to increase specificity.     
