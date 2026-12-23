# Stack Overflow Question 79607461

- Question ID: 79607461
- Title: How to make TailwindCSS v4 desktop-first breakpoints
- URL: https://stackoverflow.com/questions/79607461/how-to-make-tailwindcss-v4-desktop-first-breakpoints
- Question author: Shape
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

It used to be that in Tailwind v3, you could just reconfigure the screen queries to work desktop-first. Make something look good on your large computer screen, the downsize, make adjustments and finally get to the size of a mobile screen like so:
```js
export default {
  theme: {
    screens: {
      '2xl': { max: '1535px' },
      xl: { max: '1279px' },
      lg: { max: '1023px' },
      md: { max: '767px' },
      sm: { max: '639px' },
    },
  },
};

```
Many devs (including me) just can not wrap their heads round starting with a tiny screen and sizing the project upwards to desktop screens. I wanted to do the same thing as above in an idiomatic v4 style using their new CSS-only configuration techniques, but it seems like the only option to achieve this is by configuring each prefix for each possible prop individually (see below) unlike with v3 config where it could have been done globally with a few lines.
```css
@layer utilities {
  /* xs: ≤479px */
  @media (max-width: 479px) {
    .xs\:w-40 { width: 10rem; }
    .xs\:h-40 { height: 10rem; }
  }

  /* sm: ≤639px */
  @media (max-width: 639px) {
    .sm\:w-48 { width: 12rem; }
    .sm\:h-48 { height: 12rem; }
  }
...
}
```
I tried searching for some V4-specific solutions to this issue but it seems like a new enough problem not many people had really dealt with it to this point. Am I missing some configuration or has this just been blatantly removed because "mobile-first" and that's it?
