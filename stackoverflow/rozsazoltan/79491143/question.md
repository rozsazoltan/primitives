# Stack Overflow Question 79491143

- Question ID: 79491143
- Title: Tailwind classes not compiled for storybook in NX, module federation, react setup
- URL: https://stackoverflow.com/questions/79491143/tailwind-classes-not-compiled-for-storybook-in-nx-module-federation-react-setu
- Question author: Claus Marín Kaiser
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

We are implementing Storybook for our UI library within our ModuleFederation micro-frontend NX workspace.
The library is build with React and everything works smoothly when serving, building and testing the app.

However.. Now we are integrating Storybook as part of our UI testing and documentation strategy and non of the tailwind utilities, classes or components are compiled for the storybook.

Storybook is running, the stories and components are correctly rendered, all css vars specified in the global.css are available. But no utility classes.

```
// .storybook/main.ts

import type { StorybookConfig } from '@storybook/react-vite';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';


const config: StorybookConfig = {
  stories: ['../src/app/**/*.@(mdx|stories.@(js|jsx|ts|tsx))'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  viteFinal: async (config) =>
    mergeConfig(config, {
      plugins: [react(), nxViteTsPaths()],
    }),
};

export default config;
```

```
// .storybook/preview.ts

import type { Preview } from '@storybook/react';
import './tailwind-import.css';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
```

```
// src/styles/global.css

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    // css vars for theming ...
  }
}

@layer utilities {
  // custom utilities ...
}
```

```
// postcss.config.js

const { join } = require('path');

module.exports = {
  plugins: {
    tailwindcss: {
      config: join(__dirname, 'tailwind.config.js'),
    },
    autoprefixer: {},
  },
};
```

```
// tailwind.config.js

const plugin = require('tailwindcss/plugin');


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './apps/**/*.{ts,tsx,html}',
    './host/**/*.{ts,tsx,html}',
  ],
  theme: {
    // theme settings...
  },
  plugins: [
    plugin(function({
      addUtilities,
      addComponents,
      theme,
    }) {
      // custom utilities and components settings...
    }),
  ],
};
```

For the sake of testing the storybook setup, all stories are within the existing functional micro frontends within `host/...` and `app/...`

The config files are defined on root level and each microApp inherits the configs with possibility for extending. Currently they only extend as everything BUT storybook works with the expected tailwind classes being compiled.

Tried to set specific styles (eg. body { background: cyan }) within global.css which was reflected in storybook. So the import works.

Tried to add an aggressive safelist to the tailwind.config.js

```
safelist: [
  {
    pattern: /^(.*?)/,
  },
],
```

Tried to utilise storybook-react-rsbuild as our workspace is running on rspack. Same issue is present.

Tried adding postcss plugin to storybook as described here: https://stackoverflow.com/questions/65495912/storybook-tailwind-how-should-i-add-tailwind-to-storybook
