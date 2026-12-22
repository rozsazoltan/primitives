# Stack Overflow Question 76037337 — Answers

- Question ID: 76037337
- Question title: PrimeVue theme change
- Question URL: https://stackoverflow.com/questions/76037337/primevue-theme-change
- Question author: dymek662
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76037735
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76037337/primevue-theme-change/76037735#76037735
- Question author: dymek662

### Answer Markdown

Your solution is almost correct. You just didn't understand the use of the `<link>` `id`, but no problem, let me quickly summarize it for you:

### 1.) Need a new reference element to theme css file.

> Second part is making the theme.css accessible via a link element...

```html
<!-- Add default theme url to href | now default is light -->
<link id="id-to-link" rel="stylesheet" href="/themes/lara-light-purple/theme.css">
```

### 2.) Use `your-id` in function as 3rd parameter.

> ...so that the id of the link can be provided as the **3rd parameter** to the changeTheme function.

```js
// if current theme is dark
const selectLightTheme = () => {
    // 1. Current theme name
    // 2. Next theme name
    // 3. id of <link>, what reference to where set theme css file
    PrimeVue.changeTheme('lara-dark-purple', 'lara-light-purple', 'id-to-link', () => {});    
}

// if current theme is light
const selectDarkTheme = () => {
    // 1. Current theme name
    // 2. Next theme name
    // 3. id of <link>, what reference to where set theme css file
    PrimeVue.changeTheme('lara-light-purple', 'lara-dark-purple', 'id-to-link', () => {});
}
```

Source from documentation: https://v3.primevue.org/theming/

## How to make dynamically?

```html
<!-- Add default theme url to href | now default is light -->
<link id="id-to-link" rel="stylesheet" href="/themes/lara-light-purple/theme.css">
```
```js
import { ref } from 'vue';
import { usePrimeVue } from 'primevue/config';

// set default theme folder-name to currentTheme
const currentTheme = ref('lara-light-purple'); // lara-light-purple or lara-dark-purple (1st parameter)

const PrimeVue = usePrimeVue();

// change current theme to next
const toggleTheme = () => {
    // What is next theme? (2nd parameter)
    let nextTheme = 'lara-light-purple';
    if (currentTheme.value === 'lara-light-purple') nextTheme = 'lara-dark-purple';
    else if (currentTheme.value === 'lara-dark-purple') nextTheme = 'lara-light-purple';

    // 1. Current theme name
    // 2. Next theme name
    // 3. id of <link>, what reference to where set theme css file --> fix, single id to <link>
    PrimeVue.changeTheme(currentTheme.value, nextTheme, 'id-to-link', () => {});    

    // So current theme now:
    currentTheme.value = nextTheme;
}
```

### CDN Live Example

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    // CDN Vue Import
    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        // set default theme folder-name to currentTheme
        const currentTheme = ref('lara-light-purple'); // lara-light-purple or lara-dark-purple (1st parameter)

        // const PrimeVue = usePrimeVue(); // If I were not using CDN, my PrimeVue variable would not exist yet. In that case, I would need to declare it with the usePrimeVue() function loaded from primevue/config

        // change current theme to next
        const toggleTheme = () => {
          // What is next theme? (2nd parameter)
          let nextTheme = 'lara-light-purple';
          if (currentTheme.value === 'lara-light-purple') nextTheme = 'lara-dark-purple';
          else if (currentTheme.value === 'lara-dark-purple') nextTheme = 'lara-light-purple';

          // PrimeVue.changeTheme('lara-light-purple', 'lara-dark-purple', 'id-to-link', () => {});
          // --> The usePrimeVue() function is not available in the CDN version, so I am currently implementing a native JS solution in place of changeTheme (the only additional task is to ensure the FULL URL for both templates)
          // Native JS Solution:
          document.getElementById('id-to-link').href = `https://cdn.jsdelivr.net/npm/primevue@3.32.2/resources/themes/${nextTheme}/theme.css`

          // So current theme now:
          currentTheme.value = nextTheme;
        }

        return { toggleTheme }
      },
      components: {
        "Button": primevue.button,
      },
      template: `
        <Button label="Click to Toggle Theme" @click="toggleTheme" />
      `
    }).mount('#app')

<!-- language: lang-html -->

    <!-- Core Vue -->
    <script src="https://cdn.jsdelivr.net/npm/vue@3.3.12/dist/vue.global.prod.js"></script>

    <!-- Core Primevue -->
    <link href="https://cdn.jsdelivr.net/npm/primevue@3.32.2/resources/primevue.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/primevue@3.44.0/core/core.min.js"></script>

    <!-- Add default theme url to href | now default is light -->
    <link id="id-to-link" rel="stylesheet" href="https://cdn.jsdelivr.net/npm/primevue@3.32.2/resources/themes/lara-light-purple/theme.css">

    <!-- App -->
    <div id="app"></div>

<!-- end snippet -->
