# Stack Overflow Question 74429397

- Question ID: 74429397
- Title: What is the purpose of the Tailwind @layer directive?
- URL: https://stackoverflow.com/questions/74429397/what-is-the-purpose-of-the-tailwind-layer-directive
- Question author: Velidan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to create some custom styles for my UI and in the official Tailwind [documentation][1]
described 2 options to accomplish it.
1) **@apply** - *Use @apply to inline any existing utility classes into your own custom CSS.*
2) **@layer**  - *Use the @layer directive to tell Tailwind which “bucket” a set of custom styles belong to.*

So far I understand that **@apply** just creates a custom style class and adds it to the Tailwind system. It's exactly what I need and it's fine, but I'm also wondering about the **@layer** directive.


Based on the description, it adds a bucket of custom styles to the tailwind layout system, but I can't understand what benefits this move gives to us.

What if I just use **@apply** and that's all? <br> Will it harm performance?<br>
So I'm just trying to understand in what cases should I use **@layer**.

  [1]: https://tailwindcss.com/docs/functions-and-directives
