# Stack Overflow Question 77697532

- Question ID: 77697532
- Title: serving static assets from publicdir not working
- URL: https://stackoverflow.com/questions/77697532/serving-static-assets-from-publicdir-not-working
- Question author: Alex
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Not sure if the problem is related to `vuejs` or the `vite` itself.. I have static images that are never changed. However referencing these resources dynamically from the component - results in file not found error..

`MyComponent.vue`

```html
<script setup lang="ts">
const { coinName } = defineProps({
  coinName: {
    type: String,
    required: true
  }
})

const iconSrc = '/assets/img/coins/' + coinName + '.svg'
//const iconSrc = new URL('./assets/img/coins/' + coinName + '.svg', import.meta.url).href
//const iconSrc = new URL('../assets/img/coins/' + coinName + '.svg', import.meta.url).href
//const iconSrc = new URL('./../../assets/img/coins/' + coinName + '.svg', import.meta.url).href
</script>

<template>
  <img :src="iconSrc" alt="" />
</template>

<style scoped></style>
```

the error I am getting is

> GET http://localhost:5173/assets/img/coins/BNB.svg 404 (Not Found)

no matter which `iconSrc` is used..

as per [documentation][1] I have configured the `publicDir` property for `vite`

> Directory to serve as plain static assets. Files in this directory are served at / during dev and copied to the root of outDir during build, and are always served or copied as-is without transform. The value can be either an absolute file system path or a path relative to project root.

`vite.config.ts`

```
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command, mode }) => {
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    publicDir: 'public'
  }
})

```

the project structure is pretty much as in default `vuejs3`starter template:

```
/dist
/src
/public
/public/favicon.ico
/public/assets/img/coins/bnb.svg
/public/assets/img/coins/eth.svg
/index.html
/vite.config.ts

```

as you see I have placed the static images into the public folder so I should be able to access them by a path relative to public folder, i.e. `/assets/img/coins/bnb.svg` but it does not seems to be working when serving the content with `npm run dev` command.

The only thing that seems to work is if I run the `npm run build` then in the `dist` folder, the distributed version of the app contains the necessary images in the given location..

Why aren't the files found during the serve?

  [1]: https://vitejs.dev/config/shared-options#publicdir
