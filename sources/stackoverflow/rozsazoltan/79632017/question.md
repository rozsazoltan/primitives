# Stack Overflow Question 79632017

- Question ID: 79632017
- Title: Porting complex custom breakpoint from tailwind.config.js to tailwind.css
- URL: https://stackoverflow.com/questions/79632017/porting-complex-custom-breakpoint-from-tailwind-config-js-to-tailwind-css
- Question author: MassivePenguin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm porting our v3 Tailwind app to v4, and have hit a hurdle right at the end of the process.

In `tailwind.config.js` (which I'm trying to eliminate), we have the following declaration:

````lang-js
theme: {
    screens: {
      xxs: '300px',
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '926px',
      xl: '1080px',
      xxl: '1280px',
      '2xl': '1560px',
      
      'desktop-nav': { raw: '(min-width: 800px) and (min-height: 520px)' },
      'landscape-mobile-tablet': {
        raw: '(max-width: 1024px) and (orientation: landscape)',
      },
    },
...
````

I've managed to get the basic breakpoints ported over like so:
````lang-css
@theme {
  --breakpoint-xxs: 300px;
  --breakpoint-xs: 400px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 926px;
  --breakpoint-xl: 1080px;
  --breakpoint-xxl: 1280px;
  --breakpoint-2xl: 1560px;
}
````

...but the complex (`raw`) ones are eluding me. As far as I can see, the docs don't cover using widths, heights and orientations together in custom breakpoints. I'd prefer not to have to change the markup if it can be avoided - has anyone else faced this issue and found a solution?
