# Stack Overflow Question 79394208 — Answers

- Question ID: 79394208
- Question title: How to add tw- prefix to Tailwind CSS classes in a React Vite project with Tailwind CSS v4?
- Question URL: https://stackoverflow.com/questions/79394208/how-to-add-tw-prefix-to-tailwind-css-classes-in-a-react-vite-project-with-tailw
- Question author: Sonali
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79411170
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79394208/how-to-add-tw-prefix-to-tailwind-css-classes-in-a-react-vite-project-with-tailw/79411170#79411170
- Question author: Sonali

### Answer Markdown

### Warning: semi-colon expectedcss

> However, it doesn't work, and I am getting the following error:
>
> > semi-colon expectedcss(css-semicolonexpected)

I don't know the exact origin of the error message, but I assume it's a VSCode warning. It's likely caused by the `prefix(tw)` you added after the import, which is an unexpected CSS (but not TailwindCSS) syntax.

You should use the official TailwindCSS extension. Installation and some extra configuration (`files.associations`) are required, so please follow the next answer:
* [How to install and configure official TailwindCSS IntelliSense VSCode extension](https://stackoverflow.com/a/79513027/15167500)

### Prefix

> I want to add the `tw-` prefix to all Tailwind CSS classes.

Starting from TailwindCSS v4, class names are no longer extended; instead, the prefix appears as a main utility. It must be applied before everything else. The goal is to make it easier to distinguish TailwindCSS class names from custom class names when reading the code.

* [TailwindCSS prefix](https://stackoverflow.com/a/79410728/15167500) - StackOverflow

> ### From TailwindCSS v4 onwards
> 
> If you use a prefix, the following is valid. The prefix should be connected with a colon (`:`) rather than a hyphen (`-`). Additionally, the prefix should always be used as the first utility. By default, this would be `tw:content`, but due to other utilities, you need to gradually place the appropriate utilities in between.
> 
> * [Using the prefix option](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-prefix-option)

```css
@import "tailwindcss" prefix(myprefix);
```

```
myprefix:text-red-500
myprefix:hover:text-red-500
```

> ### Until TailwindCSS v3
> 
> Until v3, prefixes had to be specified in the legacy JavaScript-based configuration. They did not function as utilities but were prepended to the original class name, independent of other utilities.
> 
> * [Prefix and important](https://v3.tailwindcss.com/docs/plugins#prefix-and-important)

```
/** @type {import('tailwindcss').Config} */
export default {
  prefix: 'myprefix-',
}
```

```
myprefix-text-red-500
hover:myprefix-text-red-500
```
