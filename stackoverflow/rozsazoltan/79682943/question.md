# Stack Overflow Question 79682943

- Question ID: 79682943
- Title: Horizontally center last items in grid-system by using TailwindCSS utilities
- URL: https://stackoverflow.com/questions/79682943/horizontally-center-last-items-in-grid-system-by-using-tailwindcss-utilities
- Question author: Mr.Singh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using TailwindCSS v3 and trying to place the last item horizontally center. But its always rendering at left.

```html
<div class="grid grid-cols-4 gap-4 text-center">
    <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
    </div>

    <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
    </div>

    <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
    </div>

    <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
    </div>

    <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
    </div>
</div>
```

[![output][1]][1]


  [1]: https://i.sstatic.net/XIN6y4Wc.png
