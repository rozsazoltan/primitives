# Stack Overflow Question 79422451 — Answers

- Question ID: 79422451
- Question title: How to change Tailwind's color format?
- Question URL: https://stackoverflow.com/questions/79422451/how-to-change-tailwinds-color-format
- Question author: moonstar-x
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79422817
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79422451/how-to-change-tailwinds-color-format/79422817#79422817
- Question author: moonstar-x

### Answer Markdown

### TailwindCSS v3 with legacy JavaScript-based configuration

First, the color is defined in the `@layer base { :root { ... } }`, so TailwindCSS will automatically add the dynamic opacity variable when you use the variable in the JS configuration, where you need to pass the definition as a string.

* [Using CSS variables](https://v3.tailwindcss.com/docs/customizing-colors#using-css-variables) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            rgbaexample: 'rgba(var(--color-rgbaexample))',
            hslexample: 'hsl(var(--color-hslexample))',
          }
        }
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style type="text/tailwindcss">
    @layer base {
      :root {
        --color-rgbaexample: 100, 200, 300;
        --color-hslexample: 333deg 100% 73%;
      }
    }
    </style>

    <div class="text-rgbaexample">rgba() example</div>
    <div class="text-hslexample">hsl() example</div>

    <div class="text-rgbaexample/50">rgba() .50 opacity with /50 syntax</div>
    <div class="text-hslexample/50">hsl() .50 opacity with /50 syntax</div>

<!-- end snippet -->

You can also store the color directly in the JS file, like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            rgbaexample: 'rgba(100, 200, 300)',
            hslexample: 'hsl(333deg 100% 73%)',
          }
        }
      },
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="text-rgbaexample">rgba() example</div>
    <div class="text-hslexample">hsl() example</div>

    <div class="text-rgbaexample/50">rgba() .50 opacity with /50 syntax</div>
    <div class="text-hslexample/50">hsl() .50 opacity with /50 syntax</div>

<!-- end snippet -->

Generated native CSS:
```css
.text-rgbaexample {
  --tw-text-opacity: 1;
  color: rgba(100, 200, 300, var(--tw-text-opacity, 1));
}
.text-hslexample {
  --tw-text-opacity: 1;
  color: hsl(333deg 100% 73% / var(--tw-text-opacity, 1));
}
```

### TailwindCSS v4 with CSS-first configuration

The JS configuration has been removed from the process, so now directly declaring the color within `@theme` will automatically generate the necessary classes for you.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-rgbaexample: rgba(100, 200, 300, 1);
      --color-hslexample: hsl(333deg 100% 73% / 1);
    }
    </style>

    <div class="text-rgbaexample">rgba() example</div>
    <div class="text-hslexample">hsl() example</div>

    <div class="text-rgbaexample/50">rgba() .50 opacity with /50 syntax</div>
    <div class="text-hslexample/50">hsl() .50 opacity with /50 syntax</div>

<!-- end snippet -->
