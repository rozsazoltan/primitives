# Stack Overflow Question 76335483 — Answers

- Question ID: 76335483
- Question title: How to prevent TailwindCSS plugins from overriding third-party component styles
- Question URL: https://stackoverflow.com/questions/76335483/how-to-prevent-tailwindcss-plugins-from-overriding-third-party-component-styles
- Question author: B R
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79836789
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76335483/how-to-prevent-tailwindcss-plugins-from-overriding-third-party-component-styles/79836789#79836789
- Question author: B R

### Answer Markdown

There is no such thing as TailwindCSS and TailwindCSS plugin classes being separate concepts. TailwindCSS is meant for creating utilities, and generally all utilities have the same CSS specificity; at most, their order in the compiled CSS creates a small difference. So the main question is how to make other UI systems stronger than TailwindCSS utilities. This essentially comes down to the import order and the relationship between layer and unlayered CSS code.

### TailwindCSS v3

TailwindCSS v3 only detects the classes that appear in the files listed in the `content` property. While it's true that you can exclude files and folders, this does not affect the ordering. The compiled CSS ends up containing all discovered class names, usually in alphabetical order.

v3 does not use layers yet, which means its utilities are emitted as unlayered CSS, making them too strong in the compiled output. If you want the BladewindUI styles to be stronger than these, you must either import them using a stronger selector (e.g. `& { ... }`), or start using layers and avoid unlayered styles.

* [What is the order of precedence for CSS?](https://stackoverflow.com/a/79777221/15167500)
* [What is the purpose of the Tailwind `@layer` directive?](https://stackoverflow.com/a/79558193/15167500)

In the `content` property, list every path where TailwindCSS-class–based files can be found. I'm not familiar with BladewindUI, but if it ships with precompiled CSS then you don't need to include the BladewindUI component files; if it doesn't, then you do.

With TailwindCSS v3 and BladewindUI, you can do it something like this:

**CSS entrypoint** (e.g. **resources/css/app.css**)
```css
@layer tailwindcss, bladewindui;

@import url("/vendor/bladewind/css/animate.min.css") layer(bladewindui);
@import url("/vendor/bladewind/css/bladewind-ui.min.css") layer(bladewindui);

@layer tailwindcss {
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
}
```

**Note**: _I assume that the necessary CSS files are placed into the `public/vendor/bladewind/css` directory when using the `publish` command, so they can be loaded from CSS in the following way: `url()`._

**resources/views/app.blade.php**
```html
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Import TailwindCSS with BladewindUI -->
  @vite('resources/css/app.css') <!-- or <link href="{{ asset('css/app.css') }}" rel="stylesheet" /> for Laravel Mix (Webpack) -->
  <script src="{{ asset('vendor/bladewind/js/helpers.js') }}"></script>
</head>
<body>
  ...
</body>
</html>
```

**postcss.config.js**
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  }
}
```

Because of the order of the layers, BladewindUI will always be stronger. If the order is reversed, TailwindCSS will always be stronger.

### TailwindCSS v4

In the case of TailwindCSS v4 the situation is simpler, since it now relies on layers and they actually exist, so you only need to provide an additional layer for BladewindUI.

* [How can I insert a custom layer between TailwindCSS's default base, components and utilities layers?](https://stackoverflow.com/q/79714575/15167500)

**CSS entrypoint** (e.g. **resources/css/app.css**)
```css
@layer theme, base, components, utilities, bladewindui;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
@import url("/vendor/bladewind/css/animate.min.css") layer(bladewindui);
@import url("/vendor/bladewind/css/bladewind-ui.min.css") layer(bladewindui);
```

**Note**: _I assume that the necessary CSS files are placed into the `public/vendor/bladewind/css` directory when using the `publish` command, so they can be loaded from CSS in the following way: `url()`._

**resources/views/app.blade.php**
```html
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Import TailwindCSS with BladewindUI -->
  @vite('resources/css/app.css') <!-- or <link href="{{ asset('css/app.css') }}" rel="stylesheet" /> for Laravel Mix (Webpack) -->
  <script src="{{ asset('vendor/bladewind/js/helpers.js') }}"></script>
</head>
<body>
  ...
</body>
</html>
```

**vite.config.js**
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```
