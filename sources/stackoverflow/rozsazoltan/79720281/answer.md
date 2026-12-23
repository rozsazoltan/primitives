# Stack Overflow Question 79720281 — Answers

- Question ID: 79720281
- Question title: How can I build TailwindCSS from an HTML string?
- Question URL: https://stackoverflow.com/questions/79720281/how-can-i-build-tailwindcss-from-an-html-string
- Question author: yep shushi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79720608
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79720281/how-can-i-build-tailwindcss-from-an-html-string/79720608#79720608
- Question author: yep shushi

### Answer Markdown

### TailwindCSS v3

Your example works with TailwindCSS v3.

```none
npm remove @tailwindcss/postcss
npm install tailwindcss@3 postcss
```

**./tailwindcss/compile.js**
```js
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'

export async function compileFrom(html, css = '') {
  css = `
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ${css}
  `

  const { css: generated } = await postcss([
    tailwindcss({
      content: [{ raw: html, extension: 'html' }],
      theme: {
        extend: {},
      },
      plugins: [],
    })
  ]).process(inputCSS, { from: undefined })

  return generated
}
```

**./index.js**
```js
import { compileFrom } from './tailwindcss/compile.js'

const input = `
  <p class="text-sky-500">Hello, World!</p>
`

const output = await compileFrom(input)

console.log(output)
```

**Note**: _Don't forget to set the type attribute to module in your `package.json` for ES6 import support._

Related:
* [How to convert TailwindCSS v3 classes to native CSS](https://stackoverflow.com/a/79284036/15167500)

### TailwindCSS v4

However, the `content` property has been removed, so you can no longer pass raw HTML. In v4, you need to build a custom solution using internal functions of the engine. If you want to compile generated CSS from a raw string without using files.

As an alternative, you can save the string to a file on the server, then use a server-side script to compile the generated CSS, which you can then send to the client.

Related:
* [How to convert TailwindCSS v4 classes to native CSS](https://stackoverflow.com/a/79414154/15167500)
