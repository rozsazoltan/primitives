# Stack Overflow Question 77792682 — Answers

- Question ID: 77792682
- Question title: Redirecting of HTTP request on Vite-Vue app - DEV mode
- Question URL: https://stackoverflow.com/questions/77792682/redirecting-of-http-request-on-vite-vue-app-dev-mode
- Question author: Wojciech
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77793555
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77792682/redirecting-of-http-request-on-vite-vue-app-dev-mode/77793555#77793555
- Question author: Wojciech

### Answer Markdown

In any case, you need a path different from the root (since from the root, the website's assets such as CSS, JS, and other files are loaded).

* [Up to Vite 5.x: `server.proxy.rewirte`](https://vite.dev/config/server-options#server-proxy) - Vite 5.x Docs
* [Latest: `server.proxy.rewrite`](https://vite.dev/config/server-options#server-proxy) - Vite Docs
* [vitejs/vite `ProxyOptions` `rewrite`](https://github.com/vitejs/vite/blob/89eea020a3723276495b950542e1c71f4ced781a/packages/vite/src/node/server/middlewares/proxy.ts#L17) - GitHub
* [Informative proxy explanation](https://github.com/vitejs/vite/pull/10831/files/7791c077368019824526c21acf39dcd4f028e0c9#diff-8ff2c95ceb1f69cc253c7f807c5a0749c92fa022c0469374c5ccd240cf5d508f) - GitHub

```js
export default defineConfig({
  server: {
    proxy: {
      // With options:
      // http://localhost:5173/api/users
      //   -> http://localhost:5815/users
      '/api': {
        target: 'http://localhost:5815',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // It removes the /api from the request address, so it will truly be used only for differentiation
      },
    },
  },
})
```

Every address associated with `/api` will be redirected to `localhost:5815`. In the example, you see accessing `localhost:5815/some-endpoint`:

If the request is not made with the prefix set in the proxy, it will not work. You must assign a prefix from the `server.host` to every proxy.

```js
// Before (NOT WORKING)
// The proxy cannot be recognized without a prefix.
axios.get('/some-endpoint') // With what you are currently trying, it will never work from the root
// Call http://localhost:5173/some-endpoint (Vite Host)
```

IMPORTANT: You must use the `server.host + /api` prefix so that the proxy can redirect the request during operation.

```js
// After (SUCCESSFULLY)
axios.get('/api/some-endpoint') // With the /api proxy route defined now, it works
// Call http://localhost:5815/some-endpoint (Your Custom API)
```

How can this target proxy address be modified in the live production version? Simply check whether Vite is currently running in dev or prod mode. Accordingly, the address can be dynamically set.

```js
const API_URI = process.env.NODE_ENV === 'production'
  ? 'http://example.com'    // in prod
  : 'http://localhost:5815' // in dev

export default defineConfig({
  server: {
    // (DEV MODE) With options:
    // http://localhost:5173/api/users
    //   -> http://localhost:5815/users
    //
    // (PROD MODE) With options:
    // http://yourdomain.com/api/users
    //   -> http://example.com/users
    proxy: {
      '/api': {
        target: API_URI,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
```
