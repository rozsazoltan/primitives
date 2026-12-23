# Stack Overflow Question 69687530

- Question ID: 69687530
- Title: How to build dynamically class names with Tailwind CSS
- URL: https://stackoverflow.com/questions/69687530/how-to-build-dynamically-class-names-with-tailwind-css
- Question author: Wesley Janse
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am currently building a component library for my next project with Tailwind CSS, I just ran into a small issue when working on the Button component.

I'm passing in a prop like `'primary'` or `'secondary'` that matches a color I've specified in the `tailwind.config.js` then I want to assign that to the button component using `Template literals` like so: `bg-${color}-500`

```html
<button
  className={`
    w-40 rounded-lg p-3 m-2 font-bold transition-all duration-100 border-2 active:scale-[0.98]
    bg-${color}-500
  `}
  onClick={onClick}
  type="button"
  tabIndex={0}
>
  {children}
</button>
```

The class name comes through in the browser just fine, it shows `bg-primary-500` in the DOM, but not in the applied styles tab. 

[![enter image description here][1]][1]

The theming is configured like so:

```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#B76B3F',
        },
        secondary: {
          500: '#344055',
        },
      },
    },
  },
}
```

But it doesn't apply any styling. If I just add `bg-primary-500` manually it works fine. 

I'm honestly just wondering if this is because of the JIT compiler not picking dynamic class names up or if I'm doing something wrong (or this is just NOT the way to work with Tailwind CSS).

  [1]: https://i.sstatic.net/Bwcq3.png
