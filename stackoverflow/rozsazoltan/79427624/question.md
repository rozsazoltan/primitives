# Stack Overflow Question 79427624

- Question ID: 79427624
- Title: Cannot apply unknown utility class rounded-r-lg, but it's a valid TailwindCSS class
- URL: https://stackoverflow.com/questions/79427624/cannot-apply-unknown-utility-class-rounded-r-lg-but-its-a-valid-tailwindcss-cl
- Question author: dennis_10-33
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've started a new project and wanted to use VueJS as frontend and TailwindCSS/FlowbiteVue for design. 
I followed the installation-instructions but always get the same error: 

> Internal server error: Cannot apply unknown utility class: `rounded-r-lg`

I'm not sure how to fix it. It only appears when I include the following file into my main.css:

```css
@import '../../node_modules/flowbite-vue/dist/index.css';
```

In this index.css the class `rounded-r-lg` is assigned to some elements. But on the `node_modules/tailwind-files` I can't find any class named like `rounded-r-lg`.

Regarding to the official TailwindCSS Docs this is a valid class-name. 
I've tried several times to delete and install TailwindCSS and Flowbite, also setting up a complete new Vue project. But the error is still the same.

Does anyone have an idea?
