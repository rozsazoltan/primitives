# Stack Overflow Question 79499818 — Answers

- Question ID: 79499818
- Question title: How to use custom color themes in TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79499818/how-to-use-custom-color-themes-in-tailwindcss-v4
- Question author: 卢佳楠
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79499827
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79499818/how-to-use-custom-color-themes-in-tailwindcss-v4/79499827#79499827
- Question author: 卢佳楠

### Answer Markdown

Starting from TailwindCSS v4, the CSS-first configuration is preferred, meaning the `init` process and the `tailwind.config.js` file have been removed.

* [What's breaking changes from TailwindCSS v4](https://stackoverflow.com/a/79383884/15167500)
* [New CSS-first configuration from TailwindCSS v4](https://stackoverflow.com/a/79383770/15167500)
* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500)
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)

### Customize theme with CSS-first directives

In a CSS-first configuration, several directives are available. For theme customization, you can primarily use the `@theme` directive:

```css
@import "tailwindcss";

@theme {
  --font-display: "Satoshi", "sans-serif";
  --breakpoint-3xl: 120rem;
  --color-avocado-100: oklch(0.99 0 0);
  --color-avocado-200: oklch(0.98 0.04 113.22);
  --color-avocado-300: oklch(0.94 0.11 115.03);
  --color-avocado-400: oklch(0.92 0.19 114.08);
  --color-avocado-500: oklch(0.84 0.18 117.33);
  --color-avocado-600: oklch(0.53 0.12 118.34);
  --ease-fluid: cubic-bezier(0.3, 0, 0, 1);
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  /* ... */
}
```

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive)

> Theme variables are defined in namespaces and each namespace corresponds to one or more utility class or variant APIs.

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces)
* [Default theme variable reference](https://tailwindcss.com/docs/theme#default-theme-variable-reference)

It's worth knowing that `@theme` also tells the Tailwind CSS compiler which utilities to make available. Colors and other theme variables declared there automatically become available through the corresponding utility classes, such as `bg-*`, `text-*`, and `border-*`, when using the appropriate naming conventions.

You don't have to declare every color in `@theme`, especially if you don't intend to use it directly as a utility like `bg-mycustomcolor` and only need it as a reference for a semantic utility like `bg-primary`. You can read more about this behavior in another question:

* [How to combine dynamic color themes with dark mode in Tailwind CSS v4 using CSS variables?](https://stackoverflow.com/q/80008879/15167500)

### Set dark directive with CSS-first

Starting from v4, a new `@custom-variant` directive is introduced, allowing you to customize the behavior of `dark:` or create your own custom variants, such as `coffee:`.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive)
* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    /* changed the behavior of dark: (default: based on prefers-color-scheme) to work based on the presence of the .dark parent class */
    @custom-variant dark (&:where(.dark, .dark *));

    @theme {
      --color-pink: #eb6bd8;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-pink: #8e0d7a;
        }
      }
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="w-50 h-12 bg-purple-200 dark:bg-purple-900 dark:text-white">
      Lorem Ipsum
    </div>

<!-- end snippet -->

Additionally, without JS, it's possible to detect whether the system prefers light or dark mode by default, and integrate this into the `dark:` variant behavior. For this, your light/dark toggle needs to support three states: system/light/dark. You'll also need an extra `.system` class, but the `dark:` variant can work the same way with both `.system` and `.dark` classes:

