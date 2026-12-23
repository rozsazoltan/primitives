# Stack Overflow Question 79535165

- Question ID: 79535165
- Title: tailwind v4 custom breakpoint was not successfully applied
- URL: https://stackoverflow.com/questions/79535165/tailwind-v4-custom-breakpoint-was-not-successfully-applied
- Question author: evelgaden violet
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I defined my own breakpoint use `@theme`:
```
@theme {
  --breakpoint-tablet: 52.125rem;
  --breakpoint-desktop: 90rem;
}
```

Then I defined my own class in `@layer components`:
```
@layer components
  .mobile-container {
    max-width: 317px;
    margin: 0 auto;
  }

  .tablet-container {
    max-width: 658px;
    margin: 0 auto;
  }

  .desktop-container {
    max-width: 1128px;
    margin: 0 auto;
  }
}
```

When I use them, I find the format was not correctly applied:
```
<nav className="mobile-container flex items-center justify-between tablet:tablet-container desktop:desktop-container">
```

but if I don't use custom classes, it works:
```
<nav className="mobile-container flex items-center justify-between tablet:max-w-[658px] desktop:max-w-[1128px]">
```

I don't understand the reason?
