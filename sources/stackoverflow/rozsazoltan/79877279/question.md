# Stack Overflow Question 79877279

- Question ID: 79877279
- Title: How to install and use TailwindCSS into StencilJS via PostCSS
- URL: https://stackoverflow.com/questions/79877279/how-to-install-and-use-tailwindcss-into-stenciljs-via-postcss
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

StencilJS is a fairly mature framework, yet there is no clear installation guide for it in the TailwindCSS documentation. Likewise, StencilJS itself does not say much about the implementation of CSS systems.

I tried to implement TailwindCSS myself using PostCSS, but it did not work properly. I followed the TailwindCSS documentation:
* https://tailwindcss.com/docs/installation/using-postcss

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

**my-component.css**
```css
@import "tailwindcss";
```

I don't see any results; it's as if TailwindCSS wasn't integrated at all, and StencilJS is ignoring my PostCSS configuration. How to install TailwindCSS into StencilJS via PostCSS?
