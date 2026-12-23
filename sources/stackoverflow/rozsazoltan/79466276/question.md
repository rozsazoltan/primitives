# Stack Overflow Question 79466276

- Question ID: 79466276
- Title: Tailwind v4 CSS Variables Not Recognized when bundled
- URL: https://stackoverflow.com/questions/79466276/tailwind-v4-css-variables-not-recognized-when-bundled
- Question author: Tomas Duarte
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

We have a component library built with Vite's library mode, which uses Tailwind v4 for styling. The library defines custom colors via CSS variables, and everything works correctly within the library itself.

However, when we use this component library in another project (bundled with vite), the custom colors are not being recognized. It seems like the CSS variables are either missing or not being applied properly.

`brand-orange-900` for example doesn't work when using the library.

Has anyone encountered this issue before? Any insights on how to ensure Tailwind's CSS variables are correctly included when using a library built with Vite?

Versions:
 - Tailwind 4.0.7
 - React 19.0.0
 - Vite 6.1.0


**vite.config.js**
```js
export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: './tsconfig.app.json',
      exclude: ['src/components/**/*.stories.*'],
      insertTypesEntry: true,
    }),
    preserveDirectives(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main.ts'),
      name: 'main',
      formats: ['es'],
      fileName: 'main',
    },
    rollupOptions: {
      external: [...Object.keys(peerDependencies)],
      output: {
        banner: '"use client";',
        globals: {
          react: 'React',
          'react/jsx-runtime': 'react/jsx-runtime',
          'react-dom': 'ReactDOM',
          tailwindcss: 'tailwindcss',
        },
      },
    },
    target: 'esnext',
    sourcemap: true,
  },
});
```

**global.css**
```css
@import 'tailwindcss';

/* we tried with :root, also didn't work */
@theme {
  /* shortned here to not paste everything */
  --brand-orange-900: hsla(38, 96%, 45%, 1);
  --brand-orange-100: hsla(38, 90%, 85%, 1);
}
```

**package.json** exports (from the component library):
```json
"type": "module",
"main": "dist/main.js",
"types": "dist/main.d.ts",
"files": [
  "dist"
],
"exports": {
  "./global.css": "./src/global.css"
},
```
