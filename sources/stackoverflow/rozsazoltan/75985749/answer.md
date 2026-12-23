# Stack Overflow Question 75985749 — Answers

- Question ID: 75985749
- Question title: React components library with tailwind and obfuscated class names
- Question URL: https://stackoverflow.com/questions/75985749/react-components-library-with-tailwind-and-obfuscated-class-names
- Question author: Fausto Sanchez
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79743198
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75985749/react-components-library-with-tailwind-and-obfuscated-class-names/79743198#79743198
- Question author: Fausto Sanchez

### Answer Markdown

For a component library, never include the generated CSS in the package. This leads to code duplication because projects using the library will also use many of the same classes, causing class names like `text-center` or `p-4` to be generated and published twice.

Instead, guide developers on how to bundle your component library - built with TailwindCSS - into their current TailwindCSS project:
* in v3, add the package path to the [`content` property](https://v3.tailwindcss.com/docs/content-configuration#configuring-source-paths);
* from v4 onward, use the [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) to do the same.

> Is there any way I could modify the rollup.config.js file to compile class names to hashes?

The central question - whether you should modify the class names in your package - has a straightforward answer: there's no need. The developers using your components will generate the CSS together with their own project.

## Prefix

If you still insist on including your own generated CSS - although this will add extra cost and network overhead for those using your package - you can apply a prefix to the TailwindCSS class names in the package, making them unique from any other class names.

* [How to add tw- prefix to Tailwind CSS classes in a React Vite project with Tailwind CSS v4?](https://stackoverflow.com/a/79411170/15167500)
* [`prefix` property](https://v3.tailwindcss.com/docs/configuration#prefix) - TailwindCSS v3
* [Using `prefix()` TailwindCSS function](https://tailwindcss.com/docs/upgrade-guide#using-a-prefix) - TailwindCSS v4

## Hashing (Obfuscation)

In your question, you are specifically looking for a solution like this, although I don't think it's necessary (see the beginning of the answer). Nevertheless, if you do want to implement hashing - which can be useful if you don't want to release the actual source code but only the production build - you can do it using Rollup as follows:

### Requirements for  TailwindCSS v3

```none
npm install -D tailwindcss@3 postcss rollup-plugin-postcss autoprefixer  
```

**rollup.config.js**
```js
import postcss from 'rollup-plugin-postcss';

export default {
  input: 'src/index.js',
  output: {
    file: 'dist/bundle.js',
    format: 'cjs',
  },
  plugins: [
    postcss({
      extract: true, // creates an external CSS file
      modules: {
        generateScopedName: '[hash:base64:8]',
      },
      plugins: [require('tailwindcss'), require('autoprefixer')],
    }),
  ],
};
```

### Requirements for TailwindCSS v4

```none
npm uninstall autoprefixer
npm install -D tailwindcss @tailwindcss/postcss postcss rollup-plugin-postcss
```

**rollup.config.js**
```js
import postcss from 'rollup-plugin-postcss';
import tailwindcss from '@tailwindcss/postcss';

export default {
  input: 'src/index.js',
  output: {
    file: 'dist/bundle.js',
    format: 'cjs',
  },
  plugins: [
    postcss({
      extract: true, // creates an external CSS file
      modules: {
        generateScopedName: '[hash:base64:8]',
      },
      plugins: [tailwindcss()],
    }),
  ],
};
```

### How to use hashing both versions

Make sure to use the `*.module.css` extension, and then reference each module's CSS as follows:

**button.module.css**
```css
.button {
  @apply bg-blue-500 text-white font-bold py-2 px-4 rounded;
}

.button-hover {
  @apply hover:bg-blue-600;
}

.button-margin {
  @apply mt-4;
}
```

**button.tsx**
```js
import React from 'react';
import styles from './button.module.css';

export default function Button({ children }) {
  return (
    <button className={`${styles.button} ${styles['button-hover']} ${styles['button-margin']}`}>
      {children}
    </button>
  );
}
```

If you want to declare the main CSS file as a module as well, rename your `globals.css` file to `globals.module.css`. Similarly, importing the module CSS is required in all components; or you can create a central utility function to handle this, and import that utility function in every component.

**css.ts**
```js
// Import your main CSS module
import globals from './globals.module.css';

type CSSModule = Record<string, string>;

/**
 * Takes a list of class names (as template literal) and returns
 * the mapped names from the CSS module.
 */
export function css(styles: TemplateStringsArray, ...vars: any[]): string {
  // Combine template literal parts
  const combined = styles.reduce(
    (acc, str, i) => acc + str + (vars[i] ?? ''),
    ''
  )
    .trim()
    .split(/\s+/); // split into individual class names

  // Map each class name to the hashed class name from globals.module.css
  const mapped = combined.map((cls) => (globals[cls] ? globals[cls] : cls));

  return mapped.join(' ');
}
```

**button.tsx**
```js
import React from 'react';
import { css } from './css'; // your css.ts utility

export default function Button({ children }: { children: React.ReactNode }) {
  return (
    <button
      className={css`
        bg-sky-600 hover:bg-sky-950 text-blue-50
        py-2 px-4 rounded-md cursor-pointer
      `}
    >
      {children}
    </button>
  );
}
```
