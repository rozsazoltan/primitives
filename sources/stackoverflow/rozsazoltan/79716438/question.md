# Stack Overflow Question 79716438

- Question ID: 79716438
- Title: Container Queries not working with Tailwind v4 and Next.js 15
- URL: https://stackoverflow.com/questions/79716438/container-queries-not-working-with-tailwind-v4-and-next-js-15
- Question author: Bexy-Lyn
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am having an issue with my Next.js app. I upgraded to Tailwind 4 and as I understand the [docs][1], there should be build in support for container queries. But the following code doesn't seem to work:

```lang-jsx
<div className="grid grid-cols-7 text-center font-h3 mb-1" role="row">
  {new Array(7).fill(0).map((_, i) => (
    <div key={i} role="columnheader" className="@container">
      <span className={clsx("hidden @md:inline", small ? "lowercase text-primary-500": "@md:normal-case @md:text-black")}>
        {small ? shortWeekLabels[i] : longWeekLabels[i]}
      </span>
      <span className="@md:hidden lowercase text-primary-500">
        {shortWeekLabels[i]}
      </span>
    </div>
  ))}
</div>
```

If I replace the `@md` prefixes with their regular breakpoint counterparts, they work. But as my component is used in a dynamic layout, that makes changes less 'linear' I would prefer using container queries. What am I doing wrong?

  [1]: https://tailwindcss.com/docs/responsive-design#container-queries
