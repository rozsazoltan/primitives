# Stack Overflow Question 70754961

- Question ID: 70754961
- Title: Force tailwind to use compatible rgb() syntax?
- URL: https://stackoverflow.com/questions/70754961/force-tailwind-to-use-compatible-rgb-syntax
- Question author: henrikl
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm porting an app using TailwindCSS to work with IE11. Unfortunately, TailwindCSS insists on generating colors using the modern [W3C CSS Color Module Level 4 `rgb()`][1] syntax, which does not appear to be working in IE, e.g. it generates classes like these:
``` css
.bg-blue-500 {
  --tw-text-opacity: 1;
  color: rgb(59 130 246 / var(--tw-bg-opacity));
}
```

I have tried using [postcss-color-rgb][2] in my postcss pipeline to transform this back into the usual syntax to no avail:
``` js
postcss([
    require('tailwindcss')(twConfig),
    require('postcss-color-rgb'),
    require('autoprefixer'),
]).process(cssContent, {
    from: css,
    to: `build/${name}.css.tmp`
})
```

Tailwind claims to be compatible with any modern browser, which some might dare to classify IE11 as. Any thoughts on getting TailwindCSS to play nicely with IE11 here?

  [1]: https://drafts.csswg.org/css-color/#funcdef-rgb
  [2]: https://github.com/dmarchena/postcss-color-rgb
