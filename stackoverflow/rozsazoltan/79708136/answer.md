# Stack Overflow Question 79708136 — Answers

- Question ID: 79708136
- Question title: How to define custom colours in DaisyUI that integrate with themes?
- Question URL: https://stackoverflow.com/questions/79708136/how-to-define-custom-colours-in-daisyui-that-integrate-with-themes
- Question author: JohnT
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79708155
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79708136/how-to-define-custom-colours-in-daisyui-that-integrate-with-themes/79708155#79708155
- Question author: JohnT

### Answer Markdown

Why are you configuring it in DaisyUI? Simply define the new color using the TailwindCSS `@theme` directive.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive)

```css
@theme {
  --color-red: #ff3434;
}
```

Which you can later customize in different themes as follows:

```css
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
@custom-variant mytheme (&:where([data-theme=mytheme], [data-theme=mytheme] *));

@theme {
  --color-red: #ff3434;
}

@layer theme {
  :root, :host {
    @variant dark {
      --color-red: #a32828;
    }

    @variant mytheme {
      --color-red: #cc0202;
    }
  }
}
```

Related:
* [DaisyUI: Enable a built-in theme by `data-theme` attribute](https://daisyui.com/docs/themes/#enable-a-built-in-theme)
* [Using a data attribute](https://tailwindcss.com/docs/dark-mode#using-a-data-attribute)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)

Working example:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme');

      if (!current) {
        html.setAttribute('data-theme', 'dark');
      } else if (current === 'dark') {
        html.setAttribute('data-theme', 'mytheme');
      } else { 
        html.removeAttribute('data-theme');
      }
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    @custom-variant mytheme (&:where([data-theme=mytheme], [data-theme=mytheme] *));

    @theme {
      --color-red: #ff3434;
      --color-black: #555;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-red: #a32828;
          --color-black: #000;
        }

        @variant mytheme {
          --color-red: #02cc9d;
          --color-black: #929967;
        }
      }
    }
    </style>

    <button class="p-4 bg-sky-100 text-sky-800 cursor-pointer">Toggle theme: default/dark/mytheme</button>
    <span class="text-black">&#9824;</span> <!-- ♠ -->
    <span class="text-black">&#9827;</span> <!-- ♣ -->
    <span class="text-red">&#9829;</span> <!-- ♥ -->
    <span class="text-red">&#9830;</span> <!-- ♦ -->

<!-- end snippet -->
