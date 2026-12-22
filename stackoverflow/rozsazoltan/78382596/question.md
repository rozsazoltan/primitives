# Stack Overflow Question 78382596

- Question ID: 78382596
- Title: Trouble with vite-plugin-markdown: Config Loading Error
- URL: https://stackoverflow.com/questions/78382596/trouble-with-vite-plugin-markdown-config-loading-error
- Question author: 소고기얌
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

To create an md file and use it in the parent component, I installed the package as shown below.

```
npm install vite-plugin-markdown --save-dev
```

I also checked the `package.json` file and it was installed properly as shown below.

```json
"vite-plugin-markdown": "^2.2.0",
```

vite.config.ts

```js
import markdownPlugin from 'vite-plugin-markdown';

export default defineConfig({
    plugins: [vue(), markdownPlugin()],
})
```

Why does the error below occur?


> failed to load config from /home/ecoplanet/dev/yerin/wmuWallet/WmuWalletFronted/vite.config.ts
3:06:17 PM [vite] markdownPlugin is not a function
3:06:17 PM [vite] server restart failed


I hope that it will be displayed well by importing it as shown below in the parent component.

```js
import terms1 from '@/assets/terms/terms1.md';
```

```html
<template v-if="termsType === 1">
  <textarea class="terms" cols="60" rows="40">{{ terms1 }}</textarea>
</template>
```
