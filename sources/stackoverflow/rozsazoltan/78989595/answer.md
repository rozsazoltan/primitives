# Stack Overflow Question 78989595 — Answers

- Question ID: 78989595
- Question title: PrimeVue FileUpload - Handle server upload error
- Question URL: https://stackoverflow.com/questions/78989595/primevue-fileupload-handle-server-upload-error
- Question author: guyaloni
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78989654
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78989595/primevue-fileupload-handle-server-upload-error/78989654#78989654
- Question author: guyaloni

### Answer Markdown

You cannot directly modify the [`FileUpload`](https://primevue.org/fileupload/) component, but by defining it as a [`ref`](https://vuejs.org/guide/essentials/template-refs.html), you can clear it by calling an internal API function: [`clear()`](https://primevue.org/fileupload/#api.fileupload.emits.clear).

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue;

    const app = createApp({
      setup() {
        const fileUploader = ref(null);
        
        const onUploadError = (event) => {
          console.error("Upload Error");

          // Access the FileUpload component via ref and clear the file list
          if (fileUploader.value) {
            fileUploader.value.clear();
          }
        }

        return {
          fileUploader,
          onUploadError,
        };
      },
    });

    app.use(PrimeVue.Config, {
      theme: {
        preset: PrimeVue.Themes.Aura,
      },
    });

    app.component('p-fileupload', PrimeVue.FileUpload);

    app.mount('#app');

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
    <script src="https://unpkg.com/primevue/umd/primevue.min.js"></script>
    <script src="https://unpkg.com/@primevue/themes/umd/aura.min.js"></script>

    <div id="app">
      <p-fileupload
        ref="fileUploader"
        url="/nonexistent-url-error-simulation"
        @error="onUploadError"
        :auto="true"
      />
    </div>

<!-- end snippet -->

* [Remove all files with `clear` API function](https://primevue.org/fileupload/#api.fileupload.emits.clear) - PrimeVue Docs
* [Remove a file with `remove` API function](https://primevue.org/fileupload/#api.fileupload.emits.remove) - PrimeVue Docs
