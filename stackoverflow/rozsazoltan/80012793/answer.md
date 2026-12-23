# Stack Overflow Question 80012793 — Answers

- Question ID: 80012793
- Question title: How to avoid rendering delays when switching from text to dynamic selects?
- Question URL: https://stackoverflow.com/questions/80012793/how-to-avoid-rendering-delays-when-switching-from-text-to-dynamic-selects
- Question author: Adrian Mañas
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 80012807
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/80012793/how-to-avoid-rendering-delays-when-switching-from-text-to-dynamic-selects/80012807#80012807
- Question author: Adrian Mañas

### Answer Markdown

The expensive part isn't the select input itself, it's the dropdown. By default, every `el-select` renders its popper and all of its options up front, even while it's closed. Setting `:persistent="false"` tells Element Plus to render the dropdown only while it's open and to destroy it again once it's closed.

Because of `v-show`, you don't remove the elements and re-add them to the DOM every time; because of `persistent="false"`, a given select's dropdown is only built when the user clicks on it, which saves a significant amount of DOM.

Reference:
* [Element Plus `el-select` docs](https://element-plus.org/en-US/component/select)

Note: `v-cloak` is needed to hide the raw template, because Vue is loaded from esm.sh after the page renders.

This answer doesn't cover every Element Plus rendering problem equally well, for example tooltips: [element-plus issue #14035: Performance problem with multiple popper](https://github.com/element-plus/element-plus/issues/14035)

### Example with `v-show` and `:persistent="false"`

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    (async () => {
      const { createApp, ref, nextTick, onMounted } = await import("vue");
      const { default: ElementPlus } = await import("element-plus");

      const COUNT = 300, OPTS = 50;
      const options = Array.from({ length: OPTS }, (_, i) => "Option " + (i + 1));

      const afterPaint = async () => {
        await nextTick();
        await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      };
      const report = (label, t) => console.log(`${label}: ${(performance.now() - t).toFixed(0)} ms`);

      createApp({
        setup() {
          const t0 = performance.now();
          const editing = ref(false);
          const fields = ref(Array.from({ length: COUNT }, (_, i) => ({ id: i, value: options[i % OPTS] })));

          onMounted(async () => {
            await afterPaint();
            report("[persistent=false] initial render", t0);
          });

          const toggle = async () => {
            const t = performance.now();
            editing.value = !editing.value;
            await afterPaint();
            report(`[persistent=false] -> ${editing.value ? "edit" : "text"}`, t);
          };

          return { editing, fields, options, toggle };
        },
      }).use(ElementPlus).mount("#app");
    })();

<!-- language: lang-css -->

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 6px; }
    [v-cloak] { display: none; }

<!-- language: lang-html -->

    <script type="importmap">
    { "imports": {
        "vue": "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.prod.js",
        "element-plus": "https://esm.sh/element-plus@2.9.1?external=vue"
    } }
    </script>
    <link rel="stylesheet" href="https://esm.sh/element-plus@2.9.1/dist/index.css">

    <div id="app" v-cloak>
      <button @click="toggle">{{ editing ? 'Show text' : 'Edit' }}</button>

      <div class="grid">
        <div v-for="f in fields" :key="f.id">
          <span v-show="!editing">{{ f.value }}</span>
          <el-select v-show="editing" v-model="f.value" size="small" :persistent="false">
            <el-option v-for="o in options" :key="o" :label="o" :value="o"></el-option>
          </el-select>
        </div>
      </div>
    </div>

<!-- end snippet -->

This solution can be extended further with `v-if`, which lets us postpone mounting the selects until the user has clicked the edit button at least once. The first click on edit will be slightly more expensive than the following ones, but thanks to the previous `persistent=false`, a lot of DOM elements are still only rendered when the user clicks on the specific select.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    (async () => {
      const { createApp, ref, nextTick, onMounted } = await import("vue");
      const { default: ElementPlus } = await import("element-plus");

      const COUNT = 300, OPTS = 50;
      const options = Array.from({ length: OPTS }, (_, i) => "Option " + (i + 1));

      const afterPaint = async () => {
        await nextTick();
        await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      };
      const report = (label, t) => console.log(`${label}: ${(performance.now() - t).toFixed(0)} ms`);

      createApp({
        setup() {
          const t0 = performance.now();
          const editing = ref(false), wasEdited = ref(false);
          const fields = ref(Array.from({ length: COUNT }, (_, i) => ({ id: i, value: options[i % OPTS] })));

          onMounted(async () => {
            await afterPaint();
            report("[lazy v-show + persistent=false] initial render", t0);
          });

          const toggle = async () => {
            const t = performance.now();
            editing.value = !editing.value;
            if (editing.value) wasEdited.value = true;   // from now on the selects stay mounted
            await afterPaint();
            report(`[lazy v-show + persistent=false] -> ${editing.value ? "edit" : "text"}`, t);
          };

          return { editing, wasEdited, fields, options, toggle };
        },
      }).use(ElementPlus).mount("#app");
    })();

