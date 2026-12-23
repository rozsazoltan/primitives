# Stack Overflow Question 75852201 — Answers

- Question ID: 75852201
- Question title: TailwindCSS classes in React Components
- Question URL: https://stackoverflow.com/questions/75852201/tailwindcss-classes-in-react-components
- Question author: Felix Heox
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79418141
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75852201/tailwindcss-classes-in-react-components/79418141#79418141
- Question author: Felix Heox

### Answer Markdown

### From Tailwind CSS v4 onwards

Starting from v4, the way these classes are generated has changed. Static class definitions have finally been dropped, and the `--spacing` variable has been introduced. With this, TailwindCSS can now generate infinitely scalable, proportionate classes.

This allows the declaration of previously non-existent classes directly in files, and TailwindCSS will properly integrate them when generating the final CSS.

|Class|Styles|
|---|---|
|`w-<number>`|`width: calc(var(--spacing) * <number>);`|
|`w-<fraction>`|`width: calc(<fraction> * 100%);`|

> Use `w-<number>` utilities like `w-24` and `w-64` to set an element to a fixed width based on the spacing scale.
>
> Use `w-full` and `w-<fraction>` utilities like `w-1/2` and `w-2/5` to give an element a percentage-based width.

For example, classes like `w-17`, `w-123`, `w-234`, etc., now work seamlessly.

* [Sizing: width](https://tailwindcss.com/docs/width) - TailwindCSS v4 Docs
* [Customizing your theme: change `--spacing`](https://tailwindcss.com/docs/width#customizing-your-theme) - TailwindCSS v4 Docs

Similarly, like all other classes, the `grid-cols` and `col-span` utilities now support dynamically generated infinite numeric values.

|Class|Styles|
|---|---|
|`grid-cols-<number>`|`grid-template-columns: repeat(<number>, minmax(0, 1fr));`|
|`col-span-<number>`|`grid-column: span <number> / span <number>;`|
