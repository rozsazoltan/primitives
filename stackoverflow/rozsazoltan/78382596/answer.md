# Stack Overflow Question 78382596 — Answers

- Question ID: 78382596
- Question title: Trouble with vite-plugin-markdown: Config Loading Error
- Question URL: https://stackoverflow.com/questions/78382596/trouble-with-vite-plugin-markdown-config-loading-error
- Question author: 소고기얌
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78382748
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78382596/trouble-with-vite-plugin-markdown-config-loading-error/78382748#78382748
- Question author: 소고기얌

### Answer Markdown

### Setup

The documentation suggests that all modes are imported by default, but in reality, you need to list the ones you require. For Vue, it could be the three I've mentioned, but you can check the rest in the documentation.

```
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { plugin as markdownPlugin, Mode } from "vite-plugin-markdown";

export default defineConfig({
  plugins: [
    vue(),
    markdownPlugin({
      mode: [Mode.MARKDOWN, Mode.HTML, Mode.VUE], // here need define modes
    }),
  ],
});
```

- [Without modes](https://i.sstatic.net/IJV5R.png)
- [With modes](https://i.sstatic.net/jBaoK.png)


### Get Markdown

Follow the [`Mode.MARKDOWN`](https://www.npmjs.com/package/vite-plugin-markdown#modemarkdown) description:

```js
import { markdown as Terms1_MARKDOWN } from '@/assets/terms/terms1.md';
```

```html
<textarea class="terms" cols="60" rows="40">{{ Terms1_MARKDOWN }}</textarea>
```

### HTML from Markdown

For generating HTML from Markdown, follow the instructions of [`Mode.HTML`](https://www.npmjs.com/package/vite-plugin-markdown#modehtml):

```js
import { html as Terms1_HTML } from '@/assets/terms/terms1.md';
```

```html
<div v-html="Terms1_HTML" />
```

### Vue Component

When using Vue, instead of HTML, you can also import Vue components. Follow the [`Mode.VUE`](https://www.npmjs.com/package/vite-plugin-markdown#modevue) description:

```js
import { VueComponent } from '@/assets/terms/terms1.md';
```

```html
<VueComponent />
```
