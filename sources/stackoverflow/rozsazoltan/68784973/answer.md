# Stack Overflow Question 68784973 — Answers

- Question ID: 68784973
- Question title: How to implement background-position-x and background-position-y utilities?
- Question URL: https://stackoverflow.com/questions/68784973/how-to-implement-background-position-x-and-background-position-y-utilities
- Question author: Chris
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79685819
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/68784973/how-to-implement-background-position-x-and-background-position-y-utilities/79685819#79685819
- Question author: Chris

### Answer Markdown

Even in TailwindCSS v3, you could extend this functionality using a special plugin, but starting from v4 it's much simpler - you only need to use the new `@utility` directive like this:

```css
@utility bg-x-* {
  background-position-x: calc(var(--spacing) * --value(integer));
  background-position-x: --value('left', 'right', 'center', [percentage], [length]);
}
@utility -bg-x-* {
  background-position-x: calc(var(--spacing) * --value(integer) * -1);
  background-position-x: calc(--value([percentage], [length]) * -1);
}
@utility bg-y-* {
  background-position-y: calc(var(--spacing) * --value(integer));
  background-position-y: --value('top', 'bottom', 'center', [percentage], [length]);
}
@utility -bg-y-* {
  background-position-y: calc(var(--spacing) * --value(integer) * -1);
  background-position-y: calc(--value([percentage], [length]) * -1);
}
```