* [Manual dark mode toggle, but by default it should follow the system scheme](https://stackoverflow.com/q/79830580/15167500)

### How to declare dark or more themes in TailwindCSS v4

Following the dark example, an unlimited number of variants and themes can be declared.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('#toggle-dark').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      document.documentElement.classList.remove('coffee');
    });

    document.querySelector('#toggle-coffee').addEventListener('click', () => {
      document.documentElement.classList.toggle('coffee');
      document.documentElement.classList.remove('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant coffee (&:where(.coffee, .coffee *));

    @theme {
      --color-pink: #eb6bd8;
      --color-tsunami: #77b4ea;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-pink: #8e0d7a;
          --color-tsunami: #0d84ec;
        }
        @variant coffee {
          --color-pink: #a67ca8;
          --color-tsunami: #b57913;
        }
      }
    }
    </style>

    <div class="mb-4">
      <button id="toggle-dark" class="px-4 py-2 bg-sky-600 hover:bg-sky-950 text-white cursor-pointer rounded-lg">Toggle Dark</button>
      <button id="toggle-coffee" class="px-4 py-2 bg-amber-600 hover:bg-amber-950 text-white  cursor-pointer rounded-lg">Toggle Coffee</button>
    </div>

    <button class="size-20 bg-pink dark:text-white coffee:text-amber-50">Hello World</button>
    <div class="w-50 h-12 bg-tsunami dark:text-white coffee:text-orange-200">
      Lorem Ipsum
    </div>

<!-- end snippet -->

References:

* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [How `@variant dark` can be combined with `@theme` in a CSS-first configuration to override dark mode colors](https://stackoverflow.com/a/79386856/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [How can I safely introduce the use of `light-dark()` without increasing the minimum browser version requirement?](https://stackoverflow.com/q/79739829/15167500)
* [TailwindCSS: How to do a light mode only modification?](https://stackoverflow.com/a/79434267/15167500)
* [How to disable dark mode in TailwindCSS 4](https://stackoverflow.com/a/79478827/15167500)

## Answer 2 of 3

- Answer ID: 79740843
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79499818/how-to-use-custom-color-themes-in-tailwindcss-v4/79740843#79740843
- Question author: 卢佳楠

### Answer Markdown

### `light-dark()` CSS function

With `light-dark()`, a color can be tied to the `color-scheme`. Based on the `color-scheme`, the browser selects the color corresponding to the current scheme. This essentially simplifies the declaration of light and dark themes, allowing it to be done in a single place, within `@theme`.

```css
@theme {
  --color-pink: light-dark(#eb6bd8, #8e0d7a);
  --color-tsunami: light-dark(#77b4ea, #0d84ec);
}
```

**Attention**: TailwindCSS is shipped under the hood with LightningCSS. While LightningCSS does provide a fallback for older browsers to replace `light-dark()`, TailwindCSS does not apply it due to an open issue, meaning it is not available. TailwindCSS officially guarantees support starting from Baseline 2023, but `light-dark()` is a CSS function that was only stably introduced in Baseline 2024. This means that if you use it, your minimum browser version requirements will rise to the level where `light-dark()` was introduced. More details:
* https://tailwindcss.com/docs/compatibility (Baseline 2023)
* https://caniuse.com/?search=light-dark (Baseline 2024)
* [Question for `light-dark()` using in older browsers (In the question, the functionality is explained with many references and version numbers)](https://stackoverflow.com/q/79739829/15167500)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    /* changed the behavior of dark: (default: based on prefers-color-scheme) to work based on the presence of the .dark parent class */
    @custom-variant dark (&:where(.dark, .dark *));

    /* WARNING: This way, instead of Chrome 111, at least Chrome 123 will be required, and instead of Safari 16.4, Safari 17.5 will be needed for it to work. */
    @theme {
      --color-pink: light-dark(#eb6bd8, #8e0d7a);
      --color-tsunami: light-dark(#77b4ea, #0d84ec);
    }

    * {
      color-scheme: light; /* apply "light" (first) color from light-dark() */
      
      @variant dark {
        color-scheme: dark; /* apply "dark" (second) color from light-dark() */
      }
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="w-50 h-12 bg-tsunami dark:text-white">
      Lorem Ipsum
    </div>

<!-- end snippet -->

### `var(--tw-light, ...) var(--tw-dark, ...)` alternative

The previously mentioned question has an answer that explains how the behavior of `light-dark()` can be replicated with a little extra work. This way, you can avoid raising the minimum browser version requirement in your project.

* [How can I safely introduce the use of `light-dark()` without increasing the minimum browser version requirement?](https://stackoverflow.com/a/79739830/15167500)

```css
@theme inline {
  --color-pink: var(--tw-light, #eb6bd8) var(--tw-dark, #8e0d7a);
  --color-tsunami: var(--tw-light, #77b4ea) var(--tw-dark, #0d84ec);
}
```

**Note**: Since `@theme` ships the given value into a global variable, the value cannot be a variable itself; otherwise, CSS cannot properly track the fallback values. Therefore, you should always use `@theme inline`. [`@theme inline`](https://stackoverflow.com/a/79705934/15167500) does not embed the values into a global variable. However, it isn't necessary, since later on we don't want to override the color for other themes, as each theme can be declared locally in a single line.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    /* changed the behavior of dark: (default: based on prefers-color-scheme) to work based on the presence of the .dark parent class */
    @custom-variant dark (&:where(.dark, .dark *));

    /* NOTE: It still works starting from Chrome 111 and Safari 16.4. */
    @theme inline {
      --color-pink: var(--tw-light, #eb6bd8) var(--tw-dark, #8e0d7a);
      --color-tsunami: var(--tw-light, #77b4ea) var(--tw-dark, #0d84ec);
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

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="w-50 h-12 bg-tsunami dark:text-white">
      Lorem Ipsum
    </div>

<!-- end snippet -->

## Answer 3 of 3

- Answer ID: 79741037
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79499818/how-to-use-custom-color-themes-in-tailwindcss-v4/79741037#79741037
- Question author: 卢佳楠

### Answer Markdown

Building on the [@rozsazoltan's answer titled "_`var(--tw-light, ...) var(--tw-dark, ...)` alternative_"](https://stackoverflow.com/a/79740843/15167500), you can inject multiple variables, allowing us to cover several templates.

```css
@theme inline {
  --color-pink: var(--tw-light, #eb6bd8) var(--tw-dark, #8e0d7a) var(--tw-coffee, #a67ca8);
  --color-tsunami: var(--tw-light, #77b4ea) var(--tw-dark, #0d84ec) var(--tw-coffee, #b57913);
}
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('#toggle-dark').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      document.documentElement.classList.remove('coffee');
    });

    document.querySelector('#toggle-coffee').addEventListener('click', () => {
      document.documentElement.classList.toggle('coffee');
      document.documentElement.classList.remove('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant coffee (&:where(.coffee, .coffee *));

    /* NOTE: It still works starting from Chrome 111 and Safari 16.4. */
    @theme inline {
      --color-pink:
        var(--tw-light, #eb6bd8)
        var(--tw-dark, #8e0d7a)
        var(--tw-coffee, #a67ca8);
      --color-tsunami:
        var(--tw-light, #77b4ea)
        var(--tw-dark, #0d84ec)
        var(--tw-coffee, #b57913);
    }

    * {
      color-scheme: light;
      --tw-light: initial;
      --tw-dark: ;
      --tw-coffee: ;
      
      @variant dark {
        color-scheme: dark;
        --tw-light: ;
        --tw-dark: initial;
        --tw-coffee: ;
      }
      
      @variant coffee {
        /* You can keep the value on "light" or "dark" as needed. */
        /* color-scheme: coffee; is invalid. */
        /* https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme#syntax */
        color-scheme: light;
        --tw-light: ;
        --tw-dark: ;
        --tw-coffee: initial;
      }
    }
    </style>

    <div class="mb-4">
      <button id="toggle-dark" class="px-4 py-2 bg-sky-600 hover:bg-sky-950 text-white cursor-pointer rounded-lg">Toggle Dark</button>
      <button id="toggle-coffee" class="px-4 py-2 bg-amber-600 hover:bg-amber-950 text-white  cursor-pointer rounded-lg">Toggle Coffee</button>
    </div>

    <button class="size-20 bg-pink dark:text-white coffee:text-amber-50">Hello World</button>
    <div class="w-50 h-12 bg-tsunami dark:text-white coffee:text-orange-200">
      Lorem Ipsum
    </div>

<!-- end snippet -->

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/fJcLCpdNb7)

**Note**: Since `@theme` ships the given value into a global variable, the value cannot be a variable itself; otherwise, CSS cannot properly track the fallback values. Therefore, you should always use `@theme inline`. [`@theme inline`](https://stackoverflow.com/a/79705934/15167500) does not embed the values into a global variable. However, it isn't necessary, since later on we don't want to override the color for other themes, as each theme can be declared locally in a single line.

**Note**: I created this answer separately because it differs on its own from the alternative given for `light-dark()` (what can't handle more themes), and as an extension of that alternative, I think it's better to keep it tracked independently.
