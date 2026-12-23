# Stack Overflow Question 70552422 — Answers

- Question ID: 70552422
- Question title: How to stop TailwindCSS animation after a set time
- Question URL: https://stackoverflow.com/questions/70552422/how-to-stop-tailwindcss-animation-after-a-set-time
- Question author: Fidel Castro
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79570405
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70552422/how-to-stop-tailwindcss-animation-after-a-set-time/79570405#79570405
- Question author: Fidel Castro

### Answer Markdown

After understanding the implementation of variables, you can familiarize yourself with the `animation-iteration-count` and `animation-duration` property, which has been part of the baseline since 2015.

* [`animate-repeat-*` and `animate-duration-*` with CSS variables](https://stackoverflow.com/a/79570372/15167500) - StackOverflow
* [CSS: `animation-iteration-count`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count) - MDN Docs
* [CSS: `animation-duration`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration) - MDN Docs

```css
/* Utility for Animation Timing */
@utility animate-duration-* {
  animation-duration: calc(--value(integer) * 1s);
}

/* Utility for Repeat Count */
@utility animate-repeat-* {
  animation-iteration-count: calc(--value(integer) * 1s)
}
@utility animate-repeat-infinite {
  animation-iteration-count: infinite;
}
```

Using this property eliminates the need to declare variables.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      /* default: 1s timing with infinite repeating */
      --animate-spin: spin 1s infinite;
      
      @keyframes spin {
        from {
          transform: rotate(0turn);
        }
        to {
          transform: rotate(1turn);
        }
      }
    }

    /* Utility for Animation Timing */
    @utility animate-duration-* {
      animation-duration: calc(--value(integer) * 1s);
    }

    /* Utility for Repeat Count */
    @utility animate-repeat-* {
      animation-iteration-count: calc(--value(integer) * 1s)
    }
    @utility animate-repeat-infinite {
      animation-iteration-count: infinite;
    }
    </style>

    <div class="flex items-center gap-1 p-10">
      <button class="animate-spin animate-repeat-2 animate-duration-30  px-4 py-2 mx-auto bg-green-300">
        Spin animation repeated <b>2</b> times in 30s.
      </button>
      <button class="animate-spin animate-repeat-5 animate-duration-10  px-4 py-2 mx-auto bg-green-300">
        Spin animation repeated <b>5</b> times in 10s.
      </button>
    </div>

<!-- end snippet -->

## Answer 2 of 3

- Answer ID: 79570372
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70552422/how-to-stop-tailwindcss-animation-after-a-set-time/79570372#79570372
- Question author: Fidel Castro

### Answer Markdown

### Update

If you want to focus on newer browsers, the 2015 baseline includes various CSS animation properties, see here:

* [`animate-repeat-*` and `animate-duration-*` with CSS animation properties](https://stackoverflow.com/a/79570405/15167500)

### Utility for Repeat Count - `animate-repeat-*`

By modifying the values of these variables, can alter the animation. However, to do this, need to override the original animation and inject a variable that can then manipulate from a utility.

In TailwindCSS v4, can declare our own `animation-repeat-{number}` utility, which can use to specify how many times want to repeat an infinite animation at most:

```css
@utility animate-repeat-* {
  --animate-bounce-count: --value(integer);
}

@utility animate-repeat-infinite {
  --animate-bounce-count: infinite;
}
```

* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Supporting theme, bare, and arbitrary values together](https://tailwindcss.com/docs/adding-custom-styles#supporting-theme-bare-and-arbitrary-values-together) - TailwindCSS v4 Docs
* [@utility for creating to modify the repeat count of pre-declared animations](https://stackoverflow.com/q/79570343/15167500) - StackOverflow

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --animate-bounce: bounce 1s var(--animate-repeat-count, infinite);
    }

    @utility animate-repeat-* {
      --animate-repeat-count: --value(integer);
    }

    @utility animate-repeat-infinite {
      --animate-repeat-count: infinite;
    }
    </style>

    <div class="flex items-center gap-1 p-10">
      <button class="animate-bounce animate-repeat-2  px-4 py-2 mx-auto bg-green-300">
        Bounce animation repeated <b>2</b> times in 1s.
      </button>
      <button class="animate-bounce animate-repeat-5  px-4 py-2 mx-auto bg-green-300">
        Bounce animation repeated <b>5</b> times in 1s.
      </button>
    </div>

<!-- end snippet -->

Naturally, the repeat utility can also be used with your own custom animations, as long as you insert the appropriately named variable into the animation declaration.

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --animate-spin: spin 1s var(--animate-repeat-count, infinite);
      
      @keyframes spin {
        from {
          transform: rotate(0turn);
        }
        to {
          transform: rotate(1turn);
        }
      }
    }

    @utility animate-repeat-* {
      --animate-repeat-count: --value(integer);
    }

    @utility animate-repeat-infinite {
      --animate-repeat-count: infinite;
    }
    </style>

    <div class="flex items-center gap-1 p-10">
      <button class="animate-spin animate-repeat-2  px-4 py-2 mx-auto bg-green-300">
        Spin animation repeated <b>2</b> times in 1s.
      </button>
      <button class="animate-spin animate-repeat-5  px-4 py-2 mx-auto bg-green-300">
        Spin animation repeated <b>5</b> times in 1s.
      </button>
    </div>

