# Stack Overflow Question 79530232 — Answers

- Question ID: 79530232
- Question title: How to remove unused Tailwindcss v4 classes when building a library with Vite?
- Question URL: https://stackoverflow.com/questions/79530232/how-to-remove-unused-tailwindcss-v4-classes-when-building-a-library-with-vite
- Question author: Ebraheem Al-hetari
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79530290
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79530232/how-to-remove-unused-tailwindcss-v4-classes-when-building-a-library-with-vite/79530290#79530290
- Question author: Ebraheem Al-hetari

### Answer Markdown

### Automatic source detection with `.gitignore`

Regardless, it is important to understand how Tailwind CSS works. By default, it creates an empty build and uses automatic source detection to scan your HTML, JS, and other files for class names. Any detected classes are included in the final build.

It's important to note that Tailwind CSS skips any paths listed in your `.gitignore` file. At this point, it's crucial to create a `.gitignore` file that at least excludes the `/node_modules/` directory to prevent Tailwind from detecting its own files.

**packages/image-editor-vue/.gitignore**
```none
/node_modules/
/dist/
```

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### PurgeCSS

Tailwind CSS only includes the classes that are actually used in the final compiled CSS. However, (when using `.gitignore` and exclude `/node_modules/`...) there are some known issues that may cause a few extra colors and classes to be included in the build, but not everything-only around 10-20KB of additional data.

I recommend using PurgeCSS alongside Tailwind CSS, as it can instantly and easily reduce the size of the compiled CSS.

* [How to remove unused TailwindCSS styles during build?](https://stackoverflow.com/a/79438630/15167500) - StackOverflow
