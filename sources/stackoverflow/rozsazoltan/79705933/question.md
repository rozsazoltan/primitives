# Stack Overflow Question 79705933

- Question ID: 79705933
- Title: Should I use `@theme` or `@theme inline`?
- URL: https://stackoverflow.com/questions/79705933/should-i-use-theme-or-theme-inline
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In some guides, they use `@theme`, while in others, they use `@theme inline`. If I stick to the `@theme inline` written [by Next.js](https://github.com/vercel/next.js/blob/canary/packages/create-next-app/templates/app-tw/ts/app/globals.css#L8-L13), the dark mode override mentioned in several answers here does not work:

* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-css -->

    :root {
      --primaryLight: oklch(51.1% 0.262 276.966);
      --primaryDark: oklch(43.8% 0.218 303.724);
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @theme inline {
      --color-background: oklch(80.9% 0.105 251.813);
      --color-foreground: var(--primaryLight);
      --font-sans: var(--font-geist-sans);
      --font-mono: var(--font-geist-mono);
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-background: oklch(74% 0.238 322.16);
          --color-foreground: var(--primaryDark);
        }
      }
    }
    </style>

    <button class="w-100 h-12 bg-sky-200 text-sky-800">Click Here</button>
    <div class="w-100 h-12 bg-purple-200 dark:bg-purple-900 dark:text-white">
      Example with variant (working)
    </div>
    <div class="w-100 h-12 bg-background text-foreground">
      Example with background and foreground (not working)
    </div>

<!-- end snippet -->

In the example, I declared two colors.
* One with a fixed color code, which I later overrode in the recommended way with another fixed color.
* The other was declared using a CSS variable, which I would also override later with another CSS variable.

Neither works. In contrast, the dark mode toggle works well because the original TailwindCSS colors change properly with the `dark:` variant.

The only difference compared to the linked SO answer is that I am using `@theme inline` based on [Next.js's recommendation](https://github.com/vercel/next.js/blob/canary/packages/create-next-app/templates/app-tw/ts/app/globals.css#L8-L13). How should I properly use `@theme inline` so that it works in dark mode as well?
