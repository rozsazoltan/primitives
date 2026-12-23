# Stack Overflow Question 65112052 — Answers

- Question ID: 65112052
- Question title: I want to make my custom tailwind classes use media prefixes
- Question URL: https://stackoverflow.com/questions/65112052/i-want-to-make-my-custom-tailwind-classes-use-media-prefixes
- Question author: jesper
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79512986
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/65112052/i-want-to-make-my-custom-tailwind-classes-use-media-prefixes/79512986#79512986
- Question author: jesper

### Answer Markdown

Although Josh's answer is not bad and highlights the use of the `@variant` directive introduced in TailwindCSS v4's CSS-first configuration, I must mention that they can be nested. So, it's enough to declare the class once and then customize it within using `@variant`.

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* Solution #1 */
    .custom {
      background-color: #9F1239;
      
      @variant sm {
        background-color: #E11D48;
      }
    }

    /* Solution #2 */
    @variant lg {
      .custom {
        background-color: #FB7185;
      }
    }
    </style>

    <div class="custom w-32 h-32"></div>


<!-- end snippet -->

* [How to use `@screen` in TailwindCSS?](https://stackoverflow.com/a/79431283/15167500) - StackOverflow
* [How can I convert `print:` and `screen:` to the new CSS-first configuration?](https://stackoverflow.com/a/79432129/15167500) - StackOverflow

And you can combine this in any way you like; in fact, with `@custom-variant`, you can declare an unlimited number of `@variants` for yourself. By default, `@variant dark` works based on the `prefers-color-scheme`, but in my example, I override this so that it takes effect when the parent element has the `.dark` class.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [Toggling dark mode manually by `@custom-variant`](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    /* Solution #1 */
    .custom {
      background-color: #9F1239;
      @variant dark {
        background-color: #064E3B;
      }
      
      @variant sm {
        background-color: #E11D48;
        @variant dark {
          background-color: #059669;
        }
      }
    }

    /* Solution #2 */
    @variant lg {
      .custom {
        background-color: #FB7185;
      }
    }
    @variant dark {
      @variant lg {
        .custom {
          background-color: #34D399;
        }
      }
    }
    </style>

    <button class="custom w-32 h-32 font-bold cursor-pointer">Toggle</button>


<!-- end snippet -->

Related questions for how to make own `@custom-variant`:
* [How to access all the direct children of a div in Tailwind CSS?](https://stackoverflow.com/a/79426418/15167500) - StackOverflow
* [How to use custom color themes in TailwindCSS v4 by `@variant dark`?](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [TailwindCSS v4 hover cannot be applied to child elements](https://stackoverflow.com/a/79507199/15167500) - StackOverflow
