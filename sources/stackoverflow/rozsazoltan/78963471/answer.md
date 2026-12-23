# Stack Overflow Question 78963471 — Answers

- Question ID: 78963471
- Question title: Tailwind Peer class not working while using Vue components
- Question URL: https://stackoverflow.com/questions/78963471/tailwind-peer-class-not-working-while-using-vue-components
- Question author: 8SIXSector
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78965168
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78963471/tailwind-peer-class-not-working-while-using-vue-components/78965168#78965168
- Question author: 8SIXSector

### Answer Markdown

### Pseudo-classes

These are not peer modifiers but pseudo-classes.

<!-- begin snippet: js hide: false console: false babel: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div>
      <p class="first:bg-green-600 last:bg-red-600">First (first)</p>
      <p class="first:bg-green-600 last:bg-red-600">Second</p>
      <p class="first:bg-green-600 last:bg-red-600">Third (last)</p>
    </div>

<!-- end snippet -->

* [Pseudo-classes: First, last, odd, and even](https://tailwindcss.com/docs/hover-focus-and-other-states#first-last-odd-and-even) - TailwindCSS Docs
* [What is pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes) - MDN Docs

### Type-oriented pseudo-classes

The [`first-of-type`](https://tailwindcss.com/docs/hover-focus-and-other-states#first-of-type) and [`last-of-type`](https://tailwindcss.com/docs/hover-focus-and-other-states#last-of-type) pseudo-classes apply to specific types of elements within a parent. In the example, `-of-type` is used on paragraphs, so only the paragraphs' order is considered, even if an `h1` is first.

<!-- begin snippet: js hide: false console: false babel: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div>
      <h1>This is not a &lt;p&gt; (paragraph) element, so it does not count as the first in the first-of-type selector.</h1>
      <p class="first-of-type:bg-green-600 last-of-type:bg-red-600">First paragraph (first)</p>
      <p class="first-of-type:bg-green-600 last-of-type:bg-red-600">Second paragraph</p>
      <p class="first-of-type:bg-green-600 last-of-type:bg-red-600">Third paragraph (last)</p>
    </div>

<!-- end snippet -->

### Peer-modifiers

`peer-modifiers` are utility classes that apply styles to elements based on the state of a related sibling element with a peer class. In the case of `first` and `last`, there is no mention of sibling elements. It specifies which position among the given elements you want to apply the styling to.

Any classes related to positions (which element should have this style) are not about sibling elements or conditions. It simply sets the style for the Xth element and that's it. That’s why they are not categorized as peer-modifiers.

<!-- begin snippet: js hide: false console: false babel: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div>
      <input type="checkbox" checked class="peer" />
      <p class="first-of-type:peer-checked:bg-green-600 last-of-type:peer-checked:bg-red-600">First (first)</p>
      <p class="first-of-type:peer-checked:bg-green-600 last-of-type:peer-checked:bg-red-600">Second</p>
      <p class="first-of-type:peer-checked:bg-green-600 last-of-type:peer-checked:bg-red-600">Third (last)</p>
    </div>

<!-- end snippet -->

* [Styling based on sibling state (peer-{modifier})](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-sibling-state) - TailwindCSS Docs
* [peer-modifier using example](https://stackoverflow.com/a/70758722/15167500) - StackOverflow answer

<hr><br>

### Custom coloring with Vue (or JavaScript)

In the example provided, I believe it can be perfectly achieved using TailwindCSS pseudo-classes. However, if this were a more complex model and we were relying solely on the child component's index, we would need to 'calculate' whether the specific child component is the first or last.

#### Example #1 (with `isFirst`, `isLast` props)

For child components created using a loop, you can determine if a child is the first (`index === 0`) or last (`index === children.length - 1`) based on the loop index. This information needs to be passed to the child components, which I did using `isFirst` and `isLast` props. These props can then be used during formatting to assemble dynamic class names.

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue

    const ChildComponent = {
      props: {
        childNum: Number,
        isFirst: Boolean,
        isLast: Boolean,
      },
      template: `
        <div>
           <h1 :class="{ 'bg-green-600': isFirst, 'bg-red-600': isLast }">
             Child #{{ childNum }}
           </h1>
        </div>
      `,
    }

    const ParentComponent = {
      components: {
        'child-component': ChildComponent,
      },
      setup() {
        const children = ref([
          { num: 1 },
          { num: 2 },
          { num: 3 },
        ])

        return { children }
      },
      template: `
        <div>
          <child-component 
            v-for="(child, index) in children"
            :key="child.num"
            :child-num="child.num"
            :is-first="index === 0"
            :is-last="index === children.length - 1"
          />
        </div>
      `,
    }

    const app = createApp({
      components: {
        'parent-component': ParentComponent,
      },
      template: `
        <parent-component />
      `,
    });

    app.mount('#app');

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

    <div id="app"></div>

<!-- end snippet -->

```html
<div>
  <h1
    :class="{
      'bg-green-600': isFirst,
      'bg-red-600': isLast,
    }"
  >
    Child #{{ childNum }}
  </h1>
</div>
```

* [Binding HTML Classes: Binding to Objects](https://vuejs.org/guide/essentials/class-and-style#binding-to-objects) - Vue Docs

#### Example #2 (with `peer`)

Bringing the peer modifier inside the child element is a bit more challenging. In a Tailwind CSS [discussion #8777](https://github.com/tailwindlabs/tailwindcss/discussions/8777#discussioncomment-5832437), using `group-[]` to monitor the default large group was suggested. It indeed works.

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue

    const ChildComponent = {
      props: {
        childNum: Number,
        isFirst: Boolean,
        isLast: Boolean,
      },
      template: `
        <div>
           <h1 :class="{ 'peer-checked:group-[]:bg-green-600': isFirst, 'peer-checked:group-[]:bg-red-600': isLast }">
             Child #{{ childNum }}
           </h1>
        </div>
      `,
    }

    const ParentComponent = {
      components: {
        'child-component': ChildComponent,
      },
      setup() {
        const children = ref([
          { num: 1 },
          { num: 2 },
          { num: 3 },
        ])

        return { children }
      },
      template: `
        <div>
          <child-component 
            v-for="(child, index) in children"
            :key="child.num"
            :child-num="child.num"
            :is-first="index === 0"
            :is-last="index === children.length - 1"
          />
        </div>
      `,
    }

    const app = createApp({
      components: {
        'parent-component': ParentComponent,
      },
      template: `
        <input type="checkbox" checked class="peer" />
        <parent-component class="group" />
      `,
    });

    app.mount('#app');

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

    <div id="app"></div>

<!-- end snippet -->

**Parent**
```html
<input type="checkbox" class="peer" />
```

**Child**
```html
<!-- Source: https://github.com/tailwindlabs/tailwindcss/discussions/8777#discussion-4194432 -->

<div>
  <h1 class="peer-checked:group-[]:bg-green-600">
    Child #{{ childNum }}
  </h1>
</div>
```

#### Example #3 (with `group-peer` plugin)

Within the same [discussion #8777](https://github.com/tailwindlabs/tailwindcss/discussions/8777#discussion-4194432), there was another example where a plugin was used to create a group that forwards the original peer.

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-js -->

    tailwind.config = {
      plugins: [
        function groupPeer({ addVariant }) {
          let pseudoVariants = [
            // ... Any other pseudo variants you want to support. 
            // See https://github.com/tailwindlabs/tailwindcss/blob/6729524185b48c9e25af62fc2372911d66e7d1f0/src/corePlugins.js#L78
            "checked",
          ].map((variant) =>
            Array.isArray(variant) ? variant : [variant, `&:${variant}`],
          );

          for (let [variantName, state] of pseudoVariants) {
            addVariant(`group-peer-${variantName}`, (ctx) => {
              let result = typeof state === "function" ? state(ctx) : state;
              return result.replace(/&(\S+)/, ":merge(.peer)$1 ~ .group &");
            });
          }
        },
      ],
    }

    const { createApp, ref } = Vue

    const ChildComponent = {
      props: {
        childNum: Number,
        isFirst: Boolean,
        isLast: Boolean,
      },
      template: `
        <div>
           <h1 :class="{ 'peer-checked:group-[]:bg-green-600': isFirst, 'peer-checked:group-[]:bg-red-600': isLast }">
             Child #{{ childNum }}
           </h1>
        </div>
      `,
    }

    const ParentComponent = {
      components: {
        'child-component': ChildComponent,
      },
      setup() {
        const children = ref([
          { num: 1 },
          { num: 2 },
          { num: 3 },
        ])

        return { children }
      },
      template: `
        <div>
          <child-component 
            v-for="(child, index) in children"
            :key="child.num"
            :child-num="child.num"
            :is-first="index === 0"
            :is-last="index === children.length - 1"
          />
        </div>
      `,
    }

    const app = createApp({
      components: {
        'parent-component': ParentComponent,
      },
      template: `
        <input type="checkbox" checked class="peer" />
        <parent-component class="group" />
      `,
    });

    app.mount('#app');

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

    <div id="app"></div>

<!-- end snippet -->

**Parent**
```html
<input type="checkbox" class="peer" />
```

**Child**
```html
<div>
  <h1 class="group-peer-checked:bg-green-600">
    Child #{{ childNum }}
  </h1>
</div>
```

**tailwind.config.js**
```js
// Source: https://github.com/tailwindlabs/tailwindcss/discussions/8777#discussioncomment-3778184

export default {
  plugins: [
    function groupPeer({ addVariant }) {
      let pseudoVariants = [
        // ... Any other pseudo variants you want to support. 
        // See https://github.com/tailwindlabs/tailwindcss/blob/6729524185b48c9e25af62fc2372911d66e7d1f0/src/corePlugins.js#L78
        "checked",
      ].map((variant) =>
        Array.isArray(variant) ? variant : [variant, `&:${variant}`],
      );

      for (let [variantName, state] of pseudoVariants) {
        addVariant(`group-peer-${variantName}`, (ctx) => {
          let result = typeof state === "function" ? state(ctx) : state;
          return result.replace(/&(\S+)/, ":merge(.peer)$1 ~ .group &");
        });
      }
    },
  ],
}
```
