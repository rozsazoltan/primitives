# Stack Overflow Question 79402980 — Answers

- Question ID: 79402980
- Question title: Separate color and background-color custom utility in Tailwind v4
- Question URL: https://stackoverflow.com/questions/79402980/separate-color-and-background-color-custom-utility-in-tailwind-v4
- Question author: David
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79403230
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79402980/separate-color-and-background-color-custom-utility-in-tailwind-v4/79403230#79403230
- Question author: David

### Answer Markdown

In my opinion, this is a bad practice. The point of using colors is to make it clear what they represent at a glance. Now, for a developer who you're sharing your code with, does `bg-card` mean white or black? Whereas `bg-black text-white` clearly indicates that this component has a black background and white text color.

However, if you insist, you can declare two variables in the `@theme` configuration and reuse them in two separate CSS classes.

But I'm not sure how much TailwindCSS should be involved in this at all. It might be enough to just declare your variables in the `@layer base { :root }` section. Or, you could simply declare them in the two native classes you're creating.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    @theme {
      --text-color-card: #FFF;
      --background-color-card: #000;
    }

    .text-card {
      color: var(--text-color-card);
    }
    .bg-card {
      background-color: var(--bg-color-card);
    }
    </style>

    <div class="text-card bg-card p-4">
      <p>This is a div with custom text and background colors using Tailwind CSS.</p>
    </div>

<!-- end snippet -->

Or if you definitely don't want to use colors to label them, a common practice is to use terms like `primary` and `secondary` or something similar. This way, you can declare two colors that can be used either for `bg` or `text`:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    @theme {
      --color-primary: #FFF;
      --color-secondary: #000;
    }

    .text-card {
      @apply text-primary;
    }
    .bg-card {
      @apply bg-secondary;
    }
    </style>

    <div class="text-card bg-card p-4">
      <p>This is a div with custom text and background colors using Tailwind CSS.</p>
    </div>

<!-- end snippet -->

And since both of your settings are related to `card`, I wouldn't separate them.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    @theme {
      --color-primary: #FFF;
      --color-secondary: #000;
    }

    .card {
      @apply text-primary bg-secondary;
    }
    </style>

    <div class="card p-4">
      <p>This is a div with custom text and background colors using Tailwind CSS.</p>
    </div>

<!-- end snippet -->
