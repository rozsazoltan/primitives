# Stack Overflow Question 79901195

- Question ID: 79901195
- Title: How to use tailwind css classes inside WP page content?
- URL: https://stackoverflow.com/questions/79901195/how-to-use-tailwind-css-classes-inside-wp-page-content
- Question author: Randy Listrud
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind in a custom WP theme and ran into an issue with classes used inside the WP page editor. From my setup, I installed tailwind with Node.js and I build the CSS using "pnpm build". This generates an "output.css" file, which I enqueue in "functions.php".

Tailwind works perfectly inside my theme template files. However, when I add Tailwind classes inside WP page content (from the block editor), the style doesn't work .

Those classes are not included in the generated CSS. So I added the tailwind CDN as a quick test. After adding that, the classes inside page content work. But the browser console shows the warning that the CDN version shouldn't be used in production.

How do I make tailwind classes work inside WP page content when using build setup (not CDN)?

I'd like to keep the optimized tailwind build but still be able to use tailwind classes inside page content.
