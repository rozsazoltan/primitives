# Stack Overflow Question 68334126

- Question ID: 68334126
- Title: How to set correct shadow-color inside config to be rendered as RGB/RGBA?
- URL: https://stackoverflow.com/questions/68334126/how-to-set-correct-shadow-color-inside-config-to-be-rendered-as-rgb-rgba
- Question author: Ihar Aliakseyenka
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

TailwindCSS provides good option to get value from config inside another config object:
```js
module.exports = {
  theme: {
    colors: {
      primary: 'red'
    },
    extend: {
      colors: theme => ({
        secondary: theme('colors.primary') // will be red 
      })
    }
  }
}
```

But this doesn't work when I want to create classes using RGBA. I want to create something like:
```js
module.exports = {
  theme: {
    colors: {
      primary: 'red'
    },
    extend: {
      boxShadow: theme => ({
        extra: "0 0 999px rgba(theme('colors.primary'), .25))"
      }),
    }
  }
}
```

This will render `0 0 999px rgba(red, .25)` which is not correct CSS value - you need to pass `red` as `255, 0, 0`. But I want to use `colors.primary` as it was defined in my config.

I know TailwindCSS has it's own build utils for converting colors like `asRgba`, `withAlphaVariable`. For example, when you use `text-white` Tailwind renders it as `color: rgba(255, 255, 255, var(--tw-text-opacity));`. But how can I use it?

So basically how can I achieve this - pass color key from my config into another property and get rendered it as RGB/RGBA? 

**Update:** I want third square (TW) to work as others

[DEMO][1]


  [1]: https://play.tailwindcss.com/mAN6dX7Cw8?file=config
