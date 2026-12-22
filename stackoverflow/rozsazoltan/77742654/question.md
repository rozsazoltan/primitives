# Stack Overflow Question 77742654

- Question ID: 77742654
- Title: TailwindCSS: How to do a light mode only modification?
- URL: https://stackoverflow.com/questions/77742654/tailwindcss-how-to-do-a-light-mode-only-modification
- Question author: J. Hesters
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I would like to do a light mode only modification of a style.

Unfortunately, it doesn't seem like `light:` exists.

I know that the default approach is to style the light styles and then override in dark mode.

However, my styles come from a library, so in order to achieve the override I want, I'd have to read the source code of the styling library, and then manually set the `dark:` value to what it was. Something like `light:` would make the code much cleaner.

Is there anything like it?

I tried Google, looking for SO and the Tailwind docs, but couldn't find anything like it.

I also couldn't find an "inversion" modifier (e.g. `non:dark:`).
