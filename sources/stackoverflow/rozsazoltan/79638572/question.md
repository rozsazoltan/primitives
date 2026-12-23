# Stack Overflow Question 79638572

- Question ID: 79638572
- Title: Tailwind CSS visited variant not applied on external links
- URL: https://stackoverflow.com/questions/79638572/tailwind-css-visited-variant-not-applied-on-external-links
- Question author: Walter81
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm applying `visited:text-red-500` on links. This works fine for internal links but is not applied to links pointing to external domains. Why is this and how can I fix this?

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <p>
      This works:
      <a href="https://mysite/somepage" class="visited:text-red-500">Internal (link)</a>
    </p>

    <p>
      This does not work:
      <a href="https://google.com" class="visited:text-red-500">External (link)</a>
    </p>


<!-- end snippet -->

I've tried adding a class `.no-tailwind { all: unset; }` and assigning it on the link or a parent-div. the results remain the same
