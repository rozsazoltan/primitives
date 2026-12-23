# Stack Overflow Question 79768530 — Answers

- Question ID: 79768530
- Question title: Dark/light mode transition causes custom text colors to flicker after transition ends
- Question URL: https://stackoverflow.com/questions/79768530/dark-light-mode-transition-causes-custom-text-colors-to-flicker-after-transition
- Question author: Leo204_LKY
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79768550
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79768530/dark-light-mode-transition-causes-custom-text-colors-to-flicker-after-transition/79768550#79768550
- Question author: Leo204_LKY

### Answer Markdown

If you only apply `transition-colors` to the body, then it will only work on the body. For it to work on every element, you need to add it to each element. But your CSS is too strong because it's unlayered.
* [Unlayered CSS will be too strong - reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500)

TailwindCSS uses layers, which are ordered from weakest to strongest:
* [Preflight](https://tailwindcss.com/docs/preflight)
```none
theme, base, components, utilities
```

`!important` doesn't work for you for several reasons. One is that starting from v4, the exclamation mark has to be placed after instead of before. Another is that if you make something important, it also can't be overridden later.

* [Using the important modifier](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-important-modifier)

To ensure proper behavior, I would place your style in either the `theme` or the `base` layer. Since it's strongly tied to theme switching, I would put it in the `theme` layer:
```css
@layer theme {
  * {
    @apply transition-colors duration-500;
  }
}
```

Avoiding `@apply` is recommended, and in light of that, I would put something like this in my code:

* [Stop using `@apply`](https://stackoverflow.com/a/79449440/15167500)

```css
@layer theme {
  * {
    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;
    transition-timing-function: ease;
    transition-duration: 500ms;
  }
}
```

Related:
* [How to enable globally smooth color transition for dark mode toggle in Tailwind CSS v4.1?](https://stackoverflow.com/a/79757414/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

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
      * {
        transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;
        transition-timing-function: ease;
        transition-duration: 500ms;
      }
      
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

### Theme handling

For theme switching and handling, these questions are relevant:
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [Or with `light-dark()` ](https://stackoverflow.com/a/79740843/15167500)
* [Or `var(--tw-light, ...) var(--tw-dark, ...)`](https://stackoverflow.com/a/79741037/15167500)
* [How to override theme variables in TailwindCSS v4 - @theme vs @layer theme vs :root](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)

### Review concrete example from question

The JavaScript is causing the flicker because the theme is being applied twice instead of once, which the browser handles incorrectly. You shouldn't manipulate the `colorScheme` in JavaScript like you did:

```js
root.style.colorScheme = 'dark';
```

The `colorScheme` value set on the root element's style restarted the animation, causing it to run twice. This interrupted the first run roughly halfway, producing the "flicker" seen in the reproduction added to the question.

The solution is simple: I didn't mention `colorScheme` in my answer because I assumed it was obvious that it's unnecessary. You don't need to use `color-scheme`. For consistent behavior, you need to declare the dark mode colors yourself.

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const localStorage = {
      items: {},
      setItem: (key, value) => localStorage.items[key] = value,
      getItem: (key) => localStorage.items[key]
    }

    const select = document.getElementById('theme-select');
    if (select) {
      try { select.value = JSON.parse(localStorage.getItem('theme') ?? '"light"'); }
      catch { localStorage.removeItem('theme'); }

      const apply = (theme) => {
        const root = document.documentElement;
        const body = document.body;

        if (theme === 'dark') {
          root.classList.add('dark');
          localStorage.setItem('theme', JSON.stringify('dark'));
        } else if (theme === 'light') {
          root.classList.remove('dark');
          localStorage.setItem('theme', JSON.stringify('light'));
        } else { // auto
          const preferDark = matchMedia('(prefers-color-scheme: dark)').matches;
          root.classList.toggle('dark', preferDark);
          localStorage.setItem('theme', JSON.stringify('auto'));
        }
      };

      select.addEventListener('change', (e) => apply(e.target.value));
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @layer theme {
      * {    
        transition-property:
          color, background-color, border-color, outline-color,
          text-decoration-color, fill, stroke;
        transition-timing-function: ease;
        transition-duration: 500ms;
      }
    }
    </style>

    <body class="bg-white text-black dark:bg-black dark:text-white">
      <label>
        Theme:
        <select id="theme-select" class="dark:bg-white dark:text-black">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      
      <main id="main-content">
        <div class="text-gray-900 dark:text-gray-100">
          This text has wrong transition animation.
        </div>
        <div>This text is correct.</div>
      </main>
    </body>

<!-- end snippet -->
