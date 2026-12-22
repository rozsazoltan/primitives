# Stack Overflow Question 75079019 — Answers

- Question ID: 75079019
- Question title: Tailwind CSS fallback for new screen length types such as "lvh", "svh"
- Question URL: https://stackoverflow.com/questions/75079019/tailwind-css-fallback-for-new-screen-length-types-such-as-lvh-svh
- Question author: Hiroki Yokoiwa
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78998325
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75079019/tailwind-css-fallback-for-new-screen-length-types-such-as-lvh-svh/78998325#78998325
- Question author: Hiroki Yokoiwa

### Answer Markdown

Since 2023, dynamic values have become part of the default template.

* [tailwindcss PR #11317](https://github.com/tailwindlabs/tailwindcss/pull/11317) - GitHub
* [Dynamic Viewport Height: `h-dvh`](https://tailwindcss.com/docs/height#matching-dynamic-viewport) - Tailwind CSS Docs
* [Large Viewport Height: `h-lvh`](https://tailwindcss.com/docs/height#matching-large-viewport) - Tailwind CSS Docs
* [Small Viewport Height: `h-svh`](https://tailwindcss.com/docs/height#matching-small-viewport) - Tailwind CSS Docs

> In general, Tailwind CSS v3.0 is designed for and tested **on the latest stable versions of Chrome, Firefox, Edge, and Safari**. It does not support any version of IE, including IE 11.
> <hr>
>
> Source: [Browser Support](https://tailwindcss.com/docs/browser-support) - Tailwind CSS Docs

**Browsers [released around 2022 started supporting dynamic viewport values](https://caniuse.com/viewport-unit-variants).** However, if you'd like to assign fallback values, you can use the CSS [`@supports`](https://developer.mozilla.org/en-US/docs/Web/CSS/@supports) and [`not`](https://developer.mozilla.org/en-US/docs/Web/CSS/@supports#the_not_operator) operators to inject additional CSS, assigning fallback values to the mentioned 3 classes.

> This feature is well established and works across many devices and browser versions. It’s been available across browsers since September 2015.
> <hr>
> 
> Source: [`@supports`](https://developer.mozilla.org/en-US/docs/Web/CSS/@supports) - MDN Docs

```css
@supports not (height: 100dvh) {
  .h-dvh {
    height: 100vh;
  }

  /* ... */
}
```

<hr><br>

With the help of a Tailwind CSS plugin, you can dynamically add fallback values for all screens:

### TailwindCSS v4.0 or above

* [`@utility` directive (instead of `@layer utilities`)](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* **[TailwindCSS v4 Playground with new utilities](https://play.tailwindcss.com/GuVCs0D8f3?file=css)**

```css
@utility h-dvh {
  @supports (height: 100dvh) {
    height: 100dvh;
  }
  @supports not (height: 100dvh) {
    height: 100vh;
  }
}

@utility h-lvh {
  @supports (height: 100lvh) {
    height: 100lvh;
  }
  @supports not (height: 100lvh) {
    height: 100vh;
  }
}

@utility h-svh {
  @supports (height: 100svh) {
    height: 100svh;
  }
  @supports not (height: 100svh) {
    height: 100vh;
  }
}
```

And, you can dynamically declare `h-dvh-{number}`, `h-lvh-{number}`, and `h-svh-{number}` classes just like `h-{number}`.

```css
/* Example: h-dvh-50 will be height: 50dvh; */
/* - if dvh not supported then will be height: 50vh; */
@utility h-dvh-* {
  @supports (height: 100dvh) {
    height: calc(--value(integer) * 1dvh);
  }
  @supports not (height: 100dvh) {
    height: calc(--value(integer) * 1vh);
  }
}

/* Example: h-lvh-50 will be height: 50lvh; */
/* - if lvh not supported then will be height: 50vh; */
@utility h-lvh-* {
  @supports (height: 100lvh) {
    height: calc(--value(integer) * 1lvh);
  }
  @supports not (height: 100lvh) {
    height: calc(--value(integer) * 1vh);
  }
}

/* Example: h-svh-50 will be height: 50svh; */
/* - if svh not supported then will be height: 50vh; */
@utility h-svh-* {
  @supports (height: 100svh) {
    height: calc(--value(integer) * 1svh);
  }
  @supports not (height: 100svh) {
    height: calc(--value(integer) * 1vh);
  }
}

/* Example: h-screen-50 will be height: 50vh; */
@utility h-screen-* {
  height: calc(--value(integer) * 1vh);
}
```

* [Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs

**Note**: _TailwindCSS v4 primarily focuses on supporting browsers from 2023-2024 to leverage many new CSS developments that are designed for long-term use. Therefore, the dynamic heights injected into all browsers in 2022 should not pose a problem - in theory. If you're curious about the {number} utilities or want to use them without support, here they are:_

* **[TailwindCSS v4 Playground with new utilities](https://play.tailwindcss.com/YF43ruKMvg?file=css)**

```css
/* Example: h-dvh-50 will be height: 50dvh; */
@utility h-dvh-* {
  height: calc(--value(integer) * 1dvh);
}

/* Example: h-lvh-50 will be height: 50lvh; */
@utility h-lvh-* {
  height: calc(--value(integer) * 1lvh);
}

/* Example: h-svh-50 will be height: 50svh; */
@utility h-svh-* {
  height: calc(--value(integer) * 1svh);
}

/* Example: h-screen-50 will be height: 50vh; */
@utility h-screen-* {
  height: calc(--value(integer) * 1vh);
}
```

<hr><br>

### TailwindCSS v3.4 or above

```js
const plugin = require('tailwindcss/plugin');

module.exports = {
  plugins: [
    plugin(function ({ addUtilities }) {
      const fallbackHeightUtilities = {
        '@supports not (height: 100dvh)': {
          '.h-dvh': { height: '100vh' },
          '.min-h-dvh': { 'min-height': '100vh' },
          '.max-h-dvh': { 'max-height': '100vh' },
        },
        '@supports not (height: 100lvh)': {
          '.h-lvh': { height: '100vh' },
          '.min-h-lvh': { 'min-height': '100vh' },
          '.max-h-lvh': { 'max-height': '100vh' },
        },
        '@supports not (height: 100svh)': {
          '.h-svh': { height: '100vh' },
          '.min-h-svh': { 'min-height': '100vh' },
          '.max-h-svh': { 'max-height': '100vh' },
        },
      };

      addUtilities(fallbackHeightUtilities, ['responsive']);
    }),
  ],
};
```

<hr><br>

### TailwindCSS v3.3 or below

```js
const plugin = require('tailwindcss/plugin');

module.exports = {
  plugins: [
    plugin(function ({ addUtilities }) {
      const heightUtilities = {
        '.h-dvh': { height: '100dvh' },
        '.h-lvh': { height: '100lvh' },
        '.h-svh': { height: '100svh' },

        '.min-h-dvh': { 'min-height': '100dvh' },
        '.min-h-lvh': { 'min-height': '100lvh' },
        '.min-h-svh': { 'min-height': '100svh' },

        '.max-h-dvh': { 'max-height': '100dvh' },
        '.max-h-lvh': { 'max-height': '100lvh' },
        '.max-h-svh': { 'max-height': '100svh' },
      };

      const fallbackHeightUtilities = {
        '@supports not (height: 100dvh)': {
          '.h-dvh': { height: '100vh' },
          '.min-h-dvh': { 'min-height': '100vh' },
          '.max-h-dvh': { 'max-height': '100vh' },
        },
        '@supports not (height: 100lvh)': {
          '.h-lvh': { height: '100vh' },
          '.min-h-lvh': { 'min-height': '100vh' },
          '.max-h-lvh': { 'max-height': '100vh' },
        },
        '@supports not (height: 100svh)': {
          '.h-svh': { height: '100vh' },
          '.min-h-svh': { 'min-height': '100vh' },
          '.max-h-svh': { 'max-height': '100vh' },
        },
      };

      addUtilities(heightUtilities, ['responsive']);
      addUtilities(fallbackHeightUtilities, ['responsive']);
    }),
  ],
};
```