<!-- language: lang-css -->

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 6px; }
    [v-cloak] { display: none; }

<!-- language: lang-html -->

    <script type="importmap">
    { "imports": {
        "vue": "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.prod.js",
        "element-plus": "https://esm.sh/element-plus@2.9.1?external=vue"
    } }
    </script>
    <link rel="stylesheet" href="https://esm.sh/element-plus@2.9.1/dist/index.css">

    <div id="app" v-cloak>
      <button @click="toggle">{{ editing ? 'Show text' : 'Edit' }}</button>

      <div class="grid">
        <div v-for="f in fields" :key="f.id">
          <span v-show="!editing">{{ f.value }}</span>
          <!-- not created until the first time edit mode is opened, then kept and only hidden -->
          <el-select v-if="wasEdited" v-show="editing" v-model="f.value" size="small" :persistent="false">
            <el-option v-for="o in options" :key="o" :label="o" :value="o"></el-option>
          </el-select>
        </div>
      </div>
    </div>

<!-- end snippet -->

I'm also leaving examples with just the original `v-if` or `v-show`, so others can compare the difference:

### Example with `v-if`

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    (async () => {
      const { createApp, ref, nextTick, onMounted } = await import("vue");
      const { default: ElementPlus } = await import("element-plus");

      const COUNT = 300, OPTS = 50;
      const options = Array.from({ length: OPTS }, (_, i) => "Option " + (i + 1));

      const afterPaint = async () => {
        await nextTick();
        await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      };
      const report = (label, t) => console.log(`${label}: ${(performance.now() - t).toFixed(0)} ms`);

      createApp({
        setup() {
          const t0 = performance.now();
          const editing = ref(false);
          const fields = ref(Array.from({ length: COUNT }, (_, i) => ({ id: i, value: options[i % OPTS] })));

          onMounted(async () => {
            await afterPaint();
            report("[v-if] initial render", t0);
          });

          const toggle = async () => {
            const t = performance.now();
            editing.value = !editing.value;
            await afterPaint();
            report(`[v-if] -> ${editing.value ? "edit" : "text"}`, t);
          };

          return { editing, fields, options, toggle };
        },
      }).use(ElementPlus).mount("#app");
    })();

<!-- language: lang-css -->

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 6px; }
    [v-cloak] { display: none; }

<!-- language: lang-html -->

    <script type="importmap">
    { "imports": {
        "vue": "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.prod.js",
        "element-plus": "https://esm.sh/element-plus@2.9.1?external=vue"
    } }
    </script>
    <link rel="stylesheet" href="https://esm.sh/element-plus@2.9.1/dist/index.css">

    <div id="app" v-cloak>
      <button @click="toggle">{{ editing ? 'Show text' : 'Edit' }}</button>

      <div class="grid">
        <div v-for="f in fields" :key="f.id">
          <span v-if="!editing">{{ f.value }}</span>
          <el-select v-else v-model="f.value" size="small">
            <el-option v-for="o in options" :key="o" :label="o" :value="o"></el-option>
          </el-select>
        </div>
      </div>
    </div>

<!-- end snippet -->

### Example with `v-show`

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    (async () => {
      const { createApp, ref, nextTick, onMounted } = await import("vue");
      const { default: ElementPlus } = await import("element-plus");

      const COUNT = 300, OPTS = 50;
      const options = Array.from({ length: OPTS }, (_, i) => "Option " + (i + 1));

      const afterPaint = async () => {
        await nextTick();
        await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      };
      const report = (label, t) => console.log(`${label}: ${(performance.now() - t).toFixed(0)} ms`);

      createApp({
        setup() {
          const t0 = performance.now();
          const editing = ref(false);
          const fields = ref(Array.from({ length: COUNT }, (_, i) => ({ id: i, value: options[i % OPTS] })));

          onMounted(async () => {
            await afterPaint();
            report("[v-show] initial render", t0);
          });

          const toggle = async () => {
            const t = performance.now();
            editing.value = !editing.value;
            await afterPaint();
            report(`[v-show] -> ${editing.value ? "edit" : "text"}`, t);
          };

          return { editing, fields, options, toggle };
        },
      }).use(ElementPlus).mount("#app");
    })();

<!-- language: lang-css -->

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 6px; }
    [v-cloak] { display: none; }

<!-- language: lang-html -->

    <script type="importmap">
    { "imports": {
        "vue": "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.prod.js",
        "element-plus": "https://esm.sh/element-plus@2.9.1?external=vue"
    } }
    </script>
    <link rel="stylesheet" href="https://esm.sh/element-plus@2.9.1/dist/index.css">

    <div id="app" v-cloak>
      <button @click="toggle">{{ editing ? 'Show text' : 'Edit' }}</button>

      <div class="grid">
        <div v-for="f in fields" :key="f.id">
          <span v-show="!editing">{{ f.value }}</span>
          <el-select v-show="editing" v-model="f.value" size="small">
            <el-option v-for="o in options" :key="o" :label="o" :value="o"></el-option>
          </el-select>
        </div>
      </div>
    </div>

<!-- end snippet -->
