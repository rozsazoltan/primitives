# Stack Overflow Question 79779356 — Answers

- Question ID: 79779356
- Question title: @layer base is used but no matching @tailwind base directive is present
- Question URL: https://stackoverflow.com/questions/79779356/layer-base-is-used-but-no-matching-tailwind-base-directive-is-present
- Question author: Piszczek
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79779436
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79779356/layer-base-is-used-but-no-matching-tailwind-base-directive-is-present/79779436#79779436
- Question author: Piszczek

### Answer Markdown

> @layer base is used but no matching @tailwind base directive is present.

Your error message suggests that your CSS import is trying to load TailwindCSS v3.

> ```css
> @import "tailwindcss";
> ```

But your claim is that v4 is definitely installed in the project.

> [...] C:\\Users\\Maxima\\Desktop\\**System_obslugi_praktyk\\node_modules**<br>
> [...] C:\\Users\\**Maxima\\node_modules**

However, the error message is pulling files from two different `node_modules` folders - one of them is likely inconsistent (I think it's this one: `Maxima\\node_modules`) - and that's what's providing TailwindCSS v3.
