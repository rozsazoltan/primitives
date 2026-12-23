# Stack Overflow Question 79562593 — Answers

- Question ID: 79562593
- Question title: Electron-vite + React + Tailwindcss v4
- Question URL: https://stackoverflow.com/questions/79562593/electron-vite-react-tailwindcss-v4
- Question author: BigBoss9324
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79562636
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79562593/electron-vite-react-tailwindcss-v4/79562636#79562636
- Question author: BigBoss9324

### Answer Markdown

I see that the `quick-start` you're using is a less maintained package. I would follow the official guides for installing Electron + Vite + React + TailwindCSS v4, as follows.

### Create Electron project with React by Vite

Run the installation command, where you specify your project name: the command will create the project in a folder with that name. Select the "Others" option. At this point, you can choose from several installation kits, and by default, you'll find the one for "Electron". Select "Electron". Now you can specify the framework you want to use, which is "React". Your project will be created with TypeScript by default. Once the installation is complete, you're done.

```none
npm create vite@latest my-electron-vite-project

? Select a framework: › - Use arrow-keys. Return to submit.
    Vanilla
    Vue
    React
    Preact
    Lit
    Svelte
❯   Others

? Select a variant: › - Use arrow-keys. Return to submit.
    Extra Vite Starters (create-vite-extra) ↗
❯   Electron (create-electron-vite) ↗

# Choose your preferred front-end framework language
? Project template: › - Use arrow-keys. Return to submit.
    Vue
❯   React
    Vanilla

# Enter the project to download dependencies and run them
cd my-electron-vite-project
npm install
npm run dev
```

* [Scaffolding your first Vite project](https://electron-vite.github.io/guide/getting-started.html#scaffolding-your-first-vite-project) - Electron Vite Docs

Now, you should have a `vite.config.ts` file like this:
```js
import { defineConfig } from 'vite'
import electron from 'vite-plugin-electron'
import react from '@vitejs/plugin-react'

export default {
  plugins: [
    react(),
    electron({
      main: {
        entry: 'electron/main.ts',
      },
      preload: {
        input: path.join(__dirname, 'electron/preload.ts'),
      },
      renderer: process.env.NODE_ENV === 'test'
        ? undefined
        : {},
    }),
  ],
}
```

### Install TailwindCSS v4 with Vite

You just need to install TailwindCSS in Vite using the @tailwindcss/vite plugin.

```none
npm install tailwindcss @tailwindcss/vite
```

**vite.config.ts**
```js
import { defineConfig } from 'vite'
import electron from 'vite-plugin-electron'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // import here

export default {
  plugins: [
    tailwindcss(), // use here
    react(),
    electron({
      main: {
        entry: 'electron/main.ts',
      },
      preload: {
        input: path.join(__dirname, 'electron/preload.ts'),
      },
      renderer: process.env.NODE_ENV === 'test'
        ? undefined
        : {},
    }),
  ],
}
```

**global.css**
```css
@import "tailwindcss";
```

* [Get started TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
