# Stack Overflow Question 79499818

- Question ID: 79499818
- Title: How to use custom color themes in TailwindCSS v4
- URL: https://stackoverflow.com/questions/79499818/how-to-use-custom-color-themes-in-tailwindcss-v4
- Question author: 卢佳楠
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

My `tailwind.config.js` in v3 looks like this, but I can't find a way to use it in v4:

```js
theme: {
  extend: {
    colors: {
      lightHover: '#fcf4ff',
      darkHover: '#2a004a',
      darktheme: '#11001f',
    },
    fontFamily: {
      Outfit: ["Outfit", "sans-serif"],
      Ovo: ["Ovo", "serif"]
    },
    boxShadow: {
      'black': '4px 4px 0 #000',
      'white': '4px 4px 0 #fff',
    },
    gridTemplateColumns: {
      'auto': 'repeat(auto-fit, minmax(200px, 1fr))'
    }
  },
},
darkMode: 'selector',
```

This is a piece of code for v3,and I can customize the color of the dark theme instead of using black like this:
```html
<div className="dark:bg-darktheme"></div>
```

But how can I do the same thing in v4? Does anyone have the same problem? Just write `bg-black`?

Can't find detailed `tailwind.config.js` documentation.
