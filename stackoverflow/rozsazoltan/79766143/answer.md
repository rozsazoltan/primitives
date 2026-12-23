# Stack Overflow Question 79766143 — Answers

- Question ID: 79766143
- Question title: Placing text over a div with a set opacity background with Tailwind
- Question URL: https://stackoverflow.com/questions/79766143/placing-text-over-a-div-with-a-set-opacity-background-with-tailwind
- Question author: Jim
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79766165
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79766143/placing-text-over-a-div-with-a-set-opacity-background-with-tailwind/79766165#79766165
- Question author: Jim

### Answer Markdown

### `opacity-*` utility

Yes, the CSS `opacity` property applies to the element itself and all of its children, including both the content and the background.

If you want to use opacity only for the background, you need to separate the background element from the content element, like this:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="relative min-h-[600px] w-full md:w-3/4 mx-auto my-2 border-4 border-green-900 rounded-md overflow-hidden">
      <!-- Background -->
      <div class="
        absolute inset-0 bg-no-repeat bg-cover
        bg-[url(https://picsum.photos/1000/600)] opacity-40
      "></div>
      
      <!-- Content -->
      <div class="relative flex items-center justify-center min-h-[600px]">
        <div class="text-4xl text-black font-extrabold">Welcome</div>
      </div>
    </div>

<!-- end snippet -->

Extra: I see that you're passing the image URL inside the style attribute. In TailwindCSS, it's perfectly valid to use an arbitrary value and specify a class name like this: `bg-[url(image.jpg)]`. And if a variable contains the URL for the image, then like this: `bg-(image:--picture)`.

### Instead of two elements use pseudo-element

Or instead of splitting it into two elements, you can add the background to a pseudo-element as well.

In this case, make sure that the content is positioned in front of the background along the z-axis.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="min-h-[600px] w-full md:w-3/4 mx-auto my-2 border-4 border-green-900 rounded-md overflow-hidden">
      <div class="
        relative flex items-center justify-center min-h-[600px]
        
        before:absolute before:inset-0 before:bg-no-repeat before:bg-cover
        before:bg-[url(https://picsum.photos/1000/600)] before:opacity-40
      ">
        <div class="relative text-4xl text-black font-extrabold">Welcome</div>
      </div>
    </div>

<!-- end snippet -->

### Alternative for transparent `bg-image` without `opacity-*`

Although there are alternative solutions in CSS, I think it's worth mentioning how these can be implemented purely with TailwindCSS utilities:

Source: [Can I set an opacity only to the background image of a div?](https://stackoverflow.com/a/27505936/15167500)

The quoted source performs an extensive background-image definition, meaning it declares a gradient first, followed by the image.

```none
bg-[linear-gradient(rgba(255,255,255,0.6),rgba(255,255,255,0.6)),url(image.jpg)]
```

It's important that if you provide the configuration inline like this, you should avoid using spaces. You can replace spaces with the `_` character, but if it's not required and doesn't bother you, it's better to just leave them out.

In the solution, you can specify the color used for the dimming. I changed the example background color so you can see the difference. Of course, you can use a color other than white if you prefer.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex gap-2 p-4 w-full h-dvh bg-gray-500">
      <!-- Original -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[url(https://picsum.photos/1000/600)] opacity-40
        ">
          <div class="relative flex flex-col items-center justify-center h-full">
            <div class="text-4xl text-black font-extrabold">Welcome</div>
            <div class="text-2xl text-center">Original</div>
          </div>
        </div>
      </div>
      
      <!-- Separated background/content -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[url(https://picsum.photos/1000/600)] opacity-40
        "></div>

        <!-- Content -->
        <div class="relative flex flex-col items-center justify-center h-full">
          <div class="text-4xl text-black font-extrabold">Welcome</div>
          <div class="text-2xl text-center">Separated background with opacity</div>
        </div>
      </div>
      
      <!-- Alternative with linear-gradient -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[linear-gradient(rgba(255,255,255,0.6),rgba(255,255,255,0.6)),url(https://picsum.photos/1000/600)]
        ">
          <div class="relative flex flex-col items-center justify-center h-full">
            <div class="text-4xl text-black font-extrabold">Welcome</div>
            <div class="text-2xl text-center">Alternative with<br>linear-gradient</div>
          </div>
        </div>
      </div>
    </div>

<!-- end snippet -->

**Note**: In the runnable example, I included your code, the separated variation, and the third example applies to the current text.

You can also declare the value in a CSS variable and reference the CSS variable in the way mentioned above:

```css
:root {
  --my-transparent-bg:
      linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)),
      url(https://picsum.photos/1000/600);
}
```

```none
bg-(image:--my-transparent-bg)
```

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    :root {
      --my-transparent-bg:
          linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)),
          url(https://picsum.photos/1000/600);
    }
    </style>

    <div class="bg-gray-500 flex gap-2 p-4 w-full h-dvh">
      <!-- Original -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[url(https://picsum.photos/1000/600)] opacity-40
        ">
          <div class="relative flex flex-col items-center justify-center h-full">
            <div class="text-4xl text-black font-extrabold">Welcome</div>
            <div class="text-2xl text-center">Original</div>
          </div>
        </div>
      </div>
      
      <!-- Separated background/content -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[url(https://picsum.photos/1000/600)] opacity-40
        "></div>

        <!-- Content -->
        <div class="relative flex flex-col items-center justify-center h-full">
          <div class="text-4xl text-black font-extrabold">Welcome</div>
          <div class="text-2xl text-center">Separated background with opacity</div>
        </div>
      </div>
      
      <!-- Alternative with linear-gradient -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-(image:--my-transparent-bg)
        ">
          <div class="relative flex flex-col items-center justify-center h-full">
            <div class="text-4xl text-black font-extrabold">Welcome</div>
            <div class="text-2xl text-center">Alternative with<br>linear-gradient</div>
          </div>
        </div>
      </div>
    </div>

<!-- end snippet -->

But the `bg-image` utility can be extended with a custom name using `@theme` starting from v4:

```css
@theme {
  --background-image-custom:
      linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)),
      url(https://picsum.photos/1000/600);
}
```
```none
bg-custom
```

* [`backgroundImage` in tailwind.config.js not working after upgrade to TailwindCSS v4](https://stackoverflow.com/a/79727493/15167500)

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --background-image-custom:
          linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)),
          url(https://picsum.photos/1000/600);
    }
    </style>

    <div class="bg-gray-500 flex gap-2 p-4 w-full h-dvh">
      <!-- Original -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[url(https://picsum.photos/1000/600)] opacity-40
        ">
          <div class="relative flex flex-col items-center justify-center h-full">
            <div class="text-4xl text-black font-extrabold">Welcome</div>
            <div class="text-2xl text-center">Original</div>
          </div>
        </div>
      </div>
      
      <!-- Separated background/content -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-[url(https://picsum.photos/1000/600)] opacity-40
        "></div>

        <!-- Content -->
        <div class="relative flex flex-col items-center justify-center h-full">
          <div class="text-4xl text-black font-extrabold">Welcome</div>
          <div class="text-2xl text-center">Separated background with opacity</div>
        </div>
      </div>
      
      <!-- Alternative with linear-gradient -->
      <div class="relative h-full w-1/3 px-4 overflow-hidden">
        <!-- Background -->
        <div class="
          absolute inset-0 bg-no-repeat bg-cover
          bg-custom
        ">
          <div class="relative flex flex-col items-center justify-center h-full">
            <div class="text-4xl text-black font-extrabold">Welcome</div>
            <div class="text-2xl text-center">Alternative with<br>linear-gradient</div>
          </div>
        </div>
      </div>
    </div>

<!-- end snippet -->
