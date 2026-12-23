# Stack Overflow Question 79497454

- Question ID: 79497454
- Title: Utility specificity changes in v4
- URL: https://stackoverflow.com/questions/79497454/utility-specificity-changes-in-v4
- Question author: marko kraljevic
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown


I had components utility in v3 defined like this, it allowed that links have default color of `text-links`, and in navigation links that color is overridden to `text-headings`. It worked fine because `link-nav` utility was defined second.

```css
@layer components {
  /* text-links is default color */
  .link-default {
    @apply text-links no-underline;
  }

  // ...

  /* text-headings color wins, because link-nav class is defined after */
  .link-nav {
    @apply text-headings whitespace-nowrap underline-offset-4 text-lg;
    @apply hover:text-links-hover;
    @apply focus:text-links-hover focus:underline;
    @apply active:text-links-hover;
  }
}
```

In v4 I had to define two utilities like this, now they are two separate utilities and definition order doesn't affect specificity so rules from `link-nav` don't win and links still have default color.

```css
/* text-links wins but it shouldn't */
@utility link-default {
  @layer components {
    @apply text-links no-underline;
  }
}

// ...

@utility link-nav {
  @layer components {
    /* here, specificity fails, text-headings */
    @apply text-headings whitespace-nowrap underline-offset-4 text-lg;
    @apply hover:text-links-hover;
    @apply focus:text-links-hover focus:underline;
    @apply active:text-links-hover;
  }
}
```

I don't want to use `!important` because I have other link variants too where I would then need to use `!!important` and would quickly create a mess. I have to define utilities because I use these classes with `@apply`.

How to control specificity in v4 utilities in a proper way?
