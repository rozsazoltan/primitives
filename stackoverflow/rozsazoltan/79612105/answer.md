# Stack Overflow Question 79612105 — Answers

- Question ID: 79612105
- Question title: TailwindCSS is not rendering in Next JS
- Question URL: https://stackoverflow.com/questions/79612105/tailwindcss-is-not-rendering-in-next-js
- Question author: Hirdesh prajapati
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79612499
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79612105/tailwindcss-is-not-rendering-in-next-js/79612499#79612499
- Question author: Hirdesh prajapati

### Answer Markdown

### Configuration

#### CSS-first configuration

First, starting from TailwindCSS v4, you no longer need a JavaScript-based configuration. Instead, you can use CSS-first directives.

**./src/css/global.css**
```css
@import "tailwindcss";

/* Although this isn't required by default, unless those folders are listed in your .gitignore file. In v4, sources are detected automatically. */
@source "./app/**/*.{js,ts,jsx,tsx}";
@source "./pages/**/*.{js,ts,jsx,tsx}";
@source "./components/**/*.{js,ts,jsx,tsx}";

@theme {
  --font-inter: "Inter", "sans-serif";

  --color-black-100: #2B2C35;
  --color-primary-blue: #2B59FF;
  --color-primary-blue-100: #F5F8FF;
  --color-secondary-orange: #f79761;
  --color-light-white: rgba(59,60,152,0.03);
  --color-light-white-100: rgba(59,60,152,0.02);
}

@utility bg-hero {
  background-image: url('/hero-bg.png');
}
```

**postcss.config.mjs**
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },    
};

export default config;
```

* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [Adding Custom Styles: Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs

#### JavaScript-based configuration (TailwindCSS v4 is backwards compatible with v3)

However, if you still prefer to use a JavaScript-based configuration, it should not be done the way you attempted. Instead, use the `@config` CSS directive like this:

**./src/css/global.css**
```css
@import "tailwindcss";
@config "./../../tailwind.config.js";
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Starting from v4, this parameter no longer exists. Instead, you must use the @source CSS directive, but only if something isn't automatically detected by v4 due to an exclusion
  // content: [
  //   "./app/**/*.{js,ts,jsx,tsx}",
  //   "./pages/**/*.{js,ts,jsx,tsx}",
  //   "./components/**/*.{js,ts,jsx,tsx}",
  // ],
  theme: {
    extend: {
      // ...
    },
  },
  plugins: [],
};
```

**postcss.config.mjs**
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },    
};

export default config;
```

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

**Note**: _It's important to specify the path to the config file relative to the CSS file._

**Note**: _Officially, the naming convention places config before the file extension in configuration files. Of course, you can still use `config.tailwind.js` if you prefer, but in my answer, I followed the more general `tailwind.config.js` pattern._

* [Why won't HeroUI's component load using Next.js](https://stackoverflow.com/a/79610631/15167500) - StackOverflow

### Automatic Source Detection

As I mentioned, starting from v4, the content property has been removed from the config file, so you can no longer use it. Instead, you must use the `@source` CSS directive - even alongside the config file. However, from v4 onwards, an automatic source detection feature has been integrated, which automatically scans and analyzes all source files except those listed in the `.gitignore` and the `node_modules` folder. For example, if you want to make a package detectable, the `@source` directive can be useful, as it allows you to supplement the automation with the package's file path. You can learn more about this in other more relevant questions:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### Layers

> The `@layer` CSS [at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/At-rule) is used to declare a cascade layer and can also be used to define the order of precedence in case of multiple cascade layers.

* [CSS: `@layer` at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

Although it's not directly related to your question, it might cause issues later. TailwindCSS v4 now uses layers. In CSS, unlayered classes are the most powerful, which means the three unlayered classes you declared could lead to unexpected behavior by overriding virtually everything. It's recommended to place them in the base layer instead:

```css
@layer base {
  .hero {
    @apply flex xl:flex-row flex-col gap-5 relative z-0 max-w-[1440px] mx-auto items-center justify-center;
  }

  .hero__title {
    @apply 2xl:text-[72px] sm:text-[64px] text-[50px] font-extrabold;
  }

  .hero__subtitle {
    @apply text-[27px] text-black-100 font-light mt-5;
  }
}
```

* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow
* [What is the purpose of the TailwindCSS `@layer` directive?](https://stackoverflow.com/a/79558193/15167500) - StackOverflow
* [TailwindCSS v4 custom breakpoint was not successfully applied](https://stackoverflow.com/a/79535531/15167500) - StackOverflow
