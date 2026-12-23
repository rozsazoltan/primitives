# Stack Overflow Question 79820754

- Question ID: 79820754
- Title: Shipping a UI package alongside projects in a monorepo
- URL: https://stackoverflow.com/questions/79820754/shipping-a-ui-package-alongside-projects-in-a-monorepo
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Given a monorepo containing N projects, I wanted to avoid duplicating components, so I thought of creating a dependency package that only ships the components.

However, if I install TailwindCSS in this component package and generate the CSS, then the styling for every component is produced, even if some projects do not use all of the components.

How should an UI package that relies on TailwindCSS be properly connected to a project that also relies on TailwindCSS?

Currently, I installed Vite in both places (the UI package and the project) and connected TailwindCSS using the `@tailwindcss/vite` plugin. I set up the global CSS configuration in both locations. Then, in the project, I reference the package's `dist/index.css` file.

Although the solution works, every utility is output twice: once by `package/ui` and once by the app. For example, `bg-amber-300`, `mt-4`, `pb-4`, etc. If I used them in both `app/src/*.tsx` and `ui/src/*.tsx`, they are generated twice due to the double installation.

```none
monorepo/
├── package.json
├── pnpm-workspace.yaml
├── packages/
│   └── ui/
│       ├── package.json
│       ├── dist/                 // Generated Exports
│       │   ├── generated.css     // Generated CSS by TailwindCSS
│       │   └── ... (components, etc.)
│       ├── src/
│       │   ├── index.ts
│       │   ├── Button.tsx
│       │   └── Input.tsx
│       ├── styles/
│       │   └── index.css    // UI-package-related global CSS
│       └── vite.config.ts
│
└── app/
    ├── package.json
    ├── index.html
    ├── src/
    │   ├── main.tsx
    │   └── App.tsx
    ├── styles/
    │   └── globals.css   // project-specific global CSS
    └── vite.config.ts
```

**pnpm-workspace.yaml**
```yml
packages:
  - 'packages/*'

catalog:
  '@types/node': ^20.19.0
  prettier: 3.5.0
  vite: ^7.0.0
  tailwindcss: ^4.0.0
  '@tailwindcss/vite': ^4.0.0
```

**packages/ui/package.json**
```json
{
  "name": "@monorepo/ui",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./styles": "./dist/generated.css"
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "vite build && tsc --emitDeclarationOnly",
    "dev": "vite build --watch"
  },
  "dependencies": {
    "tailwindcss": "catalog:*"
    // ... (other React/other framework deps; not related for question)
  },
  "devDependencies": {
    "@tailwindcss/vite": "catalog:*",
    "@types/node": "catalog:",
    "vite": "catalog:"
  }
}
``` 

**app/package.json**
```json
{
  "name": "my-app-1",
  "dependencies": {
    "@dev/ui": "workspace:*",
    "tailwindcss": "catalog:*"
    // ... (other React/other framework deps; not related for question)
  },
  "devDependencies": {
    "@tailwindcss/vite": "catalog:*",
    "@types/node": "catalog:",
    "vite": "catalog:"
  }
}
``` 

**packages/ui/src/index.ts**
```js
// Export all components
export { default as Button } from './Button';
export { default as Input } from './Input';

// Export CSS as generated.css by TailwindCSS
import '../styles/index.css';
```

**packages/ui/styles/index.css**
```css
@import "tailwindcss";

@source "./../src"; /* added packages/ui/src to sources */
```

**app/styles/globals.css**
```css
@import "tailwindcss";
@import "@monorepo/ui/styles"; /* added UI package generated CSS */

@source "./../src"; /* added app/src to sources */
```
