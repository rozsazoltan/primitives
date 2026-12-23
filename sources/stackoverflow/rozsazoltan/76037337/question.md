# Stack Overflow Question 76037337

- Question ID: 76037337
- Title: PrimeVue theme change
- URL: https://stackoverflow.com/questions/76037337/primevue-theme-change
- Question author: dymek662
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Apparently, in the last few PrimeVue updates there has been a `PrimeVue.changeTheme()` method that I would very much like to use. The documentation says that two things are required.

1. copying the selected themes from the PrimeVue `resources/themes` folder and placing them under the public folder.
2. In the `index.html` file, create links to these styles along with giving them an ID so that this ID is later passed to the function.

So that's what I did but the solution doesn't quite work, perhaps I'm misunderstanding something.
Link to docs: https://v3.primevue.org/theming/

index.html file:
   
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <link rel="icon" href="/favicon.ico">
    <link id="lara-dark-purple-link" rel="stylesheet" href="/themes/lara-dark- 
    purple/theme.css">
    <link id="lara-light-purple-link" rel="stylesheet" href="/themes/lara-light- 
    purple/theme.css">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vite App</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

Here is code from component which hold buttons with theme changing:
```html
<script setup>
import { onMounted } from 'vue';
import { usePrimeVue } from 'primevue/config';

const PrimeVue  = usePrimeVue();
const toggleDarkMode = () => {
  PrimeVue.changeTheme('lara-dark-purple', 'lara-dark-purple', 'lara-dark-purple-link', () => {});    
}
const toggleLightMode = () => {
  PrimeVue.changeTheme('lara-light-purple', 'lara-light-purple', 'lara-light-purple-link', () => {});
}
</script>
```
My folder structure:

[![Folder structure][1]][1]


  [1]: https://i.sstatic.net/LIjLW.png
