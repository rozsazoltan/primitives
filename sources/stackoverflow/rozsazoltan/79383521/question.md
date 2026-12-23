# Stack Overflow Question 79383521

- Question ID: 79383521
- Title: Image taking whole space with tailwind
- URL: https://stackoverflow.com/questions/79383521/image-taking-whole-space-with-tailwind
- Question author: ixx
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to make a super simple landing page with a hero showing title etc. and pictures of watch and phone. Currently it looks like this:

[![enter image description here][1]][1] 

The markup:

```html
<html>
  <head>
    <link
      href="https://unpkg.com/tailwindcss@^1.0/dist/tailwind.min.css"
      rel="stylesheet"
    />
  </head>
  <body>
    <div class="flex flex-col md:flex-row items-center justify-between p-20">
      <div class="text-center md:text-left space-y-4">
        <h1 class="text-4xl font-bold text-green-600">App Name</h1>
        <div class="text-lg text-gray-700">Slogan blablabla</div>
        <img
          src="download_on_appstore.svg"
          title="Download on App Store"
          class="h-12 mx-auto md:mx-0"
        />
      </div>

      <div class="flex flex-row items-end gap-4 mt-6">
        <img src="watch.png" title="Watch" class="h-32 flex-none" />
        <img
          src="iphone.png"
          title="Phone"
          class="h-64 flex-none shrink-0 grow-0"
        />
      </div>
    </div>
  </body>
</html>
```

I'm now trying to make the phone picture bigger and no matter what height I choose, if it's different than the current height of `h-64` it takes the whole space: a giant phone shows on the right. I've tried with different heights (also smaller than `h-64`), height in pixels (`h-[200px]`), and setting height on the container and it makes no difference. How do I fix this?

  [1]: https://i.sstatic.net/trez0vry.png
