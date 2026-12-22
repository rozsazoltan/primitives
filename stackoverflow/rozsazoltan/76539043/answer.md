# Stack Overflow Question 76539043 — Answers

- Question ID: 76539043
- Question title: Vuejs: How to edit name and insert icon in b-form-file
- Question URL: https://stackoverflow.com/questions/76539043/vuejs-how-to-edit-name-and-insert-icon-in-b-form-file
- Question author: Miedkes
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76539232
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76539043/vuejs-how-to-edit-name-and-insert-icon-in-b-form-file/76539232#76539232
- Question author: Miedkes

### Answer Markdown

### Customize File Input

##### Change default labels and design

[`b-form-file` Properties](https://bootstrap-vue.org/docs/components/form-file#comp-ref-b-form-file-props) - Bootstrap-Vue Docs<br>
[`b-form-group` Properties](https://bootstrap-vue.org/docs/components/form-group#comp-ref-b-form-group-props) - Bootstrap-Vue Docs

Can change text of button with `browse-text` property on `b-form-file`. 

```html
<b-form-group label-cols-sm="2">
  <b-form-file id="file-default" browse-text="Your Browse Here"></b-form-file> <!-- HERE -->
</b-form-group>
```

Can change text of label with `label` property on `b-form-group`.

```html
<b-form-group label="Your Label Here" label-cols-sm="2"> <!-- HERE -->
  <b-form-file id="file-default"></b-form-file>
</b-form-group>
```

##### Prepend, Append content (icons, etc.)

[`b-input-group` Properties](https://bootstrap-vue.org/docs/components/input-group) - Bootstrap-Vue Docs

Can use `template #prepend` and `template #append`

```html
<b-input-group>
  <template #prepend>
    <b-input-group-text>Your Content before input</b-input-group-text>
  </template>
  <b-form-input></b-form-input>
  <template #append>
    <b-input-group-text>Your Content after input</b-input-group-text>
  </template>
</b-input-group>
```

### Example

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-js -->

    new Vue({
      el: '#app',
      data() {
        return {
          file: null
        }
      }
    })

<!-- language: lang-html -->

    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
      crossorigin="anonymous"
      referrerpolicy="no-referrer"
    />
    <link
      type="text/css"
      rel="stylesheet"
      href="https://unpkg.com/bootstrap@4.6.2/dist/css/bootstrap.min.css"
    />
    <link
      type="text/css"
      rel="stylesheet"
      href="https://unpkg.com/bootstrap-vue@latest/dist/bootstrap-vue.css"
    />

    <script src="https://unpkg.com/vue@2.7.14/dist/vue.js"></script>
    <script src="https://unpkg.com/bootstrap-vue@latest/dist/bootstrap-vue.js"></script>

    <div id="app">
      <b-form-group label="Your Label Here" label-cols-sm="2">
        <b-input-group>
          <template #prepend>
            <b-input-group-text><i class="fas fa-cloud-upload-alt"></i></b-input-group-text>
          </template>
          <b-form-file id="file-default" browse-text="Your Browse Here"></b-form-file>
        </b-input-group>
      </b-form-group>
    </div>

<!-- end snippet -->
