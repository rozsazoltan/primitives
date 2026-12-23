# Stack Overflow Question 76981974

- Question ID: 76981974
- Title: How to Increment Table Index in Nested Loop (Vue.js 3)
- URL: https://stackoverflow.com/questions/76981974/how-to-increment-table-index-in-nested-loop-vue-js-3
- Question author: Tay Zar Aung
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How to increment table indices in a nested loop in Vue.js 3.

I'm working with arrays that are two levels deep using Vue.js, **and I require an index that starts at 1 and increments for each item in the top-level array**.

### I want result like this

![I want result like this](https://i.sstatic.net/5GA7e.png)

### My code

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // CDN Vue Import
    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const data = [{
          id: 1,
          name: "parent 1",
          childs: [{
            id: 2,
            name: "child 1-1"
          }, {
            id: 10,
            name: "child 1-2"
          }]
        }, {
          id: 4,
          name: "parent 2",
          childs: [{
            id: 6,
            name: "child 2-1"
          }]
        }]
        
        return { data }
      },
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Parent</th>
            <th>Child</th>
          </tr>
        </thead>

        <tbody>
          <template v-for="parent in data" :key="parent.id">
            <tr>
              <td>Help me here 😁</td>
              <td>{{ parent.name }}</td>
              <td></td>
            </tr>
            <template v-for="child in parent.childs" :key="child.id">
              <tr>
                <td>Help me here 😁</td>
                <td></td>
                <td>{{ child.name }}</td>
              </tr>
            </template>
          </template>
        </tbody>
      </table>
    </div>

<!-- end snippet -->
