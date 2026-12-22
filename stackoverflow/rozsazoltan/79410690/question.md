# Stack Overflow Question 79410690

- Question ID: 79410690
- Title: Using :has selector with Tailwind adds empty :has() at the end
- URL: https://stackoverflow.com/questions/79410690/using-has-selector-with-tailwind-adds-empty-has-at-the-end
- Question author: Chrillewoodz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using this Tailwind selector:

    [&:has(:focus-visible)]:before:tw-content-['']

to apply a `before` pseudo element to an element with any children that are focused. However, I'm not sure this is actually correctly defined, as I'm getting this error when building the code in Angular:

> 1 rules skipped due to selector errors:  
> .\[\&\:has\(\:focus-visible\)\]\:before\:tw-content-\[\'\'\]:has() ->
> Empty sub-selector

I don't quite understand what's going on here, why is a `:has()` being added to the end? Am I missing some type of escape, or am I using incorrect Tailwind syntax?

Note that `tw` is a prefix I've configured in my Tailwind config.
