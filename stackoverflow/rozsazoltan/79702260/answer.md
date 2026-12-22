# Stack Overflow Question 79702260 — Answers

- Question ID: 79702260
- Question title: Use of iconify/tailwind4 plugin with vue dynamic class names
- Question URL: https://stackoverflow.com/questions/79702260/use-of-iconify-tailwind4-plugin-with-vue-dynamic-class-names
- Question author: Cereal Killer
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79702284
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79702260/use-of-iconify-tailwind4-plugin-with-vue-dynamic-class-names/79702284#79702284
- Question author: Cereal Killer

### Answer Markdown

Yes. The TailwindCSS engine scans your files for used class names and generates the CSS based on that. Because of this, it will never be able to handle dynamic class names, as there are infinite possible outcomes for dynamic values.

This is also highlighted in the documentation:
> Tailwind treats all of your source files as plain text, and doesn't attempt to actually parse your files as code in any way.
* [Don't construct class names dynamically](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names) - TailwindCSS v4 Docs

> When working with dynamic class names, such as `icon-[mdi-light--home]`, Tailwind CSS finds all such class names and passes them to a plugin to generate CSS. That means plugin knows which icons are used and loads only required icons.
>
> However, when using plain class names, such as `mdi-light--home`, Tailwind CSS requires a plugin to generate CSS for all possible class names first, before finding class names in your project, then it removes unused class names. That means plugin must generate CSS for every single icon that might exist.
>
> Generating CSS for every single icon is not a fast process. With over 200,000 icons available, it might take a lot of time. Then Tailwind CSS keeps it all in memory, which might cause Tailwind CSS to run out of memory. To avoid that, you must specify list of icon sets you want to use.
* [Why is config required?](https://iconify.design/docs/usage/css/tailwind/tailwind4/) - Iconify Docs

### Alternative #1 (recommended)

I recommend declaring in advance which icons you need and building your component accordingly.

```js
const icons = {
  carrot: 'icon-[tabler--carrot]',
  foo: 'icon-[tabler--foo]',
  bar: 'icon-[tabler--bar]',
  // Add more here as needed
} as const;

type IconName = keyof typeof icons;

const iconClass = computed(() => {
  return iconName.value ? icons[iconName.value as IconName] : '';
});
```

This also results in more consistent and predictable code, similar to Robin's observation here:
* [Overwrite Tailwind classes](https://discord.com/channels/486935104384532500/1390678392910909510/1390683307855052831) - here Robin from Tailwind Labs not only presents the solution to the problem, but also introduces a more thoughtful development pattern, framed through the description of a fictional development mistake
* Quote, in case you cannot access the content of the previous link for some reason:
  * [Quote - Overwrite Tailwind classes (part 1)](https://www.reddit.com/r/vuejs/comments/1ltocb5/comment/n1ry1rq)
  * [Quote - Overwrite Tailwind classes (part 2)](https://www.reddit.com/r/vuejs/comments/1ltocb5/comment/n1rygsf)

### Alternative #2

Alternatively, you can place the icons in the safelist, but keep in mind that including unused icons in production will lead to unnecessary energy and bandwidth waste in the future.

* [Safelisting specific utilities](https://tailwindcss.com/docs/detecting-classes-in-source-files#safelisting-specific-utilities) - TailwindCSS v4

```css
@import "tailwindcss";
@plugin "@iconify/tailwind4";

@source inline("icon-[tabler--{carrot,foo,bar}]");
```

### Alternative #3

Use the original Iconify classes instead of the `icon-[...]` utility, and add the iconify class using `@apply`:

```css
@import "tailwindcss";
@plugin "@iconify/tailwind4";

[class*="tabler--"]:not([class*="iconify-color"]) {
  @apply iconify;
}
```

```js
const iconClass = computed(() => {
  return `tabler--${iconName}`;
});
```

Or manually:

```css
@import "tailwindcss";
@plugin "@iconify/tailwind4";
```

```js
const iconClass = computed(() => {
  return `iconify tabler--${iconName}`;
});
```

In these two examples, `.iconify` provides the necessary settings for the font, while the `.tabler--*` class name defines the specific character to be displayed.

Make sure that the `.iconify` class and the icon classes are always included in the production build, independently of TailwindCSS. Note that with this approach, you also won't be able to purge unused icon CSS from the final build.
