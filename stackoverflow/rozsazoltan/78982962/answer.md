# Stack Overflow Question 78982962 — Answers

- Question ID: 78982962
- Question title: Primevue FileUpload component custom error messages
- Question URL: https://stackoverflow.com/questions/78982962/primevue-fileupload-component-custom-error-messages
- Question author: guyaloni
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78990293
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78982962/primevue-fileupload-component-custom-error-messages/78990293#78990293
- Question author: guyaloni

### Answer Markdown

If you use the [`maxFileSize`](https://primevue.org/fileupload/) property of the [`FileUpload`](https://primevue.org/fileupload/) component, its internal error handler will automatically be triggered. Unfortunately, there is no hook provided for this. The built-in max-file-size validation triggers an error for the file selection even before the [`select event`](https://primevue.org/fileupload/#api.fileupload.emits.select) is called.

You can bypass this by leaving the [`maxFileSize`](https://primevue.org/fileupload/) value at its default `null` and writing your own maximum file size checker in the file [`select event`](https://primevue.org/fileupload/#api.fileupload.emits.select), where you can define custom actions. Remember, in this case, it will be your responsibility to remove the file from the input field (with [`remove()`](https://primevue.org/fileupload/#api.fileupload.emits.remove) API function) if it exceeds the allowed size.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue;

    const app = createApp({
      setup() {
        const fileUploader = ref(null);
        const MY_CUSTOM_MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB
        
        const onSelect = (event) => {
          // Check if the error is due to maxFileSize
          if (MY_CUSTOM_MAX_FILE_SIZE !== null) {
            const { files } = event
            files.forEach((file) => {
              if (file.size > MY_CUSTOM_MAX_FILE_SIZE) {
                // Custom error handling
                const maxSizeMB = (MY_CUSTOM_MAX_FILE_SIZE / 1024 / 1024).toFixed(2);
                const receivedSizeMB = (file.size / 1024 / 1024).toFixed(2);

                console.error(`Error: File size exceeds the allowed limit. Max size: ${maxSizeMB} MB, Received size: ${receivedSizeMB} MB`);

                // Manually remove from files
                fileUploader.value.remove(file);
              }
            });
          }
        }

        return {
          fileUploader,
          onSelect,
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
        @select="onSelect"
        :auto="true"
      />
    </div>

<!-- end snippet -->

* [Select Event](https://primevue.org/fileupload/#api.fileupload.emits.select) - PrimeVue Docs
* [Remove a file with `remove` API function](https://primevue.org/fileupload/#api.fileupload.emits.remove) - PrimeVue Docs
