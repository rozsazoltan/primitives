# Stack Overflow Question 61443484

- Question ID: 61443484
- Title: How to solve "semi-colon expected" warnings (css-semicolonexpected)
- URL: https://stackoverflow.com/questions/61443484/how-to-solve-semi-colon-expected-warnings-css-semicolonexpected
- Question author: Kingsley F.D.
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to use Tailwindcss `@apply` directive in a `<style>` tag of a Nuxt.js Vue file. Everything works fine, but I keep getting some annoying red squiggly lines. Please, guys, I need help... Thank you!

Below is a [screenshot][1] and a snippet:

[![enter image description here][1]][1]


<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <style scoped>

    .title {
      @apply text-orient font-light block text-5xl pt-2;
    }

    .message {
      @apply font-light pb-4 text-orient text-2xl text-blue-bayoux
    }
    </style>

<!-- end snippet -->


  [1]: https://i.sstatic.net/hslPg.png
