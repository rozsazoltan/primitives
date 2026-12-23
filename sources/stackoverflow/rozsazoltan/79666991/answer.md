# Stack Overflow Question 79666991 — Answers

- Question ID: 79666991
- Question title: Linting not working from TailwindCSS v4 when using TailwindCSS IntelliSense
- Question URL: https://stackoverflow.com/questions/79666991/linting-not-working-from-tailwindcss-v4-when-using-tailwindcss-intellisense
- Question author: Jun Jang
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79667278
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79666991/linting-not-working-from-tailwindcss-v4-when-using-tailwindcss-intellisense/79667278#79667278
- Question author: Jun Jang

### Answer Markdown

> However, the IntelliSense can not linting the wrong TailwindCSS
> className like:
> ```html
> <div className="bg-bule-500"><div>
> ```
>
> Is it normally with this?

The real question is this, and the short answer is yes.

TailwindCSS IntelliSense won't warn you if you've misspelled a class name, but it does help with typing. So if you start typing something like `bg-b`, a hint box will appear where `bg-blue-500` will show up, and you can select it. TailwindCSS IntelliSense can't be certain whether it's a typo or a valid class name - after all, why couldn't you have a class named `bg-bule-500`?

Classes are not only used for styling, but in the case of the `@apply` directive, they are used exclusively for that purpose. The `@apply` directive is specific to TailwindCSS and will generate an error if you specify a class name that TailwindCSS can't recognize - because in that case, it wouldn't be able to apply the styling at the location of the `@apply`.

[![example from tailwindcss intellisense][1]][1]


  [1]: https://i.sstatic.net/JLojka2C.png
