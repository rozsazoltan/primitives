# Stack Overflow Question 79656981

- Question ID: 79656981
- Title: Combining multiple utilities to avoid code duplication; attaching a prefix to --value due to utility name shortening
- URL: https://stackoverflow.com/questions/79656981/combining-multiple-utilities-to-avoid-code-duplication-attaching-a-prefix-to
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I thought I'd expand the set of default available transition utilities and declare my own. With just one, it's not much of an issue, but after 2-3, I notice quite significant code duplication.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility transition-underline-offset {
      transition-property: text-underline-offset;
      transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
      transition-duration: var(--tw-duration, var(--default-transition-duration));
    }

    @utility transition-decoration-color {
      transition-property: text-decoration-color;
      transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
      transition-duration: var(--tw-duration, var(--default-transition-duration));
    }

    @utility transition-link {
      transition-property: color, opacity, text-underline-offset, text-decoration-color;
      transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
      transition-duration: var(--tw-duration, var(--default-transition-duration));
    }
    </style>

    <div class="
      underline underline-offset-2 hover:underline-offset-8
      transition-underline-offset
    ">
      Hello World with text-underline-offset
    </div>

    <div class="
      underline decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-decoration-color
    ">
      Hello World with text-decoration-color
    </div>

    <div class="
      opacity-50 hover:opacity-100 hover:text-pink-500 underline underline-offset-2 hover:underline-offset-8 decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-link
    ">
      Hello World with link
    </div>

<!-- end snippet -->

I thought about creating a `transition-*` utility where the utility name defines the content, but then, for example, I can no longer declare "link", and for the other two, the utility name becomes longer.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility transition-* {
      transition-property: --value('text-underline-offset', 'text-decoration-color');
      transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
      transition-duration: var(--tw-duration, var(--default-transition-duration));
    }

    @utility transition-link {
      transition-property: color, opacity, text-underline-offset, text-decoration-color;
      transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
      transition-duration: var(--tw-duration, var(--default-transition-duration));
    }
    </style>

    <div class="
      underline underline-offset-2 hover:underline-offset-8
      transition-text-underline-offset
    ">
      Hello World with text-underline-offset (should use transition-text-underline-offset instead of transition-underline-offset)
    </div>

    <div class="
      underline decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-text-decoration-color
    ">
      Hello World with text-decoration-color (should use transition-text-decoration-color instead of transition-decoration-color)
    </div>

    <div class="
      opacity-50 hover:opacity-100 hover:text-pink-500 underline underline-offset-2 hover:underline-offset-8 decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-link
    ">
      Hello World with link (in this case, I had to declare the link twice redundantly)
    </div>

<!-- end snippet -->

How could I declare all three cases in a single utility, while keeping the class name logically short (so that the first two cases don't unnecessarily include the `text-` prefix)?
