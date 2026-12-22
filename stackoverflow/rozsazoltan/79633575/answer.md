# Stack Overflow Question 79633575 — Answers

- Question ID: 79633575
- Question title: How to make image scale to fit its container in TailwindCSS and ShadCN Dialog?
- Question URL: https://stackoverflow.com/questions/79633575/how-to-make-image-scale-to-fit-its-container-in-tailwindcss-and-shadcn-dialog
- Question author: francosang
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79633581
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79633575/how-to-make-image-scale-to-fit-its-container-in-tailwindcss-and-shadcn-dialog/79633581#79633581
- Question author: francosang

### Answer Markdown

I modified the example because percentages are quite unstable values. I'm using rem to ensure the initial layout looks the same for everyone. As we can see, the image overflows:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <body class="bg-gray-300">
      <div class="flex min-h-[7rem] max-h-[10rem] min-w-[7rem] max-w-[28rem] flex-col bg-white p-4">
        <div class="flex grow gap-6">

          <!-- Left column -->
          <div class="flex flex-1 justify-center overflow-hidden rounded-lg bg-gray-200">
            <img
              class="h-full max-h-full w-auto max-w-full rounded-lg object-contain"
              src="https://picsum.photos/1080/1920"
              alt="Preview"
            />
          </div>

          <!-- Right column -->
          <div class="flex-1 space-y-4">
            <div class="text-xl font-semibold">Title</div>
            <p>Some content</p>
          </div>
        </div>
      </div>
    </body>

<!-- end snippet -->

The parent's constraints do not directly affect the size of its flex children. You can hide the overflowing parts using `overflow-hidden`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <body class="bg-gray-300">
      <div class="flex min-h-[7rem] max-h-[10rem] min-w-[7rem] max-w-[28rem] flex-col bg-white p-4">
        <div class="flex grow gap-6 overflow-hidden"> <!-- HERE -->
          <!-- Left column -->
          <div class="flex flex-1 justify-center overflow-hidden rounded-lg bg-gray-200">
            <img
              class="h-full max-h-full w-auto max-w-full rounded-lg object-contain"
              src="https://picsum.photos/1080/1920"
              alt="Preview"
            />
          </div>

          <!-- Right column -->
          <div class="flex-1 space-y-4">
            <div class="text-xl font-semibold">Title</div>
            <p>Some content</p>
          </div>
        </div>
      </div>
    </body>

<!-- end snippet -->

All these flex containers, however, produce a somewhat strange result. We could solve it in a simpler way:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <body class="bg-gray-300">
      <div class="flex min-h-[7rem] max-h-[10rem] min-w-[7rem] max-w-[28rem] gap-4 bg-white p-4 overflow-hidden rounded-lg">
        
        <!-- Image container -->
        <div class="flex-1 bg-gray-200 flex items-center justify-center overflow-hidden rounded-lg">
          <img 
            src="https://picsum.photos/1080/1920" 
            alt="Preview" 
            class="max-h-full max-w-full rounded-lg object-contain"
          />
        </div>

        <!-- Text content -->
        <div class="flex-1 space-y-4">
          <div class="text-xl font-semibold mb-2">Title</div>
          <p>Some content</p>
        </div>

      </div>
    </body>

<!-- end snippet -->
