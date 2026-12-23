# Stack Overflow Question 79878284

- Question ID: 79878284
- Title: TailwindCSS styles are not being applied in Storybook within a Turborepo
- URL: https://stackoverflow.com/questions/79878284/tailwindcss-styles-are-not-being-applied-in-storybook-within-a-turborepo
- Question author: brainlesslukas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

# **Problem:**

I have a Turborepo with a `/package` that contains my React components (UI library). In the `/apps` folder, I have my Storybook setup. Storybook itself works correctly and loads the stories as expected. However, when I try to use TailwindCSS for styling, the styles are not being applied.

**/apps/storybook-react/.storybook/preview.ts:**

```
import type { Preview } from "@storybook/react-vite";
import "../../../packages/react/src/styles/tailwind.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export default preview;
```

**/apps/storybook-react/package.json**

```
{
  "name": "storybook-react",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "lint": "eslint .",
    "dev": "storybook dev -p 6006",
    "build": "storybook build"
  },
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
  "devDependencies": {
    "@chromatic-com/storybook": "^5.0.0",
    "@eslint/js": "^9.39.1",
    "@storybook/addon-a11y": "^10.2.1",
    "@storybook/addon-docs": "^10.2.1",
    "@storybook/react-vite": "^10.2.1",
    "@types/node": "^24.10.1",
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.2",
    "eslint": "^9.39.1",
    "eslint-plugin-storybook": "^10.2.1",
    "globals": "^16.5.0",
    "storybook": "^10.2.1",
    "tailwindcss": "^4.1.18",
    "typescript": "~5.9.3",
    "typescript-eslint": "^8.46.4",
    "vite": "^7.2.4"
  }
}
```

**/packages/react/package.json**

```
{
  "name": "@nuvra-ui/react",
  "version": "0.0.2",
  "type": "module",
  "publishConfig": {
    "access": "public"
  },
  "main": "./dist/index.umd.js",
  "module": "./dist/index.es.js",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "peerDependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "@tailwindcss/vite": "^4.1.18",
    "tailwindcss": "^4.1.18"
  },
  "dependencies": {
    "@nuvra-ui/eslint-config": "workspace:*"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@storybook/react": "^10.2.1",
    "@types/node": "^24.10.1",
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "typescript": "~5.9.3",
    "typescript-eslint": "^8.46.4",
    "vite": "npm:rolldown-vite@7.2.5",
    "vite-plugin-dts": "^4.5.4"
  },
  "pnpm": {
    "overrides": {
      "vite": "npm:rolldown-vite@7.2.5"
    }
  }
}
```

**/packages/react/src/styles/tailwind.css**

```
@import "tailwindcss";
```

**/packages/react/vite.config.ts**
```
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [react(), tailwindcss(), dts()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "Nuvra-UI",
      fileName: (format) => `index.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
```

[In the browser, I can see the CSS classes, but no styles are being applied.](https://i.sstatic.net/65zz36GB.png)

I’d greatly appreciate a quick solution.
