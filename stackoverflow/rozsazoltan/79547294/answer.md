# Stack Overflow Question 79547294 — Answers

- Question ID: 79547294
- Question title: hsl(var(--color-name)) not working; how to convert oklch to hsl?
- Question URL: https://stackoverflow.com/questions/79547294/hslvar-color-name-not-working-how-to-convert-oklch-to-hsl
- Question author: isnintendo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79547757
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79547294/hslvar-color-name-not-working-how-to-convert-oklch-to-hsl/79547757#79547757
- Question author: isnintendo

### Answer Markdown

You're trying to declare `oklch()` colors in `hsl()` (by the way, `oklch(var(--variable))` wouldn't work either). You can't pass an already declared color to a new color declaration.

That's an impossible mission. You need to use `color-mix()` if you want to convert them.

```css
/* convert color */
color-mix(in hsl, var(--background) 100%, transparent)

/* convert color with TailwindCSS' alpha value */
color-mix(in hsl, var(--background) calc(100% * <alpha-value>), transparent)
```

* [`color-mix()`: takes two <color> values and returns the result of mixing them](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix) - MDN Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --background: oklch(1 0.37 29.23);
      --foreground: oklch(0.89 0.0691 52.94);
    }

    div {
      display: inline-block;
      width: 32px;
      height: 32px;
      border: 2px solid #000;
    }

    /* working: oklch */
    .example {
      background: var(--background);
      color: var(--foreground);
    }

    /* NOT working: oklch to oklch */
    .example-oklch {
      background: oklch(var(--background));
      color: oklch(var(--foreground));
    }

    /* NOT working: oklch to hsl */
    .example-hsl {
      background: hsl(var(--background));
      color: hsl(var(--foreground));
    }

    /* working: colormix to hsl */
    .example-colormix-to-hsl {
      background: color-mix(in hsl, var(--background) 100%, transparent);
      color: color-mix(in hsl, var(--foreground) 100%, transparent);
    }

<!-- language: lang-html -->

    <div class="example">A</div>
    <div class="example-oklch">A</div>
    <div class="example-hsl">A</div>
    <div class="example-oklch">A</div>
    <div class="example-colormix-to-hsl">A</div>

<!-- end snippet -->

### TailwindCSS v3

With TailwindCSS v3, if you only use the variables natively, the alpha-value that ensures transparency cannot take effect.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            background: "var(--background)",
            foreground: "var(--foreground)",
          }
        }
      }
    }


<!-- language: lang-css -->

    :root {
      --background: oklch(1 0.37 29.23);
      --foreground: oklch(0.89 0.0691 52.94);
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="bg-background text-foreground h-10 w-10 border-2 border-black inline-block">A</div>
    <div class="bg-background/50 text-foreground/50 h-10 w-10 border-2 border-black inline-block">A</div>

<!-- end snippet -->

That's why a color declaration like this is needed:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            background: "color-mix(in hsl, var(--background) calc(100% * <alpha-value>), transparent)",
            foreground: "color-mix(in hsl, var(--foreground) calc(100% * <alpha-value>), transparent)",
          }
        }
      }
    }

<!-- language: lang-css -->

    :root {
      --background: oklch(1 0.37 29.23);
      --foreground: oklch(0.89 0.0691 52.94);
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="bg-background text-foreground h-10 w-10 border-2 border-black inline-block">A</div>
    <div class="bg-background/50 text-foreground/50 h-10 w-10 border-2 border-black inline-block">A</div>

<!-- end snippet -->

### TailwindCSS v4

As you may have seen, `color-mix()` is part of the 2023 baseline, which is still relatively new. Browser support for CSS v3 is broader, which is why it's not used by default. However, TailwindCSS v4 aligns with this direction to provide long-term access to many new and useful features.

* [Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs
* [Simplified variable colors](https://v3.tailwindcss.com/docs/v4-beta#simplified-variable-colors) - TailwindCSS v4 Beta
* [Referencing in CSS](https://tailwindcss.com/docs/colors#referencing-in-css) - TailwindCSS v4 Docs
* [`--alpha()` function](https://tailwindcss.com/docs/functions-and-directives#alpha-function) - TailwindCSS v4 Docs

That's why the CSS-first configuration in v4 no longer requires manual conversion—it handles it automatically:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --primary: oklch(1 0.37 29.23);
      --secondary: hsl(23.13 100% 85%);
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary: var(--primary); /* oklch and working */
      --color-secondary: var(--secondary); /* hsl and working*/
    }
    </style>

    <div class="bg-primary text-secondary h-10 w-10 border-2 border-black inline-block">A</div>
    <div class="bg-primary/50 text-secondary/50 h-10 w-10 border-2 border-black inline-block">A</div>

<!-- end snippet -->

**Note**: _And this is the point where I'd mention that naming colors based on their usage location doesn't seem logical to me. For example, using a color named `--background` for a border or text color would feel inconsistent since that's not its intended purpose. I believe it's better to name colors based on their actual hue, like "orange"; or use a more neutral naming convention such as "primary", "secondary", etc._
