# Stack Overflow Question 79401413 — Answers

- Question ID: 79401413
- Question title: Image is not fully displayed after clicking
- Question URL: https://stackoverflow.com/questions/79401413/image-is-not-fully-displayed-after-clicking
- Question author: D4N13L.
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79401950
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79401413/image-is-not-fully-displayed-after-clicking/79401950#79401950
- Question author: D4N13L.

### Answer Markdown

> Everything in Alpine starts with the `x-data` directive.
> 
> `x-data` defines a chunk of HTML as an Alpine component and provides the reactive data for that component to reference.
> 
> Here's an example of a contrived dropdown component:
> 
> ```html
> <div x-data="{ open: false }">
>     <button @click="open = ! open">Toggle Content</button>
>  
>     <div x-show="open">
>         Content...
>     </div>
> </div>
> ```
>
> Don't worry about the other directives in this example (`@click` and `x-show`), we'll get to those in a bit. For now, let's focus on `x-data`.

* [`x-data` directive](https://alpinejs.dev/directives/data) - Alpine.js Docs

The variables declared under `x-data` can only be used within the specific component. Since your Lightbox Modal is not inside the `x-data` div, those variables are not valid there and the changes are not detected. After placing them in a shared div, it works correctly:

**Wrong example**
```html
<!-- Gallery Section with Lightbox -->
<div x-data="{ open: false, image: '' }" class="max-w-7xl mx-auto py-8">
  ...
</div>

<!-- Lightbox Modal -->
<div x-show="open" x-cloak class="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
  ...
</div>
```

**Successfully example**
```html
<div x-data="{ open: false, image: '' }">
  <!-- Gallery Section with Lightbox -->
  <div class="max-w-7xl mx-auto py-8">
    ...
  </div>

  <!-- Lightbox Modal -->
  <div x-show="open" x-cloak class="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
    ...
  </div>
</div>
```

### Reproduction (without Laravel)

I left out Laravel from the reproduction so that it can be run directly from the browser. To reproduce the issue, Laravel is not necessary, only Alpine is required.

So instead of your @foreach, I used an Alpine template, which you can remove later. This way, your `x-data` issue can be reproduced online without Laravel for others.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    body {
      background-color: #000;
      color: #fff;
    }

    a {
      color: #ff0000;
    }

    a:hover {
      color: #ff5555;
    }

    [x-cloak] {
      display: none !important;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>

    <body>
      <div x-data="{ open: false, image: '' }" class="min-h-screen flex flex-col"> 
        <!-- Gallery Section with Lightbox -->
        <div class="max-w-7xl mx-auto py-8">
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <template x-for="(img, index) in Array.from({ length: 33 }, (_, i) => i + 1)" :key="index">
              <div
                class="bg-gray-900 rounded-lg overflow-hidden shadow-md cursor-pointer"
                @click="open = true; image = `https://picsum.photos/400/400?${index}`"
               >
                <img :src="`https://picsum.photos/400/400?${index}`" alt="Obrazek_cislo" class="w-full h-48 object-cover">
              </div>
            </template>
          </div>
        </div>

        <!-- Lightbox Modal -->
        <div
          x-show="open"
          x-cloak
          class="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50"
          @click.away="open = false"
        >
          <div class="relative max-w-4xl w-full">
            <button class="absolute top-4 right-4 text-white text-3xl" @click="open = false">&times;</button>
            <img :src="image" class="w-full max-h-screen object-contain">
          </div>
        </div>
      </div>
    </body>

<!-- end snippet -->
