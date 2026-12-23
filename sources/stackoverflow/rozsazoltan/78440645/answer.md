# Stack Overflow Question 78440645 — Answers

- Question ID: 78440645
- Question title: Paged.js in Vue 3 ignores page-break attempts
- Question URL: https://stackoverflow.com/questions/78440645/paged-js-in-vue-3-ignores-page-break-attempts
- Question author: Raimonds Liepiņš
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78440741
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78440645/paged-js-in-vue-3-ignores-page-break-attempts/78440741#78440741
- Question author: Raimonds Liepiņš

### Answer Markdown

### How to use Vue.js variables in DOM

In Vue.js, you can output variable values between {{ and }} symbols. If you want to output HTML code as well, use the v-html attribute.

- [Text Interpolation - `{{ variable }}`](https://vuejs.org/guide/essentials/template-syntax.html#text-interpolation) - Vue.js Docs
- [Raw HTML - `v-html="..."`](https://vuejs.org/guide/essentials/template-syntax.html#raw-html) - Vue.js Docs

You can also declare an existing DOM element as a reactive variable. See in my example the functionality of the `copyableElement` variable, with which I could pass the content of the first div to the fourth one.

- [Template `ref="..."`](https://vuejs.org/guide/essentials/template-refs) - Vue.js Docs

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, reactive } = Vue;

    const app = createApp({
      setup() {
        const titleContent = ref('My Title Content <br>and <strong>can\'t use</strong> HTML elements between {{ and }}');
        const restOfContent = reactive({
          innerHTML: `<strong>My</strong><br>HTML Content`
        });
        
        const copyableElement = ref(null);

        return {
          titleContent,
          restOfContent,
          copyableElement,
        };
      }
    }).mount('#app');

<!-- language: lang-css -->

    div {
      margin: 10px 0;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div ref="copyableElement">Example Text What Can Copy<br>To Another Element</div>

      <div class="title-page">titleContent text: {{ titleContent }}</div>
      <div class="content-page" v-html="restOfContent.innerHTML"></div>
      <div class="content-page" v-html="copyableElement?.innerHTML ?? ''"></div>
    </div>

<!-- end snippet -->

### How to use Paged.js

The `.pagedjs_pages` is the CSS class for styling the entire document. Within this, you can use the `.pagedjs_page` class to style individual pages. If you want to add custom CSS styling to content within such a page, you should add your own class, in our case `.myPage`, to the divs to be paginated.

If you break the `.myPage` class, Paged.js will automatically detect it and assign the `.pagedjs_page` classes accordingly.

- [Page Breaks](https://pagedjs.org/documentation/5-web-design-for-print/#page-breaks) - Paged.js Docs

- [`break-before: auto/page;`](https://developer.mozilla.org/en-US/docs/Web/CSS/break-before) - MDN Docs
- [`break-after: auto/page;`](https://developer.mozilla.org/en-US/docs/Web/CSS/break-after) - MDN Docs
- [`break-inside: auto/page;`](https://developer.mozilla.org/en-US/docs/Web/CSS/break-inside) - MDN Docs

| ⚠️ Warning |
|:------ |
| [`page-break-before`](https://developer.mozilla.org/en-US/docs/Web/CSS/page-break-before), [`page-break-after`](https://developer.mozilla.org/en-US/docs/Web/CSS/page-break-after), [`page-break-inside`](https://developer.mozilla.org/en-US/docs/Web/CSS/page-break-inside) **are deprecated** |


<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue;

    const app = createApp({
      setup() {
        const pages = ref([]);

        // Generate content for pages
        function generateContent() {
          // Simulated content for demonstration
          const content = [
            "<h1>Page 1</h1><p>This is content for page 1.</p>",
            "<h1>Page 2</h1><p>This is content for page 2.</p>",
            "<h1>Page 3</h1><p>This is content for page 3.</p>"
          ];
          pages.value = content;
        }
        generateContent();

        return {
          pages,
        };
      }
    });

    app.mount('#app');

<!-- language: lang-css -->

    @page {
      size: A5;
      margin: 20mm;
      @bottom-right-corner {
        vertical-align: center;
        text-align: center;
        background: #fafafa;
        color: purple;
        content: "P. " counter(page);
      }
    }

    .pagedjs_page {
      border: 1px solid black;
      background-color: white;
    }

    .myPage {
      break-after: page;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://unpkg.com/pagedjs/dist/paged.polyfill.js"></script>

    <div id="app">
      <div class="myPage" v-for="(pageContent, index) in pages" :key="index">
        <div v-html="pageContent"></div>
      </div>
    </div>

<!-- end snippet -->

### Example with Fully HTML DOM

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, reactive } = Vue;

    const app = createApp({
      setup() {
        const content = ref('');
        
        const titleContent = ref('My Title Content');
        const restOfContent = reactive({
          innerHTML: `<strong>My</strong><br>HTML Content`
        });

        // Generate content
        function generateContent() {
          // Simulated content for demonstration
          content.value = `<html>
            <head>
              <title>Print Markdown</title>
              <style>
                /* moved to style of component */
              </style>
            </head>
            <body>
              <div class="title-page">${titleContent.value}</div>
              <div class="content-page">${restOfContent.innerHTML}</div>
              <div class="footer"></div>
            </body>
            </html>
          `;
        }
        generateContent();

        return {
          content,
        };
      }
    });

    app.mount('#app');

<!-- language: lang-css -->

    /* just prettier layout */

    .pagedjs_page {
      border: 1px solid black;
      background-color: white;
    }

    /* original */

    @page {
      size: A5; /* changed from A4 */
      margin: 20mm;
      @bottom-right-corner {
        vertical-align: center;
        text-align: center;
        background: #fafafa;
        color: purple;
        content: "P. " counter(page);
      }
    }

    h1 {
      break-before: page;
      page-break-before: always;
    }

    .pagedjs_page {
      break-before: page;
      page-break-before: always;
    }

    @media print {
      h1, h2 {
        break-before: page;
        page-break-before: always;
      }
      .page-break {
        break-before: page;
        page-break-before: always;
      }
    }

    @media screen {
      h1, h2 {
        break-before: page;
        page-break-before: always;

      }
      .page-break {
        break-before: page;
        page-break-before: always;
      }
    }

    table, figure {
      page-break-inside: avoid; /* Avoid breaking these elements across pages */
    } 

    .title-page {
      break-after: always;
      page-break-before: always;
      text-align: center;
      padding-top: 60mm;
    }

    .page-break {
      break-before: page;
      page-break-before: always;
    }

    .content-page {
      padding: 15mm 20mm;
    }

    img {
      max-width: 100%;
      height: auto;
      display: block;
      margin: 10mm auto;
    } 

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://unpkg.com/pagedjs/dist/paged.polyfill.js"></script>

    <div id="app">
      <div v-html="content"></div>
    </div>

<!-- end snippet -->
