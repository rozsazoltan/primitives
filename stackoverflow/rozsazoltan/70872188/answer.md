# Stack Overflow Question 70872188 — Answers

- Question ID: 70872188
- Question title: How can I use negative utility classes like -top-4 when I have a custom prefix defined (e.g., tw-)?
- Question URL: https://stackoverflow.com/questions/70872188/how-can-i-use-negative-utility-classes-like-top-4-when-i-have-a-custom-prefix-d
- Question author: user18042993
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79680897
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70872188/how-can-i-use-negative-utility-classes-like-top-4-when-i-have-a-custom-prefix-d/79680897#79680897
- Question author: user18042993

### Answer Markdown

Up to Tailwind CSS v3, [Danila's answer](https://stackoverflow.com/a/70876131/15167500) is completely thorough and correct.

### TailwindCSS v4

Starting from TailwindCSS v4, the way the prefix is declared and how it looks has changed. The new syntax simplifies things a bit and allows for a clearer, more straightforward usage.

* [How to use `tw-` prefix from TailwindCSS v4?](https://stackoverflow.com/a/79411170/15167500) - StackOverflow

Starting from v4, the prefix appears as a variant and must be placed as the first variant. The minus sign for negative values must be added before all variants, including the prefix, making it clear that it should always come before every variant:

```css
@import "tailwindcss" prefix(myprefix);
```

```
myprefix:-top-4

myprefix:dark:-top-5

myprefix:md:-top-8

myprefix:dark:md:-top-10
```
