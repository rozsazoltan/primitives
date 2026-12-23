# Stack Overflow Question 79430356 — Answers

- Question ID: 79430356
- Question title: How to reset specific container child tags from TailwindCSS styles
- Question URL: https://stackoverflow.com/questions/79430356/how-to-reset-specific-container-child-tags-from-tailwindcss-styles
- Question author: Md Mahmud Hasan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79430661
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79430356/how-to-reset-specific-container-child-tags-from-tailwindcss-styles/79430661#79430661
- Question author: Md Mahmud Hasan

### Answer Markdown

In TailwindCSS, Preflight is responsible for ensuring compatibility between different browsers by performing a complete "reset". If you don't want to remove the default settings of HTML elements, you will need to import the necessary components individually instead of using `@import "tailwindcss";`, excluding the `preflight.css`.

```css
/* 
   This is the shorter version,
   which includes the following 4 lines.
*/
/* @import "tailwindcss"; */

/*
   In order to exclude preflight.css,
   we need to manually write the parts added by the import.
*/
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
/* @import "tailwindcss/preflight.css" layer(base); */
@import "tailwindcss/utilities.css" layer(utilities);
```

* [Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

### Until TailwindCSS v3

The same applies in v3, except that TailwindCSS needed to be imported differently into the CSS.

```css
@tailwind base; /* Preflight will be injected here */
@tailwind components;
@tailwind utilities;
```

And can disable in `tailwind.config.js`:
```js
module.exports = {
  corePlugins: {
    preflight: false,
  }
}
```

* [Preflight](https://v3.tailwindcss.com/docs/preflight) - TailwindCSS v3 Docs
* [Disabling Preflight](https://v3.tailwindcss.com/docs/preflight#disabling-preflight) - TailwindCSS v3 Docs

## Answer 2 of 2

- Answer ID: 79430689
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79430356/how-to-reset-specific-container-child-tags-from-tailwindcss-styles/79430689#79430689
- Question author: Md Mahmud Hasan

### Answer Markdown

If you specifically want to keep the default settings of the HTML elements only within the `.reset-default` parent, you may need stricter rules to override the styles. To declare stricter rules, it's worth reading about CSS Specificity.

* [CSS Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity) - MDN Docs

I see you're using CKEditor 5. Let's take a look at what the documentation suggests:

* [Styles](https://ckeditor.com/docs/ckeditor5/latest/features/style.html) - CKEditor 5 Docs

In the generated CSS, every styling has a parent of `.ck.ck-content`, which provides a stronger CSS specificity for the element than your `.reset-default`. This is because 2 classes have stronger specificity than 1.

> Then, define the corresponding CSS styles for the document:
> ```css
> .ck.ck-content h3.category {
>     font-family: 'Bebas Neue';
>     font-size: 20px;
>     font-weight: bold;
>     color: #d1d1d1;
>     letter-spacing: 10px;
>     margin: 0;
>     padding: 0;
> }
> 
> .ck.ck-content p.info-box {
>     padding: 1.2em 2em;
>     border: 1px solid #e91e63;
>     border-left: 10px solid #e91e63;
>     border-radius: 5px;
>     margin: 1.5em;
> }
> ```

So, if you want to override the original styling, you will need at least 3 classes: `.ck.ck-content.reset-default` (in any order, of course). This assumes, of course, that you are applying the `.reset-default` class to the same parent, which I assume is the `.ck` class.

```css
.reset-default.ck.ck-content * {
  all: unset; 
  box-sizing: border-box; 
}

.reset-default.ck.ck-content p, 
.reset-default.ck.ck-content a, 
.reset-default.ck.ck-content button {
  all: unset;
}

.reset-default.ck.ck-content a {
  text-decoration: initial; 
  color: initial; 
}

.reset-default.ck.ck-content button {
  background: initial; 
  border: initial; 
}
```
```html
<div class="ck ck-editor reset-default">
  <p>...</p>
  <a>...</a>
  <button>...</button>
</div>
```

In addition, the documentation provides many great tips for formatting.

* [Styles: configuration](https://ckeditor.com/docs/ckeditor5/latest/features/style.html#configuration) - CKEditor 5 Docs
