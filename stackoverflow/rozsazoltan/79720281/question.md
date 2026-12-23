# Stack Overflow Question 79720281

- Question ID: 79720281
- Title: How can I build TailwindCSS from an HTML string?
- URL: https://stackoverflow.com/questions/79720281/how-can-i-build-tailwindcss-from-an-html-string
- Question author: yep shushi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How can I build TailwindCSS from an HTML string? I tried:

```js
import postcss from 'postcss'
import tailwindcss from '@tailwindcss/postcss'

export async function buildTailwind(content, css = '') {
  const inputCSS = `
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ${css}
  `

  const result = await postcss([
    tailwindcss({
      content: [{ raw: content, extension: 'html' }]
    })
  ]).process(inputCSS, { from: undefined })

  return result.css
}

await buildTailwind('<p class="text-red-500">Hello, World!</p>')
```

But I received:

```css
/*! tailwindcss v4.1.11 | MIT License | https://tailwindcss.com */
```

I want to build a TailwindCSS from an HTML string, preferably without using `npx` or cli stuff.
