# Stack Overflow Question 79878969 — Answers

- Question ID: 79878969
- Question title: Nuxt Fonts does not generate the correct `@font-face` when the font is set as the default font in TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79878969/nuxt-fonts-does-not-generate-the-correct-font-face-when-the-font-is-set-as-th
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79997270
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79878969/nuxt-fonts-does-not-generate-the-correct-font-face-when-the-font-is-set-as-th/79997270#79997270
- Question author: rozsazoltan

### Answer Markdown

The bug discussed in nuxt/fonts issue [#772](https://github.com/nuxt/fonts/issues/772) is fixed by unjs/fontaine PR [#812](https://github.com/unjs/fontaine/pull/812). The fix will be [included in `fontless` v0.3.1](https://github.com/unjs/fontaine/pull/814), which is a [dependency of `@nuxt/fonts`](https://github.com/nuxt/fonts/blob/v0.14.0/package.json#L54), so the issue should no longer be reproducible once that version is released.

### From v0.14.1

Future versions will likely support newer `fontless` versions automatically.

### Until v0.14.0

Since `nuxt/fonts` v0.14.0 pins `fontless` to `^0.2.1` (means `>=0.2.1 <0.3.0`), update won't be installed automatically. To update it manually, override dependency in `package.json`:

For npm:

```json
{
  "overrides": {
    "fontless": "0.3.1"
  }
}
```

For pnpm:

```json
{
  "pnpm": {
    "overrides": {
      "fontless": "0.3.1"
    }
  }
}
```

Then reinstall dependencies:

```bash
npm install
```

## Answer 2 of 2

- Answer ID: 79878970
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79878969/nuxt-fonts-does-not-generate-the-correct-font-face-when-the-font-is-set-as-th/79878970#79878970
- Question author: rozsazoltan

### Answer Markdown

**Note**: _This is (`--default-font-family`) probably an unexpected edge case and may be fixed in the future (by `@nuxt/fonts`)._

It's worth mentioning that the `@nuxt/fonts` package does not analyze source files directly, but rather the output produced by various processors (such as TailwindCSS), which may differ from the original source.

> If you previously set `processCSSVariables` to `true` for Tailwind v4 support, **it is no longer needed** or recommended for v0.11.0 and above. ([Source](https://fonts.nuxt.com/get-started/usage#v4))

Interestingly, contrary to the test results, it seems that font names are only detected correctly when they are placed directly in a `font-family` property or when the variable name starts with `--font-`.

But it's worth noting that all the mentioned tests use the now `processCSSVariables` property:
* [`nuxt/fonts` - parse.test.ts line 404](https://github.com/nuxt/fonts/blob/d551db7de7985f2e7849508fc0db52ff6eef820d/test/parse.test.ts#L404)

It seems that enabling again the `processCSSVariables` property will allow automatic detection of any variable. So far, the `--font-` prefixed variables are recognized only because of TailwindCSS v4, as TailwindCSS v4 requests all fonts to be added under the `--font-*` namespace.

```js
export default defineNuxtConfig({
  fonts: {
    processCSSVariables: true,
  }
})
```
```css
@import 'tailwindcss';

@theme {
  --default-font-family: "Rubik Storm";
  --font-custom: "Comic Sans MS";
}
```

### Alternative #1 (without `processCSSVariables`)

A possible solution, therefore, is to make the font a static part of the source:
```css
@import 'tailwindcss';

@theme {
  --default-font-family: "Rubik Storm";
  --font-custom: "Comic Sans MS";
}

.never-used-but-triggers-a-download {
  font-family: "Rubik Storm"; /* triggers a download */
}
```

Or it also works with a `--font-*` declaration. But in this case, it's important that `--font-rubik` is part of the generated CSS, which you can ensure with `@theme static`:
```css
@import 'tailwindcss';

@theme {
  --default-font-family: "Rubik Storm";
  --font-custom: "Comic Sans MS";
}

@theme static {
  --font-rubik: "Rubik Storm"; /* triggers a download */
}
```

### Alternative #2 (without `processCSSVariables`)

A possible solution is to declare the font you want to use in `nuxt.config.ts`:
```js
export default defineNuxtConfig({
  fonts: {
    families: [
      { name: 'Rubik Storm', provider: 'google', global: true }, // triggers a download
    ]
  }
})
```
```css
@import 'tailwindcss';

@theme {
  --default-font-family: "Rubik Storm";
  --font-custom: "Comic Sans MS";
}
```

In this case, you don't rely on autodetection, but explicitly force the inclusion of the "Rubik Storm".

### Alternative #3 (without `processCSSVariables`)

There is an alternative approach: TailwindCSS can inline values in place of variables using `@theme inline`. This completely bypasses `--default-font-family`, and the font-family name will appear directly as a `font-family: ...` value somewhere in the TailwindCSS-generated output. As a result, Nuxt Fonts will be able to detect it.

```css
@import 'tailwindcss';

@theme inline {
  --default-font-family: "Rubik Storm"; /* triggers a download (this isn't obvious by default, because with `@theme inline` the compiled CSS produces a different result than with `@theme`, so it's important to understand how `@theme inline` works) */
}

@theme {
  --font-custom: "Comic Sans MS";
}
```

### Alternative #4 (without `processCSSVariables`, recommended)

I would absolutely go with this.

Alternatively, with this method you can replace `--default-font-family` with another variable, e.g., `--font-rubik`, and at the same time declare the `font-*` utility namespace under the name `rubik`.

```css
@import 'tailwindcss';

@theme {
  --font-rubik: "Rubik Storm"; /* triggers a download */
  --font-custom: "Comic Sans MS";
}

@theme inline {
  --default-font-family: var(--font-rubik);
}
```

In this case, the `--default-font-family` references in the output are replaced with `--font-rubik`. Since `--font-rubik` starts with `--font-`, Nuxt Fonts will detect it and add the corresponding `@font-face`.
