# Stack Overflow Question 76523156 — Answers

- Question ID: 76523156
- Question title: component is not defined, Vue
- Question URL: https://stackoverflow.com/questions/76523156/component-is-not-defined-vue
- Question author: arman0182
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76523342
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76523156/component-is-not-defined-vue/76523342#76523342
- Question author: arman0182

### Answer Markdown

## Reflection on your code

You have created an **empty** application using `const app = createApp({})`. Within this empty application, you declared the `follow-button` component using `app.component('follow-button', FollowButton)`.

Now, you want to use the component, but there is no place to do so because the application you created is "empty" as indicated by the empty object `{}`.

### Solution # 1

Instead, you can create an `App.vue` file that will serve as the foundation for your Vue application: `const app = createApp(App)`.

[Vue Playcode for Example](https://playcode.io/1511917)

```js
// app.js

import { createApp } from 'vue';
import App from './App.vue';
import FollowButton from './components/FollowButton.vue';

const app = createApp(App);

app.component('follow-button', FollowButton);

app.mount('#app');
```

```html
<!-- App.vue - Example... -->
<template>
  <h1>Hello Vue 3</h1>
  <follow-button />
</template>
```


### Solution # 2

Alternatively, you can simply declare a `template` where you can use the `follow-button` component.

[Vue Playcode for Example](https://playcode.io/1511930)

```js
// app.js

import { createApp } from 'vue';
import FollowButton from './components/FollowButton.vue';

const app = createApp(FollowButton);

app.mount('#app');
```
