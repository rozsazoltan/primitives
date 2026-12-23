# Stack Overflow Question 75705683

- Question ID: 75705683
- Title: Defining breakpoints for a desktop-first approach using maximum values instead of minimum values
- URL: https://stackoverflow.com/questions/75705683/defining-breakpoints-for-a-desktop-first-approach-using-maximum-values-instead-o
- Question author: Lawrence Le
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind and changed the default behavior of responsive styling to Destop-first, by adding these to tailwind.config.js:

```js
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      ...
      screens: {
        '2xl': { max: '1536px' },
        xl: { max: '1280px' },
        lg: { max: '1024px' },
        md: { max: '768px' },
        sm: { max: '640px' },
        xs: { max: '480px' },
      },
    },
  },
}
```

When I use these breakpoints, it doesn't work at the smaller screen at the second (smaller) breakpoint. For example:

```html
<h1 className="text-8xl leading-[120px] lg:text-7xl md:text-5xl">
    Lorem Ipsum
</h1>
```

will have this as in inspection: [image](https://i.sstatic.net/vfkmL.png)

So I wondered if any thing we can do to help this, or I need to use the default Mobile-first responsiveness of Tailwind in order to use many breakpoints. 
Any help would be highly appreciated. Thank you !
