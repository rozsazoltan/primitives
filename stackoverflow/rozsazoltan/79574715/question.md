# Stack Overflow Question 79574715

- Question ID: 79574715
- Title: How to bundle Tailwind CSS styles in Published Component Library?
- URL: https://stackoverflow.com/questions/79574715/how-to-bundle-tailwind-css-styles-in-published-component-library
- Question author: Yahia
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

We’re building a UI component library on top of the Radix UI by using React, Vite, and Tailwind CSS. We're using a storybook to simulate the scenarios for the different components. 

However, once we publish and _**install the package**_ in _another project_, _the styles don’t apply_ unless we manually import each CSS file inside `node_module` like this:
```js
import '../node_modules/@name-ui/button/dist/styles.css';
```

On top of that, when using components like `<Button />`, TypeScript doesn’t suggest prop values such as `variant`, `colorVariant`, or `size`!!! We suspect it’s related to how the types are exported or consumed from the package.
Here’s a _StackBlitz reproduction_ of the issue:

👉 https://stackblitz.com/edit/styles-bundle-problem?file=src%2FApp.tsx&terminal=dev

#### UPDATED:
**package.json** for my ui library project
```json
{
    "name": "fib-ui",
    "version": "0.1.0-rc.5",
    "main": "index.js",
    "workspaces": [
        "packages/*/*"
    ],
    "scripts": {
        "test": "vitest",
        "lint": "eslint packages --ext .js,.ts,.tsx",
        "types:check": "tsc --skipLibCheck --noEmit",
        "build": "node build.mjs",
        "publish:stable": "yarn bump:stable && yarn clean && yarn build && yarn workspaces foreach -vW --exclude primitives --exclude ssr-testing npm publish --tolerate-republish --access public",
        "publish:next": "yarn bump:next && yarn clean && yarn build && yarn workspaces foreach -vW --exclude primitives --exclude ssr-testing npm publish --tolerate-republish --access public --tag next",
        "clean": "yarn workspaces foreach -pvW --exclude primitives --exclude ssr-testing run clean",
        "reset": "yarn clean && rm -rf node_modules .yarn/cache",
        "dev": "storybook dev -p 6006",
        "storybook:build": "storybook build",
        "bump:stable": "yarn version apply --all",
        "bump:next": "yarn version apply --all --prerelease",
        "bump:check": "yarn version check"
    },
    "repository": "https://github.com/name/c-ui.git",
    "author": "Name <dev@name.iq>",
    "license": "MIT",
    "dependencies": {
        "class-variance-authority": "^0.7.1",
        "clsx": "^2.1.1",
        "react": "^18.3.1",
        "react-dom": "^18.3.1",
        "tailwind-merge": "^3.0.2"
    },
    "devDependencies": {
        "@chromatic-com/storybook": "^3.2.6",
        "@storybook/addon-actions": "^8.6.6",
        "@storybook/addon-essentials": "^8.6.6",
        "@storybook/addon-interactions": "^8.6.6",
        "@storybook/addon-links": "^8.6.6",
        "@storybook/addon-onboarding": "^8.6.6",
        "@storybook/addon-storysource": "^8.6.6",
        "@storybook/blocks": "^8.6.6",
        "@storybook/react": "^8.6.6",
        "@storybook/react-vite": "^8.6.6",
        "@storybook/test": "^8.6.6",
        "@types/react": "^18.3.18",
        "@types/react-dom": "^18.3.5",
        "autoprefixer": "^10.4.21",
        "esbuild": "0.25.1",
        "glob": "^11.0.1",
        "postcss": "^8.5.3",
        "prettier": "^3.5.3",
        "prettier-plugin-tailwindcss": "^0.6.11",
        "storybook": "^8.6.6",
        "tailwindcss": "^3.4.17",
        "tailwindcss-animate": "^1.0.7",
        "tsup": "8.4.0",
        "typescript": "^5.8.2",
        "vite": "^6.2.2",
        "vite-tsconfig-paths": "^5.1.4"
    },
    "packageManager": "yarn@4.4.1",
    "stableVersion": "0.0.0"
}

```