* [Adding custom utilities](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4
* [Simple utilities](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities) - TailwindCSS v4 Docs
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    /* https://caniuse.com/background-position-x-y */
    @utility bg-x-* {
      background-position-x: calc(var(--spacing) * --value(integer));
      background-position-x: --value('left', 'right', 'center', [percentage], [length]);
    }
    @utility -bg-x-* {
      background-position-x: calc(var(--spacing) * --value(integer) * -1);
      background-position-x: calc(--value([percentage], [length]) * -1);
    }
    @utility bg-y-* {
      background-position-y: calc(var(--spacing) * --value(integer));
      background-position-y: --value('top', 'bottom', 'center', [percentage], [length]);
    }
    @utility -bg-y-* {
      background-position-y: calc(var(--spacing) * --value(integer) * -1);
      background-position-y: calc(--value([percentage], [length]) * -1);
    }
    </style>

    Examples with new utilities:
    <div class="flex flex-wrap gap-4">
      <!-- bg-x-* -->
      <div class="w-30 h-30 bg-x-left" example="bg-x-left"></div>
      <div class="w-30 h-30 bg-x-center" example="bg-x-center"></div>
      <div class="w-30 h-30 bg-x-right" example="bg-x-right"></div>
      <div class="w-30 h-30 bg-x-6" example="bg-x-6"></div>
      <div class="w-30 h-30 bg-x-[1cm]" example="bg-x-[1cm]"></div>
      <!-- bg-y-* -->
      <div class="w-30 h-30 bg-y-top" example="bg-y-top"></div>
      <div class="w-30 h-30 bg-y-center" example="bg-y-center"></div>
      <div class="w-30 h-30 bg-y-bottom" example="bg-y-bottom"></div>
      <div class="w-30 h-30 bg-y-6" example="bg-y-6"></div>
      <div class="w-30 h-30 bg-y-[1cm]" example="bg-y-[1cm]"></div>
      <!-- Together -->
      <div class="w-30 h-30 bg-x-right bg-y-center before:-top-10!" example="bg-x-right bg-y-center"></div>
      <div class="w-30 h-30 bg-x-center bg-y-center before:-top-10!" example="bg-x-center bg-y-center"></div>
      <div class="w-30 h-30 bg-x-right bg-y-bottom before:-top-10!" example="bg-x-right bg-y-bottom"></div>
      <div class="w-30 h-30 bg-x-4 bg-y-3" example="bg-x-4 bg-y-3"></div>
      <div class="w-30 h-30 bg-x-[10px] bg-y-[1rem] before:-top-10!" example="bg-x-[10px] bg-y-[1rem]"></div>
    </div>

    Original:
    <img src="https://picsum.photos/id/522/224/324" />

    <style type="text/tailwindcss">
    /* Just for test */
    div[example] {
      @apply bg-[url(https://picsum.photos/id/522/224/324)] bg-no-repeat;
      @apply relative mt-6 border-6 border-sky-500 rounded-md;
      
      @variant before {
        content: attr(example);
        @apply absolute -top-7 left-0 bg-sky-500 text-xs text-white px-4 py-1 rounded-t-md;
      }
    }
    </style>

<!-- end snippet -->

Side-relative utilities can be created, but many browsers either don't support them yet or only support them partially.

```css
/* !!! Warning: Side-relative values are only partially supported !!! */
/* https://caniuse.com/mdn-css_properties_background-position-x_side-relative_values */
@utility bg-x-center-* {
  background-position-x: center calc(var(--spacing) * --value(integer));
  background-position-x: center --value([percentage], [length]);
}
@utility bg-x-left-* {
  background-position-x: left calc(var(--spacing) * --value(integer));
  background-position-x: left --value([percentage], [length]);
}
@utility bg-x-right-* {
  background-position-x: right calc(var(--spacing) * --value(integer));
  background-position-x: right --value([percentage], [length]);
}
@utility bg-x-start-* {
  background-position-x: x-start calc(var(--spacing) * --value(integer));
  background-position-x: x-start --value([percentage], [length]);
}
@utility bg-x-end-* {
  background-position-x: x-end calc(var(--spacing) * --value(integer));
  background-position-x: x-end --value([percentage], [length]);
}

@utility bg-y-center-* {
  background-position-y: center calc(var(--spacing) * --value(integer));
  background-position-y: center --value([percentage], [length]);
}
@utility bg-y-top-* {
  background-position-y: top calc(var(--spacing) * --value(integer));
  background-position-y: top --value([percentage], [length]);
}
@utility bg-y-bottom-* {
  background-position-y: bottom calc(var(--spacing) * --value(integer));
  background-position-y: bottom --value([percentage], [length]);
}
@utility bg-y-start-* {
  background-position-y: y-start calc(var(--spacing) * --value(integer));
  background-position-y: y-start --value([percentage], [length]);
}
@utility bg-y-end-* {
  background-position-y: y-end calc(var(--spacing) * --value(integer));
  background-position-y: y-end --value([percentage], [length]);
}

/* For negatives */
@utility bg-x-center-* {
  background-position-x: center calc(var(--spacing) * --value(integer) * -1);
  background-position-x: center calc(--value([percentage], [length]) * -1);
}
@utility bg-x-left-* {
  background-position-x: left calc(var(--spacing) * --value(integer) * -1);
  background-position-x: left calc(--value([percentage], [length]) * -1);
}
@utility bg-x-right-* {
  background-position-x: right calc(var(--spacing) * --value(integer) * -1);
  background-position-x: right calc(--value([percentage], [length]) * -1);
}
@utility bg-x-start-* {
  background-position-x: x-start calc(var(--spacing) * --value(integer) * -1);
  background-position-x: x-start calc(--value([percentage], [length]) * -1);
}
@utility bg-x-end-* {
  background-position-x: x-end calc(var(--spacing) * --value(integer) * -1);
  background-position-x: x-end calc(--value([percentage], [length]) * -1);
}

@utility bg-y-center-* {
  background-position-y: center calc(var(--spacing) * --value(integer) * -1);
  background-position-y: center calc(--value([percentage], [length]) * -1);
}
@utility bg-y-top-* {
  background-position-y: top calc(var(--spacing) * --value(integer) * -1);
  background-position-y: top calc(--value([percentage], [length]) * -1);
}
@utility bg-y-bottom-* {
  background-position-y: bottom calc(var(--spacing) * --value(integer) * -1);
  background-position-y: bottom calc(--value([percentage], [length]) * -1);
}
@utility bg-y-start-* {
  background-position-y: y-start calc(var(--spacing) * --value(integer) * -1);
  background-position-y: y-start calc(--value([percentage], [length]) * -1);
}
@utility bg-y-end-* {
  background-position-y: y-end calc(var(--spacing) * --value(integer) * -1);
  background-position-y: y-end calc(--value([percentage], [length]) * -1);
}
```
