# Stack Overflow Question 79725062 — Answers

- Question ID: 79725062
- Question title: How to can declare custom group-open variant for hamburger menu?
- Question URL: https://stackoverflow.com/questions/79725062/how-to-can-declare-custom-group-open-variant-for-hamburger-menu
- Question author: F Adam
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79725185
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79725062/how-to-can-declare-custom-group-open-variant-for-hamburger-menu/79725185#79725185
- Question author: F Adam

### Answer Markdown

### Solution without JavaScript with `group-open:` variant

There is no need to declare the `group-open:` variant; it works properly with the `details` HTML element.

* [`<details>` HTML element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details) - MDN Docs

In this case, the `summary` element represents the always visible part, where you should place your button-like hamburger icon. By default, the `summary` is a list item, so its default styling can be removed with `list-none`.

Your three lines, which symbolize the hamburger, should be placed inside the `summary`. It is advisable to set the summary to relative, then using the `group-open` variant, the top and bottom lines that form the `X` can be positioned absolute relative to the parent element.

All other content that you want to display when open should be placed inside the `details` element, but outside of the `summary`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <details class="group p-4">
      <summary class="list-none relative cursor-pointer">
        <div class="bg-zinc-200 group-open:bg-red-200 rounded-full h-1 w-8 group-open:absolute group-open:rotate-45 group-open:top-0 transition-all"></div>
        <div class="bg-zinc-200 rounded-full h-1 w-8 my-1 opacity-100 group-open:opacity-0  transition-all"></div>
        <div class="bg-zinc-200 group-open:bg-red-200 rounded-full h-1 w-8 group-open:absolute group-open:-rotate-45 group-open:top-0 transition-all"></div>
      </summary>
      <div class="mt-4">
        the expanded content
      </div>
    </details>

<!-- end snippet -->

The `group-open` works because the `details` element has the `group` class. In TailwindCSS, the `group-*` utility means that you can target an element with the `.group` class and check for the presence of certain attributes on that element.

* [Styling based on parent state with `group-*` utility](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state) - TailwindCSS v4 Docs

The `details` element receives the `open` attribute when the `summary` is clicked: `<details class="group" open>`, which allows us to target it using `group-open`. You can verify the change in the details element in DevTools when clicking.

