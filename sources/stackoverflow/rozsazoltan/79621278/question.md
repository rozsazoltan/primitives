# Stack Overflow Question 79621278

- Question ID: 79621278
- Title: Next.js + Tailwind CSS: Conflict between breakpoints and custom CSS classes
- URL: https://stackoverflow.com/questions/79621278/next-js-tailwind-css-conflict-between-breakpoints-and-custom-css-classes
- Question author: SKY
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I defined breakpoints in `globals.css` like below.
```css
@theme inline {
  --breakpoint-sm: 375px;
  --breakpoint-md: 744px;
  --breakpoint-lg: 1200px;
  /* ... */
}
```

Then in `index.css`, I created custom CSS classes like this.
```css
.text-700-28 {
  font: 700 1.75rem "noto", serif;
}

.text-700-24 {
  font: 700 1.5rem "noto", serif;
}

.text-400-24 {
  font: 400 1.5rem "noto", serif;
}

/* ... */
```

When I tried to use the custom classes combined with breakpoints in my components, the responsive styles didn't apply — only `text-400-12` was applied.
```html
<div className="rounded-[2px] w-full border-1 flex flex-col border-gray-200 gap-[15px] py-[15px] text-400-12 md:text-400-14 lg:text-400-16">
  <div className="px-[20px]">Low to High Price</div>
  <div className="px-[20px]">High to Low Price</div>
  <div className="px-[20px]">CreatedAt</div>
</div>
```

Why is this happening?
