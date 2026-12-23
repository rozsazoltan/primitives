# Stack Overflow Question 79745571

- Question ID: 79745571
- Title: How to package a standalone Tailwind v4 component (with tsup) without conflicting with host app styles?
- URL: https://stackoverflow.com/questions/79745571/how-to-package-a-standalone-tailwind-v4-component-with-tsup-without-conflictin
- Question author: Muhammad Sikandar Subhani
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m creating a reusable component library with **`tsup`** to share common UI elements across my Next.js projects (for example, a Footer).

The Footer works fine in my base app. But when I publish it as an npm package and install it in another app:

* If I don’t import the package CSS → the component layout is broken.
* If I import the package CSS → the host app’s global styles get distorted (my package overrides host styles).

I’m using **Tailwind CSS v4** (which uses `@import 'tailwindcss'`, not a `tailwind.config.js`).

---

**Example footer component (`Footer.tsx`):**

```tsx
export function Footer() {
  return (
    <footer className="bg-black text-white responsive-pad">
      <p className="text-3xl font-bold">Ready to get started?</p>
    </footer>
  );
}
export default Footer;
```

**Package CSS (`globals.css`):**

```css
@import 'tailwindcss';

@theme {
  --color-primary: #ffde00;
  --color-dark-gray: #222222;
}

@utility responsive-pad {
  @apply px-6 xs:px-8 sm:px-12 lg:px-16;
}
```

When I import `globals.css` from my package in the host app (e.g., `app/layout.tsx`), the host’s styles are distorted because my package injects global utilities/themes.

---

**Build config (`tsup.config.ts`):**

```ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/exports-server.ts', 'src/exports-client.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: [
    'react',
    'react-dom',
    '@tryghost/admin-api',
    '@tryghost/content-api',
  ],
  outDir: 'dist',
  tsconfig: './tsconfig.build.json',
});
```

---

**Project structure:**

```
.
├── package.json
├── tsup.config.ts
├── src
│  ├── exports-client.ts
│  ├── exports-server.ts
│  ├── exports.ts
│  └── library
│     ├── components
│     │  ├── navigation
│     │  │  ├── Footer.tsx
│     │  │  └── ...
│     │  └── ...
│     ├── icons
│     │  └── Icons.tsx
│     ├── styles
│     │  ├── breakpoints.css
│     │  └── globals.css
│     └── utils
│        └── ...
└── tailwind.config.js
```

---

**My goal:**
I want the package to be **fully standalone**:

* Consumers should be able to `import { Footer } from "@myorg/ui"` and it “just works.”
* The package CSS should only affect the component itself.
* No conflicts or overrides in the host app’s styles.

---

**Question:**
What’s the best way to package Tailwind v4 components with `tsup` so that:

1. The CSS is bundled and scoped to the component (not global).
2. The host app’s Tailwind setup is untouched.
3. Components can be used in isolation without requiring consumers to import global styles from the package.



**What I tried:**
I separated the CSS for the Footer and applied it inside the component library.

**What I expected:**
That importing the library in the host app would render the Footer with its own styles without interfering with the host app.

**What actually happened:**
It worked during development, but after building the host app the CSS became distorted and caused layout/style conflicts.