* [`open` attribute in `<details>` HTML element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details#open) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <details class="group p-4" open> <!-- opened by default -->
      <summary class="list-none relative cursor-pointer">
        <div class="bg-zinc-200 group-open:bg-red-200 rounded-full h-1 w-8 group-open:absolute group-open:rotate-45 group-open:top-0 transition-all"></div>
        <div class="bg-zinc-200 rounded-full h-1 w-8 my-1 opacity-100 group-open:opacity-0  transition-all"></div>
        <div class="bg-zinc-200 group-open:bg-red-200 rounded-full h-1 w-8 group-open:absolute group-open:-rotate-45 group-open:top-0 transition-all"></div>
      </summary>
      <div class="mt-4">
        the expanded content
      </div>
    </details>

<!-- end snippet -->

### Solution with JavaScript

It follows the same logic as the previous example, with the added detail that during the `onClick` event, you need to manually toggle the `open` attribute to the parent element. When `.group` is present, `group-open:` will continue to work as expected.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelectorAll('div[menu].group > button[toggle]').forEach(button => {
      button.addEventListener('click', () => {
        const group = button.closest('.group');
        if (group.hasAttribute('open')) {
          group.removeAttribute('open');
        } else {
          group.setAttribute('open', '');
        }
      });
    });

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div menu class="group p-4" open> <!-- opened by default -->
      <button toggle class="list-none relative cursor-pointer">
        <div class="bg-zinc-200 group-open:bg-red-200 rounded-full h-1 w-8 group-open:absolute group-open:rotate-45 group-open:top-0 transition-all"></div>
        <div class="bg-zinc-200 rounded-full h-1 w-8 my-1 opacity-100 group-open:opacity-0 transition-all"></div>
        <div class="bg-zinc-200 group-open:bg-red-200 rounded-full h-1 w-8 group-open:absolute group-open:-rotate-45 group-open:top-0 transition-all"></div>
      </button>

      <div class="mt-4 not-group-open:hidden">
        the expanded content
      </div>
    </div>

<!-- end snippet -->

You need to take care of properly managing the layout of all other content as well, for example by using `not-group-open:hidden`.

### How to work `group-*` variant?

The `group-*` variant is generated dynamically using the following syntax:

```css
.group-attribute\:classname {
  &:is(:where(.group):is(attribute) *) {
    /* ... */
  }
}
```

For example, to check whether the parent element has the menu class: `group-[[class*=menu]]`

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="group bg-amber-400">
      <h3 class="hidden group-[[class*=menu]]:block">Menu</h3>
      <h3 class="group-[[class*=menu]]:hidden">Just a group</h3>
    </div>

    <div class="group menu bg-emerald-500">
      <h3 class="hidden group-[[class*=menu]]:block">Menu</h3>
      <h3 class="group-[[class*=menu]]:hidden">Just a group</h3>
    </div>

<!-- end snippet -->

`group-open` is created specially and can be activated in three different ways:

```css
.group-open\:classname {
  &:is(:where(.group):is([open], :popover-open, :open) *) {
    /* ... */
  }
}
```

**Note**: _If `group-open` wasn't available as a shorthand, you could achieve exactly the same using an arbitrary variant like this: `group-[[open],_:popover-open,_:open]`_

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <details class="group p-4">
      <summary class="list-none relative cursor-pointer">
        <div class="bg-zinc-200 group-[[open],_:popover-open,_:open]:bg-red-200 rounded-full h-1 w-8 group-[[open],_:popover-open,_:open]:absolute group-[[open],_:popover-open,_:open]:rotate-45 group-[[open],_:popover-open,_:open]:top-0 transition-all"></div>
        <div class="bg-zinc-200 rounded-full h-1 w-8 my-1 opacity-100 group-[[open],_:popover-open,_:open]:opacity-0 transition-all"></div>
        <div class="bg-zinc-200 group-[[open],_:popover-open,_:open]:bg-red-200 rounded-full h-1 w-8 group-[[open],_:popover-open,_:open]:absolute group-[[open],_:popover-open,_:open]:-rotate-45 group-[[open],_:popover-open,_:open]:top-0 transition-all"></div>
      </summary>
      <div class="mt-4">
        the expanded content
      </div>
    </details>

<!-- end snippet -->

You can also declare your own `group-*` variants, for example `hocus`, which activates on both `hover` and `focus` of the group parent element.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [From TailwindCSS v4: Declare Custom Variants](https://stackoverflow.com/a/79426418/15167500) - TailwindCSS v4 Docs
* [`:where()` CSS pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/:where) - MDN Docs
* [`:is()` CSS pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/:is) - MDN Docs

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant group-hocus {  
      @media (hover: hover) {
        &:is(:where(.group):is(:hover) *) {
          @slot; /* apply when hovered and hover is avaliable */
        }
      }
      &:is(:where(.group):is(:focus) *) {
        @slot; /* or apply when focused */
      }
    }
    </style>

    <div tabindex="0" class="h-32 w-120 group menu bg-emerald-500">
      <p class="group-hocus:underline">Hover over the green box to activate hover</p>
      <p class="group-hocus:font-bold">Click inside for focus, then move the mouse out of the green box</p>
    </div>

<!-- end snippet -->

So if I wanted to manually declare something similar to `group` - `group-open`, it would have to look like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelectorAll('div.menu > button[toggle]').forEach(button => {
      button.addEventListener('click', () => {
        const menu = button.closest('.menu');
        if (menu.hasAttribute('open')) {
          menu.removeAttribute('open');
        } else {
          menu.setAttribute('open', '');
        }
      });
    });

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant menu-open {
      &:is(:where(.menu):is([open]) *) {
        @slot;
      }
    }
    </style>

    <div class="menu p-4" open> <!-- opened by default -->
      <button toggle class="list-none relative cursor-pointer">
        <div class="bg-zinc-200 menu-open:bg-red-200 rounded-full h-1 w-8 menu-open:absolute menu-open:rotate-45 menu-open:top-0 transition-all"></div>
        <div class="bg-zinc-200 rounded-full h-1 w-8 my-1 opacity-100 menu-open:opacity-0 transition-all"></div>
        <div class="bg-zinc-200 menu-open:bg-red-200 rounded-full h-1 w-8 menu-open:absolute menu-open:-rotate-45 menu-open:top-0 transition-all"></div>
      </button>

      <div class="mt-4 not-menu-open:hidden">
        the expanded content
      </div>
    </div>

<!-- end snippet -->

Of course, in this case, the `menu-*` variants can't be generated dynamically - only possibly with a TailwindCSS plugin - so you have to manually add each required attribute one by one. The `not-*` variant works the same way with already existing variants, which is why not-`menu-open` works in the example.

**Note**: _I created this only to demonstrate native CSS and how to create custom variants in TailwindCSS, but I recommend sticking with the `group-*` approach._
