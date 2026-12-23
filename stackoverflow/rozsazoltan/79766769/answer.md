# Stack Overflow Question 79766769 — Answers

- Question ID: 79766769
- Question title: `@apply` is not working and does not validate actual TailwindCSS v4 class/utility names in an Angular (with Sass) project
- Question URL: https://stackoverflow.com/questions/79766769/apply-is-not-working-and-does-not-validate-actual-tailwindcss-v4-class-utilit
- Question author: Karim Garali
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79767026
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79766769/apply-is-not-working-and-does-not-validate-actual-tailwindcss-v4-class-utilit/79767026#79767026
- Question author: Karim Garali

### Answer Markdown

### Sass and TailwindCSS v4 don't work together, but can be used separately

You're misunderstanding. TailwindCSS v4 is not compatible with Sass, Less, or Stylus preprocessors at all. So you cannot replace `@import "tailwindcss";` with `@use "tailwindcss";`.

* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
* [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
* [`tailwindlabs/tailwindcss` discussion #18333: Support Angular 20 SCSS with TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/18333#discussioncomment-14251911)

You **can use TailwindCSS and Sass side by side separately**. Create a **tailwind.css** file (important: **not an .scss** file) with content related only to TailwindCSS, for example in **./src/tailwind.css**:
```css
@import "tailwindcss";

@theme {
  --color-neutral-0: #111;
}
```

Then reference this new file in your **styles.scss** like this in **./src/main.scss**:
```css
@use "custom.scss";

$primary: #42b883;

body {
  background: $primary;
}
```

You need to include `styles.scss` and `tailwind.css` as separate files in the project. They must not interact with each other or be nested into one another.

**./src/main.ts**
```js
import "./main.scss";
import "./tailwind.css";
```

* [`tailwindlabs/tailwindcss` discussion #18364: Support Angular SCSS with TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/18364#discussioncomment-13542127)
* [How to use `@apply` in Tailwind v4?](https://stackoverflow.com/a/79743713/15167500)

**Note**: _So officially it's not supported and cannot be used together directly, but they can be used side by side. Keep in mind that compatibility issues between TailwindCSS and these preprocessors will not be a priority in the future._

Although it's generally not recommended in CSS Modules due to performance and size degradation, it's worth reconsidering whether we actually need `@apply` in global CSS as well. Usually, this comes from an old habit of writing frontends that still rely heavily on CSS files, while modern JS frameworks encourage moving toward reusable components instead.

Since a component only needs to be styled once, there's no need for classes like `.btn`, `.input`, or `.form`, because you'll most likely use them only once in your source code anyway. In such cases, it's simpler to list the TailwindCSS utilities inline within the component itself:

* [Why stop using `@apply`](https://stackoverflow.com/a/79449440/15167500)

### Is `@apply` a Sass or a TailwindCSS feature?

Starting from TailwindCSS v4, due to the separated installation method described above, in `.scss` files `@apply` belongs to Sass, meaning you can't embed TailwindCSS utilities there. In CSS files, it belongs to TailwindCSS, so you can't embed classes declared in `.scss `files. Because of this separation, you don't have access to each other's declarations.

In CSS Modules, as long as the module is an `.scss` file, you won't be able to reference TailwindCSS utilities for the same reason. If the CSS Module is a plain CSS file, you can include TailwindCSS again using `@reference`.
* [How to use `@apply` in Tailwind v4?](https://stackoverflow.com/a/79743713/15167500)

**src/tailwind.css**
```css
@import "tailwindcss";
```

**src/components/App.module.css**
```css
@reference "./../tailwind.css";

header {
  @apply bg-neutral-0;
}
```

**Note**: _It's important to reference the file that contains `@import "tailwindcss";`, and you must use a relative path._

In the related reference mentioned earlier, I pointed out that this relative path can be a bit hard to track, so it's better to rely on subpath imports:
* [Aliases for TailwindCSS `@reference` by subpath imports](https://stackoverflow.com/a/79687963/15167500)

**package.json**
```json
{
  …
  "imports": {
    "#tailwind.css": "./src/tailwind.css"
  },
  …
} 
```

**src/tailwind.css**
```css
@import "tailwindcss";
```

**src/components/App.module.css**
```css
@reference "#tailwind.css";

header {
  @apply bg-neutral-0;
}
```

However, because of `@reference`, certain variables, classes, and utilities may be duplicated in the CSS Module. This can lead to higher overall data transfer in production, since the client will end up downloading multiple CSS modules instead of a single large global CSS file. See here:
* [Why stop using `@apply` in CSS Modules](https://stackoverflow.com/a/79449440/15167500)

### Inside an Angular component's `<style>` tag, should I use Sass or TailwindCSS `@apply`?

Seeing some comments promoting the use of a `<style>` tag embedded in the component but still serving as a CSS module, I think it's important to note that, as explained above, whether it's processed as Sass or TailwindCSS depends on the type attribute. If no type is specified for the `<style>` tag, it defaults to regular CSS (not Sass).

**App.component.ts**
```html
<style>
@reference "#tailwind.css";

.example {
  @apply bg-red-400;
}
</style>

<h1 class="example text-3xl font-bold underline">
  Hello world!
</h1>
```

However, if it's defined as a Sass CSS module, then TailwindCSS syntax can no longer be used inside it:

**App.component.ts**
```html
<!-- WARNING: Non-working example, only to demonstrate incorrect usage -->

<style type="text/scss">
@reference "#tailwind.css"; /* Error: Invalid CSS after "@reference": expected selector or at-rule */

.example {
  @apply bg-red-400; /* Error: Cannot apply unknown utility class `bg-red-400` */
}
</style>

<h1 class="example text-3xl font-bold underline">
  Hello world!
</h1>
```
