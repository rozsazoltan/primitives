# Stack Overflow Question 79766769

- Question ID: 79766769
- Title: `@apply` is not working and does not validate actual TailwindCSS v4 class/utility names in an Angular (with Sass) project
- URL: https://stackoverflow.com/questions/79766769/apply-is-not-working-and-does-not-validate-actual-tailwindcss-v4-class-utilit
- Question author: Karim Garali
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've recently created a new Angular application (v20.3.0) and I installed TailwindCSS v4, using the Angular documentation guideline which is very simple to do (also TailwindCSS in its documentation has exactly the same guideline to integrate with Angular).

So briefly the guideline says:
```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**.postcssrc.json**
```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

**styles.scss**
```css
@use "tailwindcss";
```

So, then I've tried using TailwindCSS classes in the components templates and it works perfectly, but when I start adding TailwindCSS classes into `.scss` files using `@apply`, I've noticed that it's only working in the `styles.scss` file, and not working for the components style files which are `.scss` files too.

**styles.css**
```css
@use "tailwindcss";

.my-class {
  @apply bg-red-400; /* Error: Cannot apply unknown utility class `bg-red-400` */
}
```

So, when I add `@apply` inside any component style file, I get this compilation error: 

> Error: Cannot apply unknown utility class `bg-red-400`. Are you using CSS modules or similar and missing `@reference`? https://tailwindcss.com/docs/functions-and-directives#reference-directive
