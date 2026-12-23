# Stack Overflow Question 61455473

- Question ID: 61455473
- Title: How to use :not() in tailwind.css
- URL: https://stackoverflow.com/questions/61455473/how-to-use-not-in-tailwind-css
- Question author: Reza Majidi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I recently started to give tailwind.css a try in my Nuxt project. so I needed to use `:not(:last-child)` pseudo-elements but I don't know how.

      <ul>
        <li
          v-for="(item, index) in items"
          :key="`item-${index}`"
          class="border-solid border-b border-black"
        >
          Item
        </li>
      </ul>

I want to add a border-bottom to all of the `<li>` except the last one.


I know Tailwind has [first][1] & [last][2] pseudo-class variant but I can't use them with `:not()`


  [1]: https://tailwindcss.com/docs/pseudo-class-variants/#first-child-v1-1-0
  [2]: https://tailwindcss.com/docs/pseudo-class-variants/#last-child-v1-1-0
