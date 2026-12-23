# Stack Overflow Question 79725062

- Question ID: 79725062
- Title: How to can declare custom group-open variant for hamburger menu?
- URL: https://stackoverflow.com/questions/79725062/how-to-can-declare-custom-group-open-variant-for-hamburger-menu
- Question author: F Adam
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to create a hamburger menu that upon clicking the top and bottom lines rotate to indicate open but it wont work for some reason. 

**index.html**
```html
<div id="mobile-menu-button" class="group">
  <div class="bg-zinc-200 rounded-full h-1 w-8 group-open:rotate-45 group-open:top-2"></div>
  <div class="bg-zinc-200 rounded-full h-1 w-8 my-1 opacity-100 group-open:opacity-0"></div>
  <div class="transition-all bg-zinc-200 rounded-full h-1 w-8 group-open:-rotate-45 group-open:bottom-2"></div>
</div>
```

```css
@import "tailwindcss";

@theme {
  --font-quicksand: "Quicksand", sans-serif;
}
@layer base {
  body {
    font-family: var(--font-quicksand);
  }
}
@layer components {
  .menu-item {
    @apply flex relative h-full items-center p-4 cursor-pointer text-pink-200 hover:text-zinc-200 hover:bg-white/10 transition-colors ease-in-out;
  }
}

@variant group-open {
  &: is(: where(.group): is(.open, [open], : popover-open, : open) *);
  @slot;
}
```
