# Stack Overflow Question 79505523 — Answers

- Question ID: 79505523
- Question title: NextJS not applying tailwind 4.0
- Question URL: https://stackoverflow.com/questions/79505523/nextjs-not-applying-tailwind-4-0
- Question author: sahatwatz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79505706
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79505523/nextjs-not-applying-tailwind-4-0/79505706#79505706
- Question author: sahatwatz

### Answer Markdown

You made the default style in global.css too strong. From TailwindCSS v4, it places its own styles under layers and assigns different levels of specificity to them. Put the default style under `@layer base` like this:

```css
@layer base {
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: Arial, Helvetica, sans-serif;
  }
}
```

### Example

I simplified your CSS code a bit to illustrate the difference between using `@layer` and not using it.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer base {
      h1 {
        color: #171717;
      }
    }
    </style>

    <h1 class="text-blue-500">
      text-blue-500 is stronger
    </h1>

<!-- end snippet -->

Without `@layer base`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    h1 {
      color: #171717;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <h1 class="text-blue-500">
      text-blue-500 is not stronger<br>
      Tailwind CSS rules will not be stronger than rules outside their own @layer
    </h1>

<!-- end snippet -->
