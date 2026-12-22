# Stack Overflow Question 71456411 — Answers

- Question ID: 71456411
- Question title: How to stop TailwindCSS from deleting unused styles
- Question URL: https://stackoverflow.com/questions/71456411/how-to-stop-tailwindcss-from-deleting-unused-styles
- Question author: Mostafa Said
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79868718
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71456411/how-to-stop-tailwindcss-from-deleting-unused-styles/79868718#79868718
- Question author: Mostafa Said

### Answer Markdown

> How to stop TailwindCSS from deleting unused styles

In my answer, I would like to highlight the core message of the question: this approach does not make sense. Tailwind CSS does not remove unused styles; instead, it does not generate them in the first place. Tailwind CSS works by detecting the class names used in the source code, then integrating the detected class names into the generated CSS, and finally shipping that CSS to production. To extend this list with classes that are NOT present in the source code, the _safelist_ feature is available, as EdLucas mentioned.

So, if a class is present directly in the source code but still does not end up in the generated CSS, then the source needs to be declared correctly (v4: `@source` and `@source not`; v3: `content`). If it does not appear in the source code at all, but you still want its CSS to be generated, then it must be added via the safelist (v4: `@source inline`; v3: `safelist`).

### TailwindCSS v4

Source detection is automatic but can be manipulated.
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

I wrote about how the safelist works in more detail here:
* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500)
* [Generating TailwindCSS JS-based safelist with function?](https://stackoverflow.com/a/79839736/15167500)
* ["`@source` paths must be quoted" is the error message I get when I try to use `@source inline` safelist](https://stackoverflow.com/q/79777934/15167500)

### TailwindCSS v3

For source detection, the content property must be manually customized.
* https://v3.tailwindcss.com/docs/content-configuration

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{html,js}',
    './components/**/*.{html,js}',
  ],
  // ...
}
```

The safelist functionality was [mentioned by EdLucas](https://stackoverflow.com/a/71457978/15167500).
