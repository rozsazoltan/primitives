# Stack Overflow Question 79650000

- Question ID: 79650000
- Title: Custom responsive container in Tailwind CSS 4.x
- URL: https://stackoverflow.com/questions/79650000/custom-responsive-container-in-tailwind-css-4-x
- Question author: Denis Kulagin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In Tailwind CSS 3.x I managed to set up responsive column of my own via `addComponents` function inside `tailwind.config.js`:

```js
export default {
  plugins: [
    function ({addComponents, theme}) {
      addComponents({
        '.container': {
          width: '100%',
          paddingLeft: 0, // Add padding from the theme
          paddingRight: 0,
        },
        '@screen sm': {
          '.container': {
            maxWidth: '540px', // Custom max-width for small screens
          },
        },
      })
    },
  ]
}
```

In Tailwind 4.x I managed to set up `.container` via `@layer components`:
```css
@layer components {
  .container {
    width: 100%;
    padding-left: 0;
    padding-right: 0;
  }
}
```

But how do I set up variants for different screen sizes?
