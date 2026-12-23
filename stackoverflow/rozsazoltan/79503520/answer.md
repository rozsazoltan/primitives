# Stack Overflow Question 79503520 — Answers

- Question ID: 79503520
- Question title: Storybook installation guide is only available for TailwindCSS v3, how can I install it with TailwindCSS v4?
- Question URL: https://stackoverflow.com/questions/79503520/storybook-installation-guide-is-only-available-for-tailwindcss-v3-how-can-i-ins
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79503521
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79503520/storybook-installation-guide-is-only-available-for-tailwindcss-v3-how-can-i-ins/79503521#79503521
- Question author: rozsazoltan

### Answer Markdown

Storybook can be installed in multiple ways. You can use Vite or other tools. With Vite, TailwindCSS v4 can be integrated using the new `@tailwindcss/vite` plugin (without PostCSS). In all other cases, you need to follow the PostCSS installation using the `@tailwindcss/postcss` package.

### Install with TailwindCSS v4 by Vite Plugin

If you are using Storybook with Vite, you can integrate TailwindCSS using the `@tailwindcss/vite` package.

* [Install Storybook with Vite template](https://storybook.js.org/docs/builders/vite) - Storybook Docs
* [`@storybook/builder-vite` package](https://www.npmjs.com/package/@storybook/builder-vite) - npmjs.com

```none
npm install @storybook/builder-vite --save-dev
```

After following the Vite installation guide, you will have a project with the Vite + (React/Vue/Angular/etc.) combination. This is how we can integrate TailwindCSS in the following steps.

* [Get started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs

To do this, we need to install the following packages:
```none
npm install tailwindcss @tailwindcss/vite
```

> Out of the box, Storybook's Vite builder includes a set of configuration defaults for the supported frameworks, which are merged alongside your existing configuration file. For an optimal experience when using the Vite builder, we recommend applying any configuration directly inside Vite's configuration file (i.e., `vite.config.js|ts`).
> <hr>
> 
> Source: [Vite Configuration](https://storybook.js.org/docs/builders/vite#configuration) - Storybook

Next, the Vite plugin needs to be added to the Vite configuration. Storybook recommends using the `vite.config.js|ts` file for this. Alternatively, it can also be implemented in the `.storybook/main.js|ts` file.

**vite.config.ts**
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```

* [Provide Tailwind to stories](https://storybook.js.org/recipes/tailwindcss#2-provide-tailwind-to-stories) - Storybook Docs

**./src/tailwind.css**
```css
@import "tailwindcss";
```

And reference to CSS in **.storybook/preview.js**:
```js
import '../src/tailwind.css';
```

Except if you're using Angular, then in **angular.json**:
```json
{
 "storybook": {
    "builder": "@storybook/angular:start-storybook",
    "options": {
      "browserTarget": "my-default-project:build",
      "styles": ["src/tailwind.css"]
    }
  } 
}
```


### Install with TailwindCSS v4 by PostCSS Plugin

If you are using Storybook with Next.js, Webpack, or any other method, you can use PostCSS and integrate TailwindCSS v4 through the `@tailwindcss/postcss` package.

* [Install Storybook with Next.js template](https://storybook.js.org/docs/get-started/frameworks/nextjs) - Storybook Docs
* [`@storybook/nextjs` package](https://www.npmjs.com/package/@storybook/nextjs) - npmjs.com

```none
npm install --save-dev @storybook/nextjs
```

After following the Next.js installation guide, you will have a project with the PostCSS with Next.js/etc. combination. This is how we can integrate TailwindCSS in the following steps.

* [Get started TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
* [PostCSS with Next.js](https://storybook.js.org/docs/get-started/frameworks/nextjs#postcss) - Storybook Docs

> Next.js lets you [customize PostCSS config](https://nextjs.org/docs/pages/building-your-application/configuring/post-css). Thus this framework will automatically handle your PostCSS config for you.

To do this, we need to install the following packages:
```none
npm install tailwindcss @tailwindcss/postcss postcss
```

> It is also possible to configure PostCSS with a postcss.config.js file, which is useful when you want to conditionally include plugins based on environment.
>
> Do **not use `require()`** to import the PostCSS Plugins. Plugins must be provided as strings.

**postcss.config.js**
```js
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}
```

or when use Webpack configuration in **./storybook/main.ts**:
```js
import type { StorybookConfig } from '@storybook/angular'

export default {
  webpackFinal: async (config) => {
    config.module?.rules?.push({
      test: /\.css$/,
      exclude: /node_modules/,
      use: [
        {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              plugins: ['@tailwindcss/postcss'],
            },
          },
        },
      ],
    })
    return config
  },
} satisfies StorybookConfig
```

* [Provide Tailwind to stories](https://storybook.js.org/recipes/tailwindcss#2-provide-tailwind-to-stories) - Storybook Docs

**./src/tailwind.css**
```css
@import "tailwindcss";
```

And reference to CSS in **.storybook/preview.js**:
```js
import '../src/tailwind.css';
```
