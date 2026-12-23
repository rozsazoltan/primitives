# Stack Overflow Question 78288324 — Answers

- Question ID: 78288324
- Question title: Failed to resolve component: google-pay-button
- Question URL: https://stackoverflow.com/questions/78288324/failed-to-resolve-component-google-pay-button
- Question author: user24059324
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78288460
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78288324/failed-to-resolve-component-google-pay-button/78288460#78288460
- Question author: user24059324

### Answer Markdown

This is a warning. Nevertheless, the element still needs to be generated. The reason for the error is that the `@google-pay/button-element` is not a Vue component, but they are looking for elements named `<google-pay-button>` to display the button.

Vue.js aims to assist development, thus it indicates that `<google-pay-button>` is an undeclared component, confirming if you intended to use it this way. Such specially named elements can be put into an exception list. I will demonstrate how to do this using Vite.

```js
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const customElements = ['google-pay-button'];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // consider any tag with a dash as a custom element
          isCustomElement: (tag) => customElements.includes(tag), // can write any condition here, the key is to cover all your custom components, even if it's as simple as tag.startsWith("google-pay-") or any other
        },
      },
    }),
  ],
});
```

### More information

- [How to set compilerOptions.isCustomElement for VueJS](https://stackoverflow.com/a/71602929/15167500) - StackOverflow answer
