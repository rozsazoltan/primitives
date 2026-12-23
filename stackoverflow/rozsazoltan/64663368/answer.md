# Stack Overflow Question 64663368 — Answers

- Question ID: 64663368
- Question title: Background Image with opacity in TailwindCSS
- Question URL: https://stackoverflow.com/questions/64663368/background-image-with-opacity-in-tailwindcss
- Question author: Pranta
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79837159
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64663368/background-image-with-opacity-in-tailwindcss/79837159#79837159
- Question author: Pranta

### Answer Markdown

The goal of TailwindCSS is to write as little custom, element-specific CSS as possible. I think in this case, what [Crysfel outlines is perfectly fine](https://stackoverflow.com/a/64667373/15167500) if you move this long declaration into an arbitrary value.

```html
<header
  class="
    relative bg-fixed bg-center bg-cover bg-no-repeat
    bg-[linear-gradient(rgba(135,80,156,0.9),rgba(135,80,156,0.9)),url(img/hero-bg.jpg)]
  "
>
  ...
</header>
```

Shortest example:

```html
<header
  class="
    relative bg-fixed bg-center bg-cover bg-no-repeat
    bg-[linear-gradient(rgba(0,0,0,0.9),rgba(0,0,0,0.9)),url(img/hero-bg.jpg)]
  "
>
  ...
</header>
```

With variables:

```html
<header
  class="
    relative bg-fixed bg-center bg-cover bg-no-repeat
    [--bg-opacity:0.9] [--bg-opacity-color:0,0,0]
    bg-[linear-gradient(rgba(var(--bg-opacity-color),var(--bg-opacity)),rgba(var(--bg-opacity-color),var(--bg-opacity))),url(img/hero-bg.jpg)]
  "
>
  ...
</header>
```

And if you want to do this not just with `rgba()` colors but also with default `oklch()` colors or any other color type, I recommend [the new `bg-{image}/{opacity}` utility variant introduced by rozsazoltan](https://stackoverflow.com/a/79837064/15167500). It's similar to my variable-based example but much cleaner and requires less duplication if you use the solution in multiple places.
* Reference: [`bg-{image}/{opacity}`](https://stackoverflow.com/a/79837064/15167500)

Otherwise, the `opacity-*` utility works on an `img` element, or it can also be applied to the parent element of a `background-image`.
* Reference: [`<img>` element with `opacity-*` OR `bg-{image}` utility with `opacity-*` from parent element](https://stackoverflow.com/a/79837133/15167500)

## Answer 2 of 3

- Answer ID: 79837133
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64663368/background-image-with-opacity-in-tailwindcss/79837133#79837133
- Question author: Pranta

### Answer Markdown

If it's not important for you to use the `background-image` property, using an `img` element could also be considered.

* [TailwindCSS v4 Playground for `<img>` element with `opacity-*` utility](https://play.tailwindcss.com/IOtsCq0pEn)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="w-screen bg-amber-400 p-4 flex gap-4">
      <img class="size-16 opacity-30" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-50" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-70" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-100" src="https://picsum.photos/100/100" />
    </div>
    <div class="w-screen p-4 flex gap-4">
      <img class="size-16 opacity-30 bg-opacity-amber-400" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-50 bg-opacity-amber-400" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-70 bg-opacity-amber-400" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-100 bg-opacity-amber-400" src="https://picsum.photos/100/100" />
    </div>
    <div class="w-screen p-4 flex gap-4" style="background-color: black;">
      <img class="size-16 opacity-30" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-50" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-70" src="https://picsum.photos/100/100" />
      <img class="size-16 opacity-100" src="https://picsum.photos/100/100" />
    </div>

<!-- end snippet -->

But the previous example also works with the `background-image` property.

* [TailwindCSS v4 Playground for `bg-{image}` utility with `opacity-*` from parent element](https://play.tailwindcss.com/pxtmzk8OKl)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="w-screen bg-amber-400 p-4 flex gap-4">
      <div class="size-16 opacity-30"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-50"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-70"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-100"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
    </div>
    <div class="w-screen p-4 flex gap-4">
      <div class="size-16 opacity-30 bg-opacity-amber-400"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-50 bg-opacity-amber-400"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-70 bg-opacity-amber-400"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-100 bg-opacity-amber-400"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
    </div>
    <div class="w-screen p-4 flex gap-4" style="background-color: black;">
      <div class="size-16 opacity-30"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-50"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-70"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
      <div class="size-16 opacity-100"><div class="size-16 bg-[url(https://picsum.photos/100/100)]"></div></div>
    </div>

<!-- end snippet -->

## Answer 3 of 3

- Answer ID: 79837064
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64663368/background-image-with-opacity-in-tailwindcss/79837064#79837064
- Question author: Pranta

### Answer Markdown

Although there are a few good answers that solve the problem in CSS, my answer specifically addresses extending the `bg-*` TailwindCSS utility to allow specifying `bg-{url}/{opacity}`. Unfortunately, this requires knowing at least one parent component's color (by default I set it to white), but I also provide a `bg-opacity-*` utility (which doesn’t exist in v4, so it's free to use) for manually overriding the color.

* [TailwindCSS v4 Playgroud for `bg-{image}/{opacity}` custom utility](https://play.tailwindcss.com/YzIqQf1ESz?size=1152x720)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* Extending bg-* with new rules:
       - for colors, override the --tw-parent-bg-color variable with the color value so it can be used in child elements
       - if a modifier exists and the value is not a concrete color name (99% of the time it could be an image), implement the CSS solution for combining a transparent color with an image
    */
    @utility bg-* {
      --tw-parent-bg-color: --value(--color-*);
      background-image: linear-gradient(
        color-mix(in srgb, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent),
        color-mix(in srgb, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent)
      ), --value([*]);
      @supports (color: color-mix(in lab, red, red)) {
        background-image: linear-gradient(
          color-mix(in oklab, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent),
          color-mix(in oklab, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent)
        ), --value([*]);
      }
    }

    /* Setting the variable via @property, which is supported by the Baseline 2023 browsers targeted by v4 */
    @property --tw-parent-bg-color {
      syntax: "*";
      inherits: true;
      initial-value: #fff;
    }

    /* An extra utility to manipulate --tw-parent-bg-color; it's not strictly necessary if the parent's bg can be clearly inferred through CSS variable inheritance */
    @utility bg-opacity-* {
      --tw-parent-bg-color: --value(--color-*, [*]);
    }
    </style>

    <!-- Example where it inherits the color from the parent -->
    <div class="w-screen bg-amber-400 p-4 flex gap-4">
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/30"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/50"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/70"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/100"></div>
    </div>

    <!-- Example showing that it has no effect on bg-{color}/{opacity} -->
    <div class="w-screen bg-amber-400 p-4 flex gap-4">
      <div class="size-16 bg-sky-500/30"></div>
      <div class="size-16 bg-sky-500/50"></div>
      <div class="size-16 bg-sky-500/70"></div>
      <div class="size-16 bg-sky-500/100"></div>
    </div>

    <!-- Example where you declare a custom color -->
    <div class="w-screen p-4 flex gap-4">
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/30 bg-opacity-amber-400"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/50 bg-opacity-amber-400"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/70 bg-opacity-amber-400"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/100 bg-opacity-amber-400"></div>
    </div>

    <!-- Example where it cannot detect the parents color -->
    <div class="w-screen p-4 flex gap-4" style="background-color: black;">
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/30"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/50"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/70"></div>
      <div class="size-16 bg-[url(https://picsum.photos/100/100)]/100"></div>
    </div>

<!-- end snippet -->
