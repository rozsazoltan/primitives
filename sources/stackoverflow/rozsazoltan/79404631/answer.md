# Stack Overflow Question 79404631 — Answers

- Question ID: 79404631
- Question title: How to open modal located in child component from parent when button clicked?
- Question URL: https://stackoverflow.com/questions/79404631/how-to-open-modal-located-in-child-component-from-parent-when-button-clicked
- Question author: base
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79404644
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79404631/how-to-open-modal-located-in-child-component-from-parent-when-button-clicked/79404644#79404644
- Question author: base

### Answer Markdown

### Sharing a variable with the parent

In the Child component, you can use `defineExpose` to send the `status` reactive variable accessible to the parent.

* [`defineExpose()`](https://vuejs.org/api/sfc-script-setup.html#defineexpose) - Vue 3 Docs
* [`defineExpose` from component's `<script setup>` not working in Vue 3](https://stackoverflow.com/a/73347712/15167500) - StackOverflow

##### Example

* [Try with Playground](https://play.vuejs.org/#eNqFUstu2zAQ/BWWl9iAKx3aUyobbQ0fWqBNkPbIi0qtHCYUSfChGjD071mSkS0njnPT7sxwZ2e1p9+MKfoA9JpWjlthPHHgg1kxJTqjrSe3tQXlSWt1R66KMpdRcvWFqarMIqRj4aEzsvaAFSHVs7DEqionEF1Q77hWrdgWD04rHL2PAka57oyQYG+MF1o5Rq9JQiJWS6n//0w9bwMsxj6/B/54pv/gdrHH6K0FB7YHRg+Yr+0WfIY3f37DDr8PYKebIJF9AbwDp2WIHjPte1AN2p7wktsfKUChtn/dZudBuXGpaDQyh8RnFMNcX1j9aPdT8TnpmBowxeMp3r7enlhoyZDPlyYxind7Rtf3QjYjVpSpjO8lDlN4JOcJj907fGUZ35qpIOV8AmsDKgl/6aaWSJrNyXKV3YuWzEZ50dcywHxc67RdOF/74FAds8HX85Lv/GH/gvdaka9cCv64ZPTUCqOrG2yQVFRlJmdh3hu3QdFohNGzv+ohk3cyXpAGWqFgszPawevEx7gOi8Ys21o6mIbJJYrPBJlVOStEkg5lMSCmpoNn+3HCEN+9lF4jetJ/FDGDLMHA8m0qs8oehEvn/VCVcd0Evcz86Bjl61icRl3imNNY6fAEYA6EBQ==)

or live CDN example:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref, defineExpose } = Vue;

    // Child
    const ChildComponent = {
      template: `
        <div v-if="status">
          <div>
            <p>Modal is open!</p>
            <button @click="closeModal">Close</button>
          </div>
        </div>
      `,
      setup() {
        const status = ref(false);

        const closeModal = () => {
          status.value = false;
        };

        defineExpose({ status });

        return { status, closeModal };
      }
    };

    // Parent
    const App = {
      components: { ChildComponent },
      setup() {
        const childRef = ref(null);

        const openChildModal = () => {
          if (childRef.value) {
            childRef.value.status = true;
          }
        };

        return { childRef, openChildModal };
      }
    };

    createApp(App).mount("#app");

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>

    <div id="app">
      <button @click="openChildModal">Open Modal</button>
      <child-component ref="childRef"></child-component>
    </div>

<!-- end snippet -->

### Notify the parent about an event

Nevertheless, I believe it is bad practice to extract a function from the component, as in the given example. A component should be self-contained, fully reusable at any time, and minimally affected by external factors. Therefore, I would place both the open and close buttons inside the child component, allowing the parent component to be informed about their clicks through emits.

* [`defineEmits()`](https://vuejs.org/api/sfc-script-setup.html#defineprops-defineemits) - Vue 3 Docs
* [`@emit` is not picked up by parent](https://stackoverflow.com/a/77076849/15167500) - StackOverflow
* [Vue Composition API: Defining emits](https://stackoverflow.com/a/70908399/15167500) - StackOverflow

You can call the emit from the child component, and when it is triggered, the parent component will be notified, allowing you to build custom functions in response.

##### Example

* [Try with Playground](https://play.vuejs.org/#eNqFUstu2zAQ/BWGFymAKx3aUyobaQ0HaIE2Qdtb2YMqrRwmFEmQlGvA0L93SUp+JI58I3dm9jG7O/pJ62zTAb2hha0M145YcJ1eMMlbrYwjD6UB6UhjVEuSLI9fL0k+MlnkUYR0/DhotSgd4I+QYhDm+CvyI4jOqLOVkg1fZ09WSSy98wJGK9VqLsDca8eVtIzekIB4rBRC/fsaYs50MBvj1SNUz2fiT3brY4w+GLBgNsDoHnOlWYOL8Ornd9jiew+2qu4EsifAH2CV6HyPkfa5kzW2fcQL3X4JBnK5/mVXWwfSjkP5Rj2zD3xG0czlxOiHdt9nH4KOyR5dPKzi7e3tiIGG9HF9oRKjuLcBXT5yUY9Yloevzxc4TOKSrCNVZ51q7+SdMoFwr0GSOUmvyXwRm/Q8JSATap0maFEpiEIS1Mk15uknci2FsnAxWeVZh2RTRxcnIrex/hzv40z3jJLbmPMMIbSEjHN3uzfoguEzUkPDJaxa7uxr90c3AGEc/oib/k4G52YkGcb+4+ceJdaVrrMowippUwoLx6jXfguWnVgaRdmmFJ03258fikion44FX63KV7+cLPRwlO3FrpgcpttqjKe7cYDeE6YW+bdzTkmyeccbXNLVoIub49UzxvbDMroINxk+RR6VMUvNN2OKMUEAENKLOBy3wbarIvdbDNBQe1/pYAXKw32cVsmxzOm10P4/OsrSbg==)

or live CDN example:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref, defineEmits } = Vue;

    // Child
    const ChildComponent = {
      template: `
        <button v-if="! status" @click="openModal">Open Modal</button>
        <div v-if="status">
          <div>
            <p>Modal is open!</p>
            <button @click="closeModal">Close</button>
          </div>
        </div>
      `,
      setup(_, { emit }) {
        const status = ref(false);

        const openModal = () => {
          status.value = true;
          emit('opened');
        };
        
        const closeModal = () => {
          status.value = false;
          emit('closed');
        };

        return { status, openModal, closeModal };
      }
    };

    // Parent
    const App = {
      components: { ChildComponent },
      setup() {
        const customFnForChildOpen = () => {
          console.log('modal opened');
        };
        
        const customFnForChildClose = () => {
          console.log('modal closed');
        };

        return { customFnForChildOpen, customFnForChildClose };
      }
    };

    createApp(App).mount("#app");

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>

    <div id="app">
      <child-component @opened="customFnForChildOpen" @closed="customFnForChildClose"></child-component>
    </div>

<!-- end snippet -->