<!-- end snippet -->

### Utility for Animation Timing - `animate-duration-*`

```css
@utility animate-duration-* {
  --animate-duration: calc(--value(integer) * 1s);
}
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      /* default: 1s timing with infinite repeating */
      --animate-spin: spin var(--animate-duration, 1s) var(--animate-repeat-count, infinite);
      
      @keyframes spin {
        from {
          transform: rotate(0turn);
        }
        to {
          transform: rotate(1turn);
        }
      }
    }

    /* Utility for Animation Timing */
    @utility animate-duration-* {
      --animate-duration: calc(--value(integer) * 1s);
    }

    /* Utility for Repeat Count */
    @utility animate-repeat-* {
      --animate-repeat-count: --value(integer);
    }
    @utility animate-repeat-infinite {
      --animate-repeat-count: infinite;
    }
    </style>

    <div class="flex items-center gap-1 p-10">
      <button class="animate-spin animate-repeat-2 animate-duration-30  px-4 py-2 mx-auto bg-green-300">
        Spin animation repeated <b>2</b> times in 30s.
      </button>
      <button class="animate-spin animate-repeat-5 animate-duration-10  px-4 py-2 mx-auto bg-green-300">
        Spin animation repeated <b>5</b> times in 10s.
      </button>
    </div>

<!-- end snippet -->

## Answer 3 of 3

- Answer ID: 79570220
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70552422/how-to-stop-tailwindcss-animation-after-a-set-time/79570220#79570220
- Question author: Fidel Castro

### Answer Markdown

### TailwindCSS v4

From TailwindCSS v4 onwards, you can declare a shortened bounce animation in a CSS-first configuration like this:

```css
@import "tailwindcss";

@theme {
  /* Defines a bounce-short animation that repeats 5 times in 1 second
     original bounce animation with an ease-in-out timing function. */
  --animate-bounce-short: bounce 1s ease-in-out 5;
}
```

* [Where are theme variables?](https://tailwindcss.com/docs/theme#what-are-theme-variables) - TailwindCSS v4 Docs
* [Theme variable namespaces: can use `--animate-*`](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

You can declare custom animations either with pre-defined `@keyframes` or your own `@keyframes`.
* [How to use @keyframes in Tailwind CSS v4?](https://stackoverflow.com/a/79393666/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      /* Defines a bounce-short animation that repeats 5 times in 1 second
         original bounce animation with an ease-in-out timing function. */
      --animate-bounce-short: bounce 1s ease-in-out 5;
    }
    </style>

    <div class="text-center p-10">
      <button class="px-8 py-2 mx-auto bg-green-300 animate-bounce-short">
        Bounce animation repeated 5 times in 1s.
      </button>
    </div>

<!-- end snippet -->

### TailwindCSS v3

As others have mentioned, custom animations can be declared in `tailwind.config.js`. Here's a working reproduction:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      animation: {
        /* Defines a bounce-short animation that repeats 5 times in 1 second
     original bounce animation with an ease-in-out timing function. */
        'bounce-short': 'bounce 1s ease-in-out 5'
      }
    }
  }
}
```

* [Customization: Theme Configuration](https://v3.tailwindcss.com/docs/theme) - TailwindCSS v3 Docs
* [Customization: Configuration reference: can use `animation` property](https://v3.tailwindcss.com/docs/theme#configuration-reference) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    /** @type {import('tailwindcss').Config} */
    tailwind.config = {
      theme: {
        extend: {
          animation: {
            /* Defines a bounce-short animation that repeats 5 times in 1 second
         original bounce animation with an ease-in-out timing function. */
            'bounce-short': 'bounce 1s ease-in-out 5'
          }
        }
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="text-center p-10">
      <button class="px-8 py-2 mx-auto bg-green-300 animate-bounce-short">
        Bounce animation repeated 5 times in 1s.
      </button>
    </div>

<!-- end snippet -->
