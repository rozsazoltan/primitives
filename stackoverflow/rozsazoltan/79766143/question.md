# Stack Overflow Question 79766143

- Question ID: 79766143
- Title: Placing text over a div with a set opacity background with Tailwind
- URL: https://stackoverflow.com/questions/79766143/placing-text-over-a-div-with-a-set-opacity-background-with-tailwind
- Question author: Jim
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a div with a background image and it's opacity is set to 40%. This is TailwindCSS v4.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="relative">
      <div class="absolute inset-0 min-h-[600px] w-full md:w-3/4 bg-no-repeat bg-cover mx-auto my-2 border border-4 border-green-900 rounded-md opacity-40 flex items-center justify-center" style="{{ addShadow() }}; background-image: url(https://picsum.photos/1000/600);">
        <div class="my-auto text-center">
          <div class="my-auto text-4xl text-black font-extrabold ">Welcome</div>
        </div>
      </div>
    </div>

<!-- end snippet -->

When I run this the Welcome appears also be 40% rather than normal. I tried adding opacity 100 but it made no difference.

Anyone know a solution?
