# Stack Overflow Question 75079019

- Question ID: 75079019
- Title: Tailwind CSS fallback for new screen length types such as "lvh", "svh"
- URL: https://stackoverflow.com/questions/75079019/tailwind-css-fallback-for-new-screen-length-types-such-as-lvh-svh
- Question author: Hiroki Yokoiwa
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I wrote `tailwind.config.js` as bellows to use new CSS length types such as `lvh`, `svh`.

```js
module.exports = {
  theme: {
    extend: {
      height: {
        "screen": "100dvh",
        "screen-small": "100svh",
        "screen-large": "100lvh"
      }
    }
  }
}
```
then it successfully exports
```css
.h-screen {
    height: 100dvh;
}
```

But I want to get with fallback properties like
```css
.h-screen {
  height: 100vh; /* fallback for Opera, IE and etc. */
  height: 100dvh;
}
```

Is there any nice way to export fallback properties with Tailwind CSS?
