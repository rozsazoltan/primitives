# Stack Overflow Question 77792682

- Question ID: 77792682
- Title: Redirecting of HTTP request on Vite-Vue app - DEV mode
- URL: https://stackoverflow.com/questions/77792682/redirecting-of-http-request-on-vite-vue-app-dev-mode
- Question author: Wojciech
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to change base URL of HTTP requests from host address of Vite.js app (`http://localhost:5173`) to host address of my ASP .NET API (`http://localhost:5815`) on dev mode (`npm run dev`).
 
[![enter image description here][1]][1]

But I have such error during run of my Vite-Vue app after apply proxy to redirecting requests:

[![enter image description here](https://i.sstatic.net/rHW6M.png)](https://i.sstatic.net/rHW6M.png)

My vite.config.js file:


```
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  build: {
    cssCodeSplit: false,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/': {
        target: 'http://localhost:5815',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\//, '')
      }
    }
  }
})

```

I also tried such `vite.config.js`
```js
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  build: {
    cssCodeSplit: false,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5815',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

Result was that:

[![enter image description here][2]][2]

What I should do in order to redirect all of my HTTP requests from 
`localhost:5173` to `localhost:5815` during run my in dev mode (`npm run dev`)?

I mention only that similar project with only Vue.js, worked with this `vue.config.js`:
```js
const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  devServer: {
    proxy: 'http://localhost:5815',
  },
});
```


  [1]: https://i.sstatic.net/jJJad.png
  [2]: https://i.sstatic.net/D1HFn.png
