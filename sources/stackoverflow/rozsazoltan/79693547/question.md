# Stack Overflow Question 79693547

- Question ID: 79693547
- Title: Why is @apply underlined in my Tailwind CSS input file in VS Code?
- URL: https://stackoverflow.com/questions/79693547/why-is-apply-underlined-in-my-tailwind-css-input-file-in-vs-code
- Question author: idknojust
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm learning Tailwind CSS for the first time and trying to set up a global custom class using `@apply`. Even though everything seems to be working fine, the `@apply` line is underlined in my CSS file in Visual Studio Code (with a warning or squiggly line).

Here's what I have in my `input.css`:

```css
@import "tailwindcss";

@layer components {
  .content-wrapper {
    @apply max-w-[1920px] mx-auto px-[250px];
  }
}
```
I’m using the latest version of Tailwind

```json
"@tailwindcss/cli": "^4.1.11",
"tailwindcss": "^4.1.11",
```

I followed the official docs and used only `@import "tailwindcss";` as recommended. The class compiles correctly, and I can see the result in my output.css and browser — it works as expected.

I'm just confused why VS Code still underlines the `@apply` rule as if there's a problem. I do have the Tailwind CSS IntelliSense extension installed.

Any idea why this happens, and how to fix it (or whether I should just ignore it)?

Thanks in advance!
