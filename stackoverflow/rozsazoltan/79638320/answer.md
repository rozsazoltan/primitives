# Stack Overflow Question 79638320 — Answers

- Question ID: 79638320
- Question title: How to overwrite container width in TailwindCSS v4?
- Question URL: https://stackoverflow.com/questions/79638320/how-to-overwrite-container-width-in-tailwindcss-v4
- Question author: fajriyan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79638328
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79638320/how-to-overwrite-container-width-in-tailwindcss-v4/79638328#79638328
- Question author: fajriyan

### Answer Markdown

### Solution

Related documentation for using `@container` class in v4:

* [Use the `@container` class to mark an element as a container](https://tailwindcss.com/docs/responsive-design#basic-example) - TailwindCSS v4 Docs

Starting with TailwindCSS v4, the CSS-first configuration is primarily used. In this setup, core theme customizations are made using the `@theme` directive, and you can only use the listed valid namespaces.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variables](https://tailwindcss.com/docs/theme) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

To override the default breakpoints, use the `--breakpoint` namespace. Since you are using `px`-based breakpoints, I recommend disabling the original `rem`-based breakpoints by setting them to `--breakpoint-*: initial;`. This is because TailwindCSS cannot determine the exact `px` value of dynamic 1rem at compile time - it may vary - and as a result, it always considers the `rem`-based values stronger than `px`. You should never mix `px` and `rem` in breakpoints.

* [Using custom breakpoints sizes](https://tailwindcss.com/docs/responsive-design#using-custom-breakpoints) - TailwindCSS v4 Docs
* [Removing default breakpoints](https://tailwindcss.com/docs/responsive-design#removing-default-breakpoints) - TailwindCSS v4 Docs
* [Targeting a breakpoint range: `max-sm`, `max-md`, ...](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range) - TailwindCSS v4 Docs

Similarly, when customizing container breakpoints, I also suggest disabling the `rem`-based ones by `--container-*: initial;` and setting the `md` and `lg` values according to your preferences.

* [Using custom container sizes](https://tailwindcss.com/docs/responsive-design#using-custom-container-sizes) - TailwindCSS v4 Docs
* [Container size reference: `@sm`, `@md`, ...](https://tailwindcss.com/docs/responsive-design#container-size-reference) - TailwindCSS v4 Docs
* [Container query ranges: `@max-sm`, `@max-md`, ...](https://tailwindcss.com/docs/responsive-design#container-query-ranges) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --breakpoint-*: initial; /* You need to declare every breakpoint yourself, since removed all defaults from xs to 2xl using initial. */
      --breakpoint-md: 1080px;
      --breakpoint-lg: 1280px;
      --breakpoint-xl: 1536px;
      
      --container-*: initial; /* You need to declare every breakpoint yourself, since removed all defaults from @xs to @2xl using initial. */
      --container-md: 1080px;
      --container-lg: 1200px;
    }
    </style>

    <!-- Container: @container - @breakpoint:... -->
    <div class="@container bg-sky-300 md:bg-red-300 lg:bg-yellow-200 xl:bg-purple-300">
      <div class="@md:px-6 @lg:px-8">
        Hello World
      </div>
    </div>

    <!-- Named container: @container/name - @breakpoint/name:... -->
    <div class="@container/name bg-green-300 md:bg-red-300 lg:bg-yellow-200 xl:bg-purple-300">
      <div class="@md/name:px-6 @lg/name:px-8">
        Hello World
      </div>
    </div>

<!-- end snippet -->

If you want to keep the default `rem`-based breakpoints, then you also need to use `rem`-based values - trust me, I'm saving you a headache by pointing out the difference between `px` and `rem`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      /* BREAKPOINTS */
      /* https://tailwindcss.com/docs/responsive-design#overview */
      
      /* The default font size is 16px, so you'll need 1080 / 16 rem if you don't change it. But keep in mind that the default lg is 64rem. So md is larger than lg (but we will soon override the default lg, which will fix this). */
      --breakpoint-md: 67.5rem; /* 1080px when default font-size 16px */
      
      /* The default font size is 16px, so you'll need 1280 / 16 rem if you don't change it. But keep in mind that the default xl is 80rem. So currently, lg === xl. */
      --breakpoint-lg: 80rem; /* 1280px when default font-size 16px */
      
      /* CONTAINER BREAKPOINTS */
      /* https://tailwindcss.com/docs/responsive-design#container-size-reference */
      
      /* The default font size is 16px, so you'll need 1080 / 16 rem if you don't change it. But keep in mind that the default @lg is 32rem, @xl is 36rem, ... So @md is larger than @lg, @xl, @2xl, ... @5xl (but we will soon override the default @lg, which will fix this; but not fix all). */
      --container-md: 67.5rem; /* 1080px when default font-size 16px */
      
      /* The default font size is 16px, so you'll need 1200 / 16 rem if you don't change it. But keep in mind that the default @xl is 36rem, @2xl is 42rem, ... So @lg is larger than @xl, @2xl, @3xl ... @6xl */
      --container-lg: 75rem; /* 1200px when default font-size 16px */
    }
    </style>

    <!-- Container: @container - @breakpoint:... -->
    <div class="@container bg-sky-300 md:bg-red-300 lg:bg-yellow-200 xl:bg-purple-300">
      <div class="@md:px-6 @lg:px-8">
        Hello World
      </div>
    </div>

    <!-- Named container: @container/name - @breakpoint/name:... -->
    <div class="@container/name bg-green-300 md:bg-red-300 lg:bg-yellow-200 xl:bg-purple-300">
      <div class="@md/name:px-6 @lg/name:px-8">
        Hello World
      </div>
    </div>

<!-- end snippet -->

### Why did I recommend disabling the default breakpoints? Why is it not advisable to use `px`-based and `rem`-based breakpoints together?

In my previous solution, I recommended using `--breakpoint-*: initial;`. This means you are removing the default breakpoints: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, etc. Removing means you can no longer use them. After that, you declare only two breakpoints: `md` and lg. From then on, these are the only ones you can use. That's why `xs`, `sm`, `xl`, `2xl`, `3xl`, and others don't work.

Why did I suggest using `--breakpoint-*: initial;`? Because you are providing `px`-based breakpoints, but Tailwind's default breakpoints are `rem`-based. `px` and `rem` are not equivalent values, and you can never predict exactly how many pixels,
* for example: `80rem` (the default `xl` breakpoint size) will be. By default, with a font-size of `16px`, `80rem * 16 = 1280px`, so your `lg` breakpoint would match the default `xl`.
* If you reduce the default font size to, say, `14px`, the `rem` adapts accordingly, making the `xl` size `80 * 14 = 1120px`, which breaks the system because `xl` would then be smaller than `lg`, and your setup becomes inconsistent.

Therefore, you should never mix `rem`- and `px`-based breakpoints.

Another reason is that TailwindCSS cannot determine the correct order because of these dynamic values, so it always treats `rem`-based breakpoints as stronger. This means `xs` and `sm` (`rem`-based) would override your `px`-based `md` and `lg` breakpoints. That's why you need to disable the default rem-based breakpoints if you insist on using `px`-based breakpoints.

### Reflect to your updated code

So, to use your updated code, you also need to declare `sm` and `2xl`. You have to come up with appropriate `px`-based values for them. 

Besides that, `sm:max-sm:` means from `sm` up to `sm`, so you exclude `sm` with `max-sm`. For max, you need to specify the closing breakpoint - if necessary; in this case: `sm:max-md` means from `sm` up to `md`, so it should no longer apply at `md`. (Docs: [Targeting a breakpoint range](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range))

Additionally, I'd like to note that I've already mentioned before that starting from v4, the class name is not `container` anymore but `@container`. Accordingly, the breakpoints related to the container start with an `@` sign on the child element: you currently have `@md` and `@lg` declared.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --breakpoint-*: initial;
      --breakpoint-sm: 100px; /* just example value */
      --breakpoint-md: 1080px;
      --breakpoint-lg: 1280px;
      --breakpoint-2xl: 2000px; /* just example value */
      --container-*: initial;
      --container-md: 1080px;
      --container-lg: 1200px;
    }
    </style>

    <!-- use sm:max-md: instead of sm:max-sm: for request class only to sm breakpoint -->
    <!-- use @container instead of container -->
    <div class="sm:max-md:bg-yellow-400 lg:bg-red-800 2xl:bg-purple-800 heading-36 @container mx-auto">
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Suscipit, officiis
      soluta! Unde dolorum, officia ex ab distinctio iusto, repellendus maiores
      doloribus numquam iste incidunt tempore labore! Incidunt voluptatem non
      quibusdam!
    </div>

<!-- end snippet -->
