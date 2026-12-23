# Stack Overflow Question 79724498

- Question ID: 79724498
- Title: Hover ring is blocked by image in container
- URL: https://stackoverflow.com/questions/79724498/hover-ring-is-blocked-by-image-in-container
- Question author: BFP
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to apply a hover ring effect to a container using Tailwind CSS. The ring appears when I hover, but it only shows around the left side of the container. The right side, which contains an image, seems to block or clip the ring effect.[![enter image description here][1]][1]

```
<div className="h-[175px] w-full bg-white flex items-center cursor-pointer hover:ring-4 ring-inset ring-red-100">
  <div
    className={`${
      image ? "w-3/4" : "w-full"
    } h-full flex flex-col justify-center items-center`}
  >
    {typeof children === "function" ? children(activeTab) : children}
  </div>
  {image && (
    <div className='w-1/4 h-full'>
      <img
        className="h-full object-cover object-bottom"
        src={image}
        alt="image"
      />
    </div>
  )}
</div>
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-[175px] w-full bg-white flex items-center cursor-pointer ring-4 ring-inset ring-orange-500">
      <div
        class="w-3/4 h-full flex flex-col justify-center items-center"
      >
        Type
      </div>
      <div class='w-1/4 h-full'>
        <img
          class="h-full object-cover object-bottom"
          src="https://fastly.picsum.photos/id/233/500/300.jpg?hmac=SsuqTqFQrkMhgY1XhIgAEC4v4R2CqhaFG3SGbgs76W0"
          alt="image"
        />
      </div>
    </div>

<!-- end snippet -->


  [1]: https://i.sstatic.net/2fmpx87M.png
