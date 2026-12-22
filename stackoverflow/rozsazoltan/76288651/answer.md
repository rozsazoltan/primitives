# Stack Overflow Question 76288651 — Answers

- Question ID: 76288651
- Question title: How can use @apply directive with TailwindCSS CDN
- Question URL: https://stackoverflow.com/questions/76288651/how-can-use-apply-directive-with-tailwindcss-cdn
- Question author: Chirag Bhardwaj
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79613520
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76288651/how-can-use-apply-directive-with-tailwindcss-cdn/79613520#79613520
- Question author: Chirag Bhardwaj

### Answer Markdown

In both TailwindCSS v3 and v4, the `<style>` tag must include a `type` attribute specifying exactly what it contains. The TailwindCSS CDN script reads and processes all content within `style[type="text/tailwindcss"]` tags, which is what gives meaning to the `@apply` TailwindCSS directive inside them.

Although other answers have already touched on this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style type="text/tailwindcss">
    @layer components {
      .btnhello{
        @apply mx-12 my-12 rounded-xl bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-200 p-10;
      } 
    }
    </style>

    <button type = "button" class ="mx-12 my-12 rounded-xl bg-blue-400 hover:bg-yellow-500 active:bg-yellow-200 p-10">Click me</button>
    <button type="button" class = "btnhello">Click me</button>

<!-- end snippet -->

in your case, this type attribute can also be added to `styles.css`, which hasn't been mentioned yet:

```html
<!-- Not working -->
<link rel="stylesheet" type="text/tailwindcss" href="styles.css" />
```

Unfortunately, assigning a `type` attribute to an external source doesn't work at runtime, but if you fetch the content using JavaScript and inject it into the HTML inside a new `<style>` tag, it does work.

```js
// Working
fetch('./src/styles.css')
  .then(response => response.text())
  .then(css => {
    const style = document.createElement('style');
    style.setAttribute('type', 'text/tailwindcss');
    style.textContent = css;
    document.head.appendChild(style);
  });
```

* [Playground with JS fetch](https://playcode.io/2375502)

**Note**: _In this case, there's no need for the three `@tailwind` directives in TailwindCSS v3, or the `@import "tailwindcss"` in TailwindCSS v4, because the CDN automatically assumes you're using TailwindCSS and adds itself to the final output._
