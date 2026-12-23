# Stack Overflow Question 79635951 — Answers

- Question ID: 79635951
- Question title: How can overflow-clip-margin be implemented as a utility?
- Question URL: https://stackoverflow.com/questions/79635951/how-can-overflow-clip-margin-be-implemented-as-a-utility
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79635952
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79635951/how-can-overflow-clip-margin-be-implemented-as-a-utility/79635952#79635952
- Question author: rozsazoltan

### Answer Markdown

Browsers don't fully support this feature yet. I assume that's the reason for the delayed adoption. However, if it's not important for you that the feature works perfectly across all browsers supported by TailwindCSS v4, you can easily add it to your project using the `@utility` directive.

The visual box values for [`content`](https://caniuse.com/mdn-css_properties_overflow-clip-margin_content-box), [`padding (default)`](https://caniuse.com/mdn-css_properties_overflow-clip-margin_padding-box), and [`border`](https://caniuse.com/mdn-css_properties_overflow-clip-margin_border-box) have been supported for quite a while by most Chromium-based browsers (Chrome, Edge, Opera, ...), with the exception of Safari and Firefox. I've declared these separately.

As for a relatively newer [value-based margin definition](https://caniuse.com/mdn-css_properties_overflow-clip-margin), it's still very much in the experimental phase and not available by default in most browsers. Nevertheless, I’ve created a utility for that as well.

* [Tailwind Play](https://play.tailwindcss.com/Fed9aq2Esx?file=css) - Playground
* [`tailwindlabs/tailwindcss` #11367 - Support of `overflow-clip-margin`](https://github.com/tailwindlabs/tailwindcss/discussions/11367#discussioncomment-13249040) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @utility clip-box-* {
      overflow-clip-margin: --value('inherit', 'initial', 'unset', [*]);
      overflow-clip-margin: calc(var(--spacing) * --value(integer));
    }
    @utility clip-box-content {
      overflow-clip-margin: content-box;
    }
    @utility clip-box-padding {
      overflow-clip-margin: padding-box;
    }
    @utility clip-box-border {
      overflow-clip-margin: border-box;
    }
    </style>

    <div class="flex gap-4">
      <!-- without clip-box-* the default value will be padding-box -->
      <div class="overflow-clip w-50 h-32 bg-yellow-300 p-4 border-10 border-yellow-500">
        <div class="bg-yellow-100">
          <p class="font-semibold">without clip-box-*</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni optio tempore veritatis, maxime ipsum ullam laboriosam repellendus nihil sunt beatae libero officiis, nesciunt consequuntur nulla aut minima at, sint molestiae!</p>
        </div>
      </div>

      <!-- clip-box-content -->
      <div class="overflow-clip clip-box-content w-50 h-32 bg-sky-300 p-4 border-10 border-sky-500">
        <div class="bg-sky-100">
          <p class="font-semibold">clip-box-content</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni optio tempore veritatis, maxime ipsum ullam laboriosam repellendus nihil sunt beatae libero officiis, nesciunt consequuntur nulla aut minima at, sint molestiae!</p>
        </div>
      </div>

      <!-- clip-box-padding -->
      <div class="overflow-clip clip-box-padding w-50 h-32 bg-yellow-300 p-4 border-10 border-yellow-500">
        <div class="bg-yellow-100">
          <p class="font-semibold">clip-box-padding</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni optio tempore veritatis, maxime ipsum ullam laboriosam repellendus nihil sunt beatae libero officiis, nesciunt consequuntur nulla aut minima at, sint molestiae!</p>
        </div>
      </div>

      <!-- clip-box-border -->
      <div class="overflow-clip clip-box-border w-50 h-32 bg-green-300 p-4 border-10 border-green-500">
        <div class="bg-green-100">
          <p class="font-semibold">clip-box-border</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni optio tempore veritatis, maxime ipsum ullam laboriosam repellendus nihil sunt beatae libero officiis, nesciunt consequuntur nulla aut minima at, sint molestiae!</p>
        </div>
      </div>
    </div>

<!-- end snippet -->

![image](https://github.com/user-attachments/assets/6647564a-232c-413d-9d94-37a7148877bf)
