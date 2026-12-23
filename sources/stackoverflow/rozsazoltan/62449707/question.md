# Stack Overflow Question 62449707

- Question ID: 62449707
- Title: Compile Tailwind CSS with imported custom SCSS components
- URL: https://stackoverflow.com/questions/62449707/compile-tailwind-css-with-imported-custom-scss-components
- Question author: ntt
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've got a running Vue app created with Vue CLI 4 and also installed Tailwind CSS with the help of [this tutorial](https://markus.oberlehner.net/blog/setting-up-tailwind-css-with-vue/#using-tailwind-with-vue-cli). Since I want to put my custom components into single files and write them in SCSS, my tailwind config file looks like

```
// tailwind.scss
@tailwind base;
@tailwind components;
@import '@/assets/scss/components/button.scss';
@tailwind utilities;
```

While serving the app with `vue-cli-service serve` or building it with `vue-cli-service build` works great, I am missing the autocompletion feature of my IntelliJ IDEA for all the tailwind classes so that I don't have to use (even tough great) cheat sheets like [this](https://nerdcave.com/tailwind-cheat-sheet).

My idea is to introduce a npm script that will build the full `tailwind.css`, so that the IDE can utilize it when autocompleting css classes. I know that I can manually build such file with `npx tailwindcss build tailwind.scss -o tailwind.css`. 

However, although that gives me autocompletion for the built-in tailwind classes, it of course neither compiles the SCSS in my custom components nor does it resolve the `@import` at all. A solution could be to 1) resolve the `@import`, 2) compile the SCSS to CSS and 3) use the aforementioned `tailwindcss build` to finally build the full `tailwind.css`.

Since I am very inexperienced with Webpack, I wonder if you can give me some hints of how to achieve this. Would you even use Webpack for this task?
