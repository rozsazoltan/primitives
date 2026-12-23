# Stack Overflow Question 79653208 — Answers

- Question ID: 79653208
- Question title: How do I exclude parts of html when building with Vite
- Question URL: https://stackoverflow.com/questions/79653208/how-do-i-exclude-parts-of-html-when-building-with-vite
- Question author: Aaron Balthaser
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79653218
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79653208/how-do-i-exclude-parts-of-html-when-building-with-vite/79653218#79653218
- Question author: Aaron Balthaser

### Answer Markdown

I would simply do it with a Vite plugin.

* [Vite Specific Hooks: `transformIndexHtml`](https://vite.dev/guide/api-plugin#transformindexhtml) - Vite Docs

**vite.config.js**
```js
// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'html-exclude-plugin',
      transformIndexHtml(html, ctx) {
        // only removes the specified HTML when not detect dev server
        if (!ctx || !ctx.server) {
          return html.replace(
            /<!--\s*EXCLUDE_START\s*-->[\s\S]*?<!--\s*EXCLUDE_END\s*-->/g,
            ''
          );
        }
        return html;
      },
    },
  ],
});

```
