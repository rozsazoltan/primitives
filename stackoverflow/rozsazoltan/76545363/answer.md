# Stack Overflow Question 76545363 — Answers

- Question ID: 76545363
- Question title: Baseline alignment of VTextField and VSelect
- Question URL: https://stackoverflow.com/questions/76545363/baseline-alignment-of-vtextfield-and-vselect
- Question author: Parakoos
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76545532
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76545363/baseline-alignment-of-vtextfield-and-vselect/76545532#76545532
- Question author: Parakoos

### Answer Markdown

### Reflection to `v-input`

Unfortunately, the `v-input` class is a grid where the input field occupies the first row and the hint occupies the second row. As a two-row element, the CSS calculates the center of the `grid` as the `flex-container`'s center point. This is why the "Baseline" and "Add" button align perfectly.

[![v-input grid][1]][1]


### Solution

**If you want to insert anything in front of the input field, you can use the `prepend` template.** In this case, behind the scenes, the previously mentioned 1-column 2-row grid will expand to a 2-column 2-row grid.

[![v-input grid with prepend][2]][2]

Similarly, **you can also insert anything behind the input field using the `append` template element.** In this case, Vuetify actually manipulates the grid columns once again.

[![v-input grid with prepend and append][3]][3]

**By using these**, you can achieve inserting the text "Baseline" in front of the first input field and placing the "Add" button behind the last input field.

### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp } = Vue
    const { createVuetify } = Vuetify

    const vuetify = createVuetify()

    const app = createApp()
    app.use(vuetify).mount('#app')

<!-- language: lang-html -->

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vuetify@3.3.1/dist/vuetify.min.css">

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vuetify@3.3.1/dist/vuetify.min.js"></script>

    <div id="app">
      <v-container>
        <v-row>
          <v-col cols="6" sm="6">
            <v-text-field variant="outlined" label="Text Field" hint="some hint" persistent-hint>
              <template v-slot:prepend>
                Baseline
              </template>
            </v-text-field>
          </v-col>
          <v-col cols="6" sm="6">
            <v-select variant="outlined" label="Select" hide-details="auto">
              <template v-slot:append>
                <v-btn @click="pressButton" hide-details="auto">Add</v-btn>
              </template>
            </v-select>
          </v-col>
        </v-row>
      </v-container>
    </div>

<!-- end snippet -->


  [1]: https://i.sstatic.net/BFVMq.png
  [2]: https://i.sstatic.net/fd7hr.png
  [3]: https://i.sstatic.net/uVKpc.png
