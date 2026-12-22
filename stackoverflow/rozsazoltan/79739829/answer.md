# Stack Overflow Question 79739829 — Answers

- Question ID: 79739829
- Question title: How can I safely introduce the use of `light-dark()` without increasing the minimum browser version requirement?
- Question URL: https://stackoverflow.com/questions/79739829/how-can-i-safely-introduce-the-use-of-light-dark-without-increasing-the-mini
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79739830
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79739829/how-can-i-safely-introduce-the-use-of-light-dark-without-increasing-the-mini/79739830#79739830
- Question author: rozsazoltan

### Answer Markdown

By ignoring LightningCSS's built-in polyfill, the solution can be implemented manually using `--tw-light` and `--tw-dark` variables. For each variable value not currently in use, assign the `empty` value for `color-scheme`; the variable that is active should be set to an `initial` value so that its fallback color is ultimately applied as the `primary` color. This approach requires using `@variant dark` along with a custom `@custom-variant dark` manual override.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @theme inline {
      --color-primary: var(--tw-light, #da373d) var(--tw-dark, #fd96b0);
    }

    * {
      color-scheme: light;
      --tw-light: initial;
      --tw-dark: ;
      
      @variant dark {
        color-scheme: dark;
        --tw-light: ;
        --tw-dark: initial;
      }
    }
    </style>

    <h1 class="m-4 text-primary text-3xl font-bold underline text-clifford">
      Hello world!
    </h1>

    <button class="m-4 px-4 py-2 bg-sky-700 hover:bg-sky-950 text-sky-50 rounded-md cursor-pointer">Toggle Light/Dark</button>

<!-- end snippet -->

**Note**: Since `@theme` ships the given value into a global variable, the value cannot be a variable itself; otherwise, CSS cannot properly track the fallback values. Therefore, you should always use `@theme inline`. [`@theme inline`](https://stackoverflow.com/a/79705934/15167500) does not embed the values into a global variable. However, it isn't necessary, since later on we don't want to override the color for other themes, as each theme can be declared locally in a single line.

Required minimum browser versions:

|Tailwind CSS v4|with `var(--tw-light, ...) var(--tw-dark, ...)`||
|---|---|---|
|Chrome 111|Chrome 111|(=)|
|Safari 16.4|Safari 16.4|(=)|
|Firefox 128|Firefox 128|(=)|

The advantage of `light-dark()` is that it would work without a custom dark declaration, relying solely on the proper `color-scheme` setting. However, to maintain the minimum browser version, this must be implemented manually using CSS variables.
