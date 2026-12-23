# Stack Overflow Question 61531007

- Question ID: 61531007
- Title: Tailwind background-opacity
- URL: https://stackoverflow.com/questions/61531007/tailwind-background-opacity
- Question author: Martyn Ball
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to apply a background opacity to a div using tailwinds, I have attempted to do it within the classes, using no custom settings within `tailwind.js`

```html
<div class="expanded fixed inset-0 bg-black bg-opacity-50 w-full h-full flex items-start justify-center pt-12 z-10">
    <input type="text" class="border-r border-gray">
</div>
```

This just displays a black background with no change to he opacity, so I have tried it within a custom class in case the post processing needs to do some magic:

```sass
.expanded 
    @apply bg-black bg-opacity-50
```

However, I just get the following error doing it that way:
> `@apply` cannot be used with `.bg-opacity-50` because `.bg-opacity-50` either cannot be found

Running **npm list** displays my tailwinds version as 1.4.1 which should be found to support this feature:

```
+-- tailwindcss@1.4.1
| +-- @fullhuman/postcss-purgecss@2.1.2
| | +-- postcss@7.0.27 deduped
| | `-- purgecss@2.1.2
| |   +-- commander@5.1.0
| |   +-- glob@7.1.6 deduped
| |   +-- postcss@7.0.27 deduped
| |   `-- postcss-selector-parser@6.0.2 deduped
```
