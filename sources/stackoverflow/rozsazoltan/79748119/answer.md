# Stack Overflow Question 79748119 — Answers

- Question ID: 79748119
- Question title: Tailwind layer classes added twice
- Question URL: https://stackoverflow.com/questions/79748119/tailwind-layer-classes-added-twice
- Question author: van_folmert
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79748371
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79748119/tailwind-layer-classes-added-twice/79748371#79748371
- Question author: van_folmert

### Answer Markdown

I assume that `styles.css` is a pre-generated CSS (included `.text-center { ... }` once) from a component library containing TailwindCSS classes. It is considered bad practice to create a separate CSS file for it.

* [TailwindCSS v4 playground (click to Utilities tab)](https://play.tailwindcss.com/DP8OLqNi78?file=css)

### TailwindCSS can't override exists classes

TailwindCSS does not check your native CSS classes, and its utilities cannot be overridden - they accumulate, for example:
* https://github.com/tailwindlabs/tailwindcss/issues/18215

The reason for this is the operational mechanism of LightningCSS running under the hood of TailwindCSS.

* [LightningCSS playground](https://lightningcss.dev/playground/#%7B%22minify%22%3Atrue%2C%22customMedia%22%3Atrue%2C%22cssModules%22%3Afalse%2C%22analyzeDependencies%22%3Afalse%2C%22targets%22%3A%7B%22chrome%22%3A6225920%7D%2C%22include%22%3A0%2C%22exclude%22%3A0%2C%22source%22%3A%22.text-center%20%7Btext-align%3A%20center%3B%7D%5Cn.text-center%20%7Btext-align%3A%20center%3B%7D%22%2C%22visitorEnabled%22%3Afalse%2C%22visitor%22%3A%22%7B%5Cn%20%20Color(color)%20%7B%5Cn%20%20%20%20if%20(color.type%20%3D%3D%3D%20'rgb')%20%7B%5Cn%20%20%20%20%20%20color.g%20%3D%200%3B%5Cn%20%20%20%20%20%20return%20color%3B%5Cn%20%20%20%20%7D%5Cn%20%20%7D%5Cn%7D%22%2C%22unusedSymbols%22%3A%5B%5D%2C%22version%22%3A%22local%22%7D)
* [TailwindCSS v4 playground (click to Utilities tab)](https://play.tailwindcss.com/VBMG5UQCYv?file=css)

### Declare external sources instead of external pre-generated CSS

If the `styles.css` comes from an external library, consider not including the generated CSS. Instead, give TailwindCSS v4 access to the library's components using the `@source` directive, so it can map the class names directly within the components. This way, the TailwindCSS build runs once on the main project and consolidates the utilities properly without duplications.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

Of course, for this you need to properly migrate your component library to v4. The important flag is now at the end rather than the beginning, and some class names have changed. Until migration, you can live with this small duplication in the build.
