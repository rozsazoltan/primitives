# Stack Overflow Question 79563642

- Question ID: 79563642
- Title: .ddev, laravel, inertia Uncaught TypeError: Failed to resolve module specifier "vue". Relative references must start with either "/", "./", or "../"
- URL: https://stackoverflow.com/questions/79563642/ddev-laravel-inertia-uncaught-typeerror-failed-to-resolve-module-specifier
- Question author: Mateo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working in a Laravel, Vue.js, Inertia.js application. I'm running my app through `.ddev` during my work when I try to build my assets for production this error:
> Uncaught TypeError: Failed to resolve module specifier "vue". Relative references must start with either "/", "./", or "../"

Just to know if I don't put `manifest.json` as string in there it doe not get generated.

**vite.config.js**
```js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue'
import path from 'path';
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  build: {
    manifest: 'manifest.json',
    rtl: true,
    outDir: 'public/build/',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        assetFileNames: (css) => {
          if (css.name.split('.').pop() == 'css') {
            return 'css/' + `[name]` + '.css';
          } else {
            return 'icons/' + css.name;
          }
       },
        entryFileNames: 'js/' + `[name]` + `.js`,
      },
    },
  },
  plugins: [
    laravel({
      input: [
        'resources/js/app.js',
        'resources/css/app.css',
        'resources/scss/landing.scss',
        'resources/scss/style-preset.scss',
        'resources/scss/style.scss',
        'resources/scss/uikit.scss',
      ],
      refresh: true,
    }),
    vue(),
    viteStaticCopy({
      targets: [
        {
          src: 'resources/plugins',
          dest: 'css'
        },
        {
          src: 'resources/fonts',
          dest: ''
        },
        {
          src: 'resources/images',
          dest: ''
        },
        {
          src: 'resources/js',
          dest: ''
        },
        {
          src: 'resources/json',
          dest: ''
        },
      ],
    })
  ],
  resolve: {
    alias: {
      '~bootstrap': path.resolve(__dirname, 'node_modules/bootstrap'),
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  },
  server: {
    // Respond to all network requests
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    // Defines the origin of the generated asset URLs during development, this must be set to the
    // Vite dev server URL and selected port. In general, `process.env.DDEV_PRIMARY_URL` will give
    // us the primary URL of the DDEV project, e.g. "https://test-vite.ddev.site". But since DDEV
    // can be configured to use another port (via `router_https_port`), the output can also be
    // "https://test-vite.ddev.site:1234". Therefore we need to strip a port number like ":1234"
    // before adding Vites port to achieve the desired output of "https://test-vite.ddev.site:5173".
    origin: `${process.env.DDEV_PRIMARY_URL.replace(/:\d+$/, "")}:5173`,
    // Configure CORS securely for the Vite dev server to allow requests from *.ddev.site domains,
    // supports additional hostnames (via regex). If you use another `project_tld`, adjust this.
    cors: {
      origin: /https?:\/\/([A-Za-z0-9\-\.]+)?(\.ddev\.site)(?::\d+)?$/,
    },
  }
});
```

**app.blade.php**
```html
@vite(['resources/css/app.css', 'resources/js/app.js'])
@inertiaHead
```
