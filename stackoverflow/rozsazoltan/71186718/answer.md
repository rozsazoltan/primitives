# Stack Overflow Question 71186718 — Answers

- Question ID: 71186718
- Question title: Force Tailwind to include some classes in build phase
- Question URL: https://stackoverflow.com/questions/71186718/force-tailwind-to-include-some-classes-in-build-phase
- Question author: Gabriele Muscas
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79650870
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71186718/force-tailwind-to-include-some-classes-in-build-phase/79650870#79650870
- Question author: Gabriele Muscas

### Answer Markdown

I'd like to note that this question is primarily specific to v3; if you're using Tailwind CSS v4, then this question is relevant for you:

* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500) - StackOverflow

**Note**: _In v4.0, there is no option to declare a safelist. The [feature was reintroduced](https://stackoverflow.com/a/79406229/15167500) starting from v4.1. For v4.0, only [a hacky solution](https://stackoverflow.com/a/79478878/15167500) is available._

To add to [VincentCecaux's answer](https://stackoverflow.com/a/79562027/15167500) - which already includes the CSS-first safelist starting from v4.1 - it's possible to shorten the syntax like this:

```css
@import 'tailwindcss';

@source inline("bg-{green,pink}-400");
```

Or, with the hover variant:

```css
@import 'tailwindcss';

@source inline("{hover:,}bg-{green,pink}-400");
```

Or, with all shades from 50 to 950:

```css
@import 'tailwindcss';

@source inline("{hover:,}bg-{green,pink}-{50,{100..900..100},950}");
```

**Note**: _To fully understand the syntax, read [the mentioned v4-based answer](https://stackoverflow.com/a/79406229/15167500)._
