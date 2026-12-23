# Stack Overflow Question 79535777

- Question ID: 79535777
- Title: How can generate separate CSS files for different sections in TailwindCSS v4 without using the content setting?
- URL: https://stackoverflow.com/questions/79535777/how-can-generate-separate-css-files-for-different-sections-in-tailwindcss-v4-wit
- Question author: J.doe
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind CSS v4 and I'd like to generate separate compiled CSS files for different sections of my app (e.g. `blog.css`, `dashboard.css`), each one containing only the utility classes used in that section.

In TailwindCSS v3, this was possible via the `--content` CLI flag. This flag seems to be removed in v4.

Is there a clean way in v4 to split the build per section with custom content sources, without ending up with one global CSS file?
