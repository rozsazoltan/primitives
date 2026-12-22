# Stack Overflow Question 79879288 — Answers

- Question ID: 79879288
- Question title: Nuxt Fonts with TailwindCSS v4 not loaded if using `@theme inline` instead of `@theme`
- Question URL: https://stackoverflow.com/questions/79879288/nuxt-fonts-with-tailwindcss-v4-not-loaded-if-using-theme-inline-instead-of
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79879293
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79879288/nuxt-fonts-with-tailwindcss-v4-not-loaded-if-using-theme-inline-instead-of/79879293#79879293
- Question author: rozsazoltan

### Answer Markdown

Referring to the [previous answer](https://stackoverflow.com/a/79879289/15167500), I'd note that although using the `processCSSVariables` option is no longer required, custom variables (such as `--default-font-family`) only work with it. So by using it, fonts assigned to the `--default-font-family` variable in the compiled CSS are also taken into account.

**nuxt.config.ts**
```js
export default defineNuxtConfig({
  fonts: {
    processCSSVariables: true,
  }
})
```

**Input**
```css
@theme inline {
  --font-sans: "Roboto", sans-serif;
}
```

**Generated CSS** (Nuxt Fonts works based on this)
```css
@layer theme {
  :root, :host {
    /* does not trigger a download by default; but it "triggers a download" because of processCSSVariables */
    --default-font-family: "Roboto", sans-serif;
  }
}
@layer base {
  :root, :host {
    /* although it would trigger the download, the name of the font to be downloaded isn't clear from this, and can't be inferred either, since it's not expected that --default-font-family exists */
    font-family: var(--default-font-family, ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji');
  }
}
```

**Note**: _It's important to note, however, that this imposes a significant extra load on the developer's machine, since it has to check every variable - completely unnecessarily, because you only want to extend the functionality to `--default-font-family`. For this reason, the solutions given in the previous answer are all more cost-effective._

## Answer 2 of 2

- Answer ID: 79879289
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79879288/nuxt-fonts-with-tailwindcss-v4-not-loaded-if-using-theme-inline-instead-of/79879289#79879289
- Question author: rozsazoltan

### Answer Markdown

Nuxt Fonts processes the compiled CSS by default. While it's fair to point out that in both cases you declared the value in a `--font-` prefixed CSS variable in the input, so you'd expect it to work correctly, the reality is that by using `@theme inline` you completely transform the compiled CSS.

`--font-sans` is a special font: it's TailwindCSS’s default font, which is forwarded to the `--default-font-family` variable.

So in the original setup it looked like this:

**Input**
```css
@theme {
  --font-sans: "Roboto", sans-serif;
}
```

**Generated CSS** (Nuxt Fonts works based on this)
```css
@layer theme {
  :root, :host {
    --font-sans: "Roboto", sans-serif; /* triggers a download */
    --default-font-family: var(--font-sans); /* does not trigger a download */
  }
}
@layer base {
  :root, :host {
    /* although it would trigger the download, the name of the font to be downloaded isn't clear from this, and can't be inferred either, since it's not expected that --default-font-family exists */
    font-family: var(--default-font-family, ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji');
  }
}
```

With `@theme inline`, however, it becomes this, and you can already see why Nuxt Fonts ignores it (even though it could arguably handle this edge case via the `--default-font-family` variable):

**Input**
```css
@theme inline {
  --font-sans: "Roboto", sans-serif;
}
```

**Generated CSS** (Nuxt Fonts works based on this)
```css
@layer theme {
  :root, :host {
    --default-font-family: "Roboto", sans-serif; /* does not trigger a download */
  }
}
@layer base {
  :root, :host {
    /* although it would trigger the download, the name of the font to be downloaded isn't clear from this, and can't be inferred either, since it's not expected that --default-font-family exists */
    font-family: var(--default-font-family, ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji');
  }
}
```

In this case, if you used the `.font-sans` class at least once as an HTML class, the compiled CSS would be extended further, which would trigger the intended Nuxt Fonts behavior:

**Input**
```html
<div class="font-sans">...</div>
```


```css
@theme inline {
  --font-sans: "Roboto", sans-serif;
}
```

**Generated CSS** (Nuxt Fonts works based on this)
```css
@layer theme {
  :root, :host {
    --default-font-family: "Roboto", sans-serif; /* does not trigger a download */
  }
}
@layer utilities {
  .font-sans {
    font-family: "Roboto", sans-serif; /* triggers a download */
  }
}
@layer base {
  :root, :host {
    /* although it would trigger the download, the name of the font to be downloaded isn't clear from this, and can't be inferred either, since it's not expected that --default-font-family exists */
    font-family: var(--default-font-family, ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji');
  }
}
```

The conclusion, then, is that in the compiled CSS the given font name must be associated either with the `font-family` property or with a variable that starts with `--font-`. If you associate it with some other value, such as `--default-font-family`, it won't be detected as a font.

### Solution

A possible solution is to switch back to using `@theme`, or to introduce a custom trigger:

* [Nuxt Fonts does not generate the correct `@font-face` when the font is set as the default font in TailwindCSS v4](https://stackoverflow.com/a/79878970/15167500)

```css
@import 'tailwindcss';

@theme inline {
  --font-sans: "Roboto", sans-serif;
}

.never-used-but-triggers-a-download {
  font-family: "Roboto"; /* triggers a download */
}
```

Additionally, it works if you use the `font-sans` class at least once in the source code (for example on body), or if you safelist it with `@source inline` and force the `.font-sans` class to always be part of the compiled CSS. (You could also achieve this with `@theme static`, but then the property value wouldn't be inlined.)

```css
@import 'tailwindcss';

@theme inline {
  --font-sans: "Roboto", sans-serif;
}

@source inline("font-sans");
```

**Generated CSS** (Nuxt Fonts works based on this)
```css
@layer theme {
  :root, :host {
    --default-font-family: "Roboto", sans-serif; /* does not trigger a download */
  }
}
@layer utilities {
  .font-sans {
    font-family: "Roboto", sans-serif; /* triggers a download */
  }
}
@layer base {
  :root, :host {
    /* although it would trigger the download, the name of the font to be downloaded isn't clear from this, and can't be inferred either, since it's not expected that --default-font-family exists */
    font-family: var(--default-font-family, ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji');
  }
}
```

The key point is that in the compiled CSS the `"Roboto"` value has to end up in the right place to trigger the creation of the `@font-face`. For now, `--default-font-family` is a special case where we do use the `"Roboto"` value, but not directly on `font-family` or in a variable with a `--font-` prefix.

Reference:
* [`nuxt/fonts` issue #638 - TailwindCSS v4 not loaded if using `@theme inline`](https://github.com/nuxt/fonts/issues/638#issuecomment-3820881440)
