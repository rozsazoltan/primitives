# Stack Overflow Question 75453210 — Answers

- Question ID: 75453210
- Question title: How to use peer pseudo-class to detect existence of peers?
- Question URL: https://stackoverflow.com/questions/75453210/how-to-use-peer-pseudo-class-to-detect-existence-of-peers
- Question author: wongx
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79552857
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75453210/how-to-use-peer-pseudo-class-to-detect-existence-of-peers/79552857#79552857
- Question author: wongx

### Answer Markdown

Actually, the goal is to check whether there is a sibling element that has the `.peer` class. This can be achieved independently of the peer by checking for the presence of specific sibling elements with `peer-[.peer]` or `not-peer-[.peer]`.

* [Arbitrary peers by `peer-[...]`](https://tailwindcss.com/docs/hover-focus-and-other-states#arbitrary-peers) - TailwindCSS v4 Docs
* [`:not()` for `not-` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#not) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex flex-col gap-4 [&>*]:bg-stone-200 [&>*]:border-b-4">
      <!-- peer-[.peer]: variant -->
      <div>
        <div>Test for <strong>peer-[.peer]:</strong> variant</div>
        <div class="peer">* Peer</div>
        <div class="bg-red-300 peer-[.peer]:bg-green-300">Peer is exists</div>
      </div>
      
      <div>
        <div>Test for <strong>peer-[.peer]:</strong> variant</div>
        <div class="bg-red-300 peer-[.peer]:bg-green-300">Peer doen't exists</div>
      </div>
      
      <!-- not-.peer-[.peer]: variant -->
      <div>
        <div>Test for <strong>not-peer-[.peer]:</strong> variant</div>
        <div class="peer">* Peer</div>
        <div class="bg-red-300 not-peer-[.peer]:bg-green-300">Peer is exists</div>
      </div>
      
      <div>
        <div>Test for <strong>not-peer-[.peer]:</strong> variant</div>
        <div class="bg-red-300 not-peer-[.peer]:bg-green-300">Peer doen't exists</div>
      </div>
    </div>

<!-- end snippet -->

## Answer 2 of 2

- Answer ID: 79554783
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75453210/how-to-use-peer-pseudo-class-to-detect-existence-of-peers/79554783#79554783
- Question author: wongx

### Answer Markdown

As lukasvice mentioned in his answer, sibling elements can also be checked. However, his solution activates the styling whenever any sibling exists, while we specifically want to check for the presence of a `.peer` sibling. See the example where the styling is still applied even when the sibling lacks the `.peer` class. Additionally, his approach is quite complex.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex flex-col gap-4 [&>*]:bg-stone-200 [&>*]:border-b-4">
      <div>
        <div class="peer">* Sibling with peer</div>
        <div class="[*:not(:has(:first-child:last-child))>&]:bg-green-300 bg-red-300">
          Green when sibling exists
        </div>
      </div>
      
      <div>
        <div class="...">* Sibling without peer</div>
        <div class="[*:not(:has(:first-child:last-child))>&]:bg-green-300 bg-red-300">
          Green when sibling exists
        </div>
      </div>
      
      <div>
        <div class="[*:not(:has(:first-child:last-child))>&]:bg-green-300 bg-red-300">
          Green when sibling exists
        </div>
      </div>
    </div>

<!-- end snippet -->

### Solution - `[:has(>.peer)>&]:classname`

Instead, a much simpler approach is to check whether the parent element has a .peer child, and if so, make itself green within the parent's children.

* `:has()` - a pseudo-class that applies styles based on the element's content.
* `>` - direct child (sibling), not a deeper hierarchical element.
* `.peer` - a class that we are targeting on the direct sibling element.
* `&` - the current element to which the style is applied if the condition is met

**Note**: Don't forget! CSS does not automatically accept special characters. To enforce them in an arbitrary value, you need to place a `\` before the `/`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex flex-col gap-4 [&>*]:bg-stone-200 [&>*]:border-b-4">
      <div>
        <div class="peer">* Sibling with peer</div>
        <div class="[:has(>.peer)>&]:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="peer/custom">* Sibling with peer/custom</div>
        <div class="[:has(>.peer\/custom)>&]:bg-green-300 bg-red-300">
          Green when sibling exists with .peer/custom class
        </div>
      </div>
      
      <div>
        <div class="...">* Sibling without peer</div>
        <div class="[:has(>.peer)>&]:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="[:has(>.peer)>&]:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
    </div>

<!-- end snippet -->

Follow this, can create custom variants for this using `@custom-variant`.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant peer-present [:has(> .peer) > &];
    @custom-variant peer-custom-present [:has(> .peer\/custom) > &];
    </style>

    <div class="flex flex-col gap-4 [&>*]:bg-stone-200 [&>*]:border-b-4">
      <div>
        <div class="peer">* Sibling with peer</div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="peer/custom">* Sibling with peer/custom</div>
        <div class="peer-custom-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer/custom class
        </div>
      </div>
      
      <div>
        <div class="...">* Sibling without peer</div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
    </div>

<!-- end snippet -->

Or it can be made more complex by writing a dynamic variant that can accept the peer's name as a variable.

#### TailwindCSS v4 Plugin (cannot added to CDN)

**./src/tailwind/peerPresent.js**
```js
const plugin = require('tailwindcss/plugin');

module.export = plugin.withOptions(
  ({}) => {
    return function({ matchVariant }) {
      matchVariant(
        'peer',
        (value, { modifier }) =>
          modifier
            ? `:has(> .peer\\/${modifier}) > &`
            : ':has(> .peer) > &',
          {
          values: {
            'present': 'present',
          },
        },
      );
    });
  },
);
```

**./src/css/app.css**
```css
@import "tailwindcss";

@plugin "./../tailwind/peerPresent.js";
```

#### TailwindCSS v3 Plugin

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      plugins: [
        tailwind.plugin(function({ matchVariant, e }) {
          matchVariant(
            'peer',
            (value, { modifier }) =>
              modifier
                ? `:has(> .peer\\/${modifier}) > &`
                : ':has(> .peer) > &',
            {
              values: {
                'present': 'present',
              },
            },
          );
        }),
      ],
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <div class="flex flex-col gap-4 [&>*]:bg-stone-200 [&>*]:border-b-4">
      <div>
        <div class="peer">* Sibling with peer</div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="peer/custom">* Sibling with peer/custom</div>
        <div class="peer-present/custom:bg-green-300 bg-red-300">
          Green when sibling exists with .peer/custom class
        </div>
      </div>
      
      <div>
        <div class="peer">* Sibling with peer</div>
        <div class="peer-present/custom:bg-green-300 bg-red-300">
          Green when sibling exists with .peer/custom class
        </div>
      </div>
      
      <div>
        <div class="peer/custom">* Sibling with peer/custom</div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="...">* Sibling without peer</div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
      
      <div>
        <div class="peer-present:bg-green-300 bg-red-300">
          Green when sibling exists with .peer class
        </div>
      </div>
    </div>

<!-- end snippet -->
