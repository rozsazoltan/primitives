# Stack Overflow Question 79570126 — Answers

- Question ID: 79570126
- Question title: how to define multiple custom animations with TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79570126/how-to-define-multiple-custom-animations-with-tailwindcss-v4
- Question author: Chris Hunter-Johnson
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79570154
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79570126/how-to-define-multiple-custom-animations-with-tailwindcss-v4/79570154#79570154
- Question author: Chris Hunter-Johnson

### Answer Markdown

### Problems

Specifically in your case, the CSS is invalid:
> ```css
> @keyFrames[ wiggle {
> ```

And the semicolons are also missing:
> ```csss
> --animate-float: float 4s  inifinite
> --animate-wiggle: wiggle 1s infinite
> ```

And the import of TailwindCSS v4 is missing.

### Solution

First, you need to import TailwindCSS v4, and second, CSS is case-sensitive, so it's best to use the original `@keyframes` instead of `@keyFrames`; this is what it should look like correctly:
```css
@import "tailwindcss";                  /* added import */

@theme {
  --animate-float: float 4s infinite;   /* added semicolon */
  --animate-wiggle: wiggle 1s infinite; /* added semicolon */

  @keyframes wiggle {                   /* fixed syntax; use @keyframes */
    0% {
      transform: rotate(-3deg);
    }
    100% {
      transform: rotate(3deg);
    }
  }

  @keyframes float {                    /* use @keyframes */
    0% {
      transform: translateY(0);
    }
    100% {
      transform: translateY(-10px);
    }
  }
}
```

* [How to use @keyframes in Tailwind CSS version 4?](https://stackoverflow.com/questions/79393540/how-to-use-keyframes-in-tailwind-css-version-4) - StackOverflow
