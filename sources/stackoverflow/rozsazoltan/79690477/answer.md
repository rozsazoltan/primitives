# Stack Overflow Question 79690477 — Answers

- Question ID: 79690477
- Question title: How can I group namespaces by component, such as --btn-text and --btn-bg instead of --color-btn-text and --color-btn-bg?
- Question URL: https://stackoverflow.com/questions/79690477/how-can-i-group-namespaces-by-component-such-as-btn-text-and-btn-bg-instead
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79690478
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79690477/how-can-i-group-namespaces-by-component-such-as-btn-text-and-btn-bg-instead/79690478#79690478
- Question author: rozsazoltan

### Answer Markdown

Well, unfortunately, there's currently no way to create truly component-scoped namespaces. While the `btn-*-{text/bg}` syntax may seem logical and readable, the TailwindCSS engine is not able to interpret it; it only understands utilities like `btn-*`.

So you would only be able to declare custom utilities like `bg-text-*` or other `bg-{property}-*`, where the `-*` allows you to create universal utilities. But this isn't the usual `component-type-property` structure you would expect. It's `bg-text-primary` instead of `bg-primary-text`.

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
      --btn-bg-primary: #003eab;
      --btn-bg-primary-disabled: lightgray;
      --btn-text-primary: white;
      --btn-text-secondary: black;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --btn-bg-primary: #095eab;
          --btn-bg-primary-disabled: gray;
          --btn-text-primary: #ddd;
          --btn-text-secondary: #ddd;
        }
      }
    }

    @utility btn-text-* {
      color: --value(--btn-text-*);
    }

    @utility btn-bg-* {
      background-color: --value(--btn-bg-*);
    }
    </style>

    <button class="btn-text-primary btn-bg-primary">Click Here</button>
    <button class="btn-text-secondary btn-bg-primary-disabled">Secondary</button>

<!-- end snippet -->

For `bg-primary-text`, you need to declare separate utilities and cannot take advantage of the benefits of universality.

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
      --btn-primary-bg: #003eab;
      --btn-primary-bg-disabled: lightgray;
      --btn-primary-text: white;
      --btn-secondary-text: black;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --btn-primary-bg: #095eab;
          --btn-primary-bg-disabled: gray;
          --btn-primary-text: #ddd;
          --btn-secondary-text: #ddd;
        }
      }
    }

    @utility btn-primary-text {
      color: var(--btn-primary-text);
    }

    @utility btn-secondary-text {
      color: var(--btn-secondary-text);
    }

    @utility btn-primary-bg {
      background-color: var(--btn-primary-bg);
    }

    @utility btn-primary-bg-disabled {
      background-color: var(--btn-primary-bg-disabled);
    }
    </style>

    <button class="btn-primary-text btn-primary-bg">Click Here</button>
    <button class="btn-secondary-text btn-primary-bg-disabled">Secondary</button>

<!-- end snippet -->

Just a note for later: _To fully utilize the `--btn-*` values based on properties, it might be necessary to write a separate plugin with custom functionality, which is too time-consuming for this answer._

Related:
* [In v3, using `:root` was sufficient - so from v4 why do I now need to use both `@theme` and `@layer theme`? - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/q/79691837/15167500)

So since we're currently using non-standard namespaces and only declaring CSS variables, a declaration inside `:root` might also be acceptable - as explained in the related question mentioned earlier.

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

    @layer theme {
      :root, :host {
        --btn-primary-bg: #003eab;
        --btn-primary-bg-disabled: lightgray;
        --btn-primary-text: white;
        --btn-secondary-text: black;
        
        @variant dark {
          --btn-primary-bg: #095eab;
          --btn-primary-bg-disabled: gray;
          --btn-primary-text: #ddd;
          --btn-secondary-text: #ddd;
        }
      }
    }

    @utility btn-primary-text {
      color: var(--btn-primary-text);
    }

    @utility btn-secondary-text {
      color: var(--btn-secondary-text);
    }

    @utility btn-primary-bg {
      background-color: var(--btn-primary-bg);
    }

    @utility btn-primary-bg-disabled {
      background-color: var(--btn-primary-bg-disabled);
    }
    </style>

    <button class="btn-primary-text btn-primary-bg">Click Here</button>
    <button class="btn-secondary-text btn-primary-bg-disabled">Secondary</button>

<!-- end snippet -->
