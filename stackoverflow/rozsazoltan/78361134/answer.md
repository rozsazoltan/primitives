# Stack Overflow Question 78361134 — Answers

- Question ID: 78361134
- Question title: Checkbox Uncheck does not refresh table in Vue
- Question URL: https://stackoverflow.com/questions/78361134/checkbox-uncheck-does-not-refresh-table-in-vue
- Question author: artistAhmed
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78361394
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78361134/checkbox-uncheck-does-not-refresh-table-in-vue/78361394#78361394
- Question author: artistAhmed

### Answer Markdown

### How I built the logic

In the absence of adequate data for proper reproduction, I created a simplified example.

In my code, you can choose options from 1 to 10. If none is selected, all `currencies` will be displayed. However, if at least one option is selected, only items selected from `currencies` will be displayed. I implemented this functionality with filtering similar to your code and overriding the displayed array with a listener.

In order not to lose the data of the original `currencies` after the override, **I stored them in a separate array called `defaultCurrencies`.**

### Missing `defaultCurrencies`, Overwriting original data (Solution)

Your logic fails at this point. **You download the data of `currencies` in the `onMounted` hook. After that, every time you change the `selectedOptions`, it (`currencies`) will be overwritten, so after the first overwrite, the original data will be lost and only the filtered values will remain.** Therefore, when you remove the filters, you cannot return to the original array because it is missing.

```js
const defaultCurrencies = ref([]) // HERE
const currencies = ref([])

const filterCurrencies = () => {
  if (selectedOptions.value.length === 0) {
    return defaultCurrencies.value // HERE
  }

  return defaultCurrencies.value.filter(currency => {
    return selectedOptions.value.every(option => {
      return (currency.currencydefinition.options & option) !== 0
    })
  }) // HERE
}

onMounted(async () => {
  info.value = await currencyHelpers.getInfo()
  defaultCurrencies.value = await currencyHelpers.listCurrencies() // HERE
})

currencies.value = filterCurrencies()
watch(selectedOptions, () => {
  currencies.value = filterCurrencies()
})
```

### Example # 1 (with watch as you mentioned)

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, watch } = Vue

    const app = createApp({
      setup() {
        const options = ref([
          { value: 1, label: '1' },
          { value: 2, label: '2' },
          { value: 3, label: '3' },
          { value: 4, label: '4' },
          { value: 5, label: '5' },
          { value: 6, label: '6' },
          { value: 7, label: '7' },
          { value: 8, label: '8' },
          { value: 9, label: '9' },
          { value: 10, label: '10' },
        ])
        const selectedOptions = ref([])
        
        // The original data of the array must be handled separately from the array of displayed data
        const defaultCurrencies = [
          { id: 1, name: 'First' },
          { id: 2, name: 'Second' },
          { id: 3, name: 'Third' },
          { id: 4, name: 'Fourth' },
          { id: 5, name: 'Fifth' },
          { id: 6, name: 'Sixth' },
          { id: 7, name: 'Seventh' },
          { id: 8, name: 'Eighth' },
          { id: 9, name: 'Ninth' },
          { id: 10, name: 'Tenth' },
        ]
        // Array of displayed data
        const currencies = ref([])
        // To modify the array of displayed data (currencies) by using defaultCurrencies
        const filterCurrencies = () => {
          if (selectedOptions.value.length === 0) {
            return defaultCurrencies
          }
          return defaultCurrencies.filter(currency => selectedOptions.value.includes(currency.id))
        }
        
        // watch
        currencies.value = filterCurrencies()
        watch(selectedOptions, () => {
          currencies.value = filterCurrencies()
        })
        
        return { options, selectedOptions, currencies }
      }
    })
    app.mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.4.23/dist/vue.global.prod.js"></script>

    <div id="app">
      <span v-for="(option, index) in options" :key="index">
        <input type="checkbox" :value="option.value" v-model="selectedOptions">
        <label>{{ option.label }}</label>
      </span>
      
      <p>Selected: {{ selectedOptions }}</p>
      <div>
        <p v-for="(currency, index) in currencies" :key="currency.id">- {{ currency.name }}</p>
      </div>
    </div>

<!-- end snippet -->

### Example # 2 (with computed)

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, computed } = Vue

    const app = createApp({
      setup() {
        const options = ref([
          { value: 1, label: '1' },
          { value: 2, label: '2' },
          { value: 3, label: '3' },
          { value: 4, label: '4' },
          { value: 5, label: '5' },
          { value: 6, label: '6' },
          { value: 7, label: '7' },
          { value: 8, label: '8' },
          { value: 9, label: '9' },
          { value: 10, label: '10' },
        ])
        const selectedOptions = ref([])
        
        // The original data of the array must be handled separately from the array of displayed data
        const defaultCurrencies = [
          { id: 1, name: 'First' },
          { id: 2, name: 'Second' },
          { id: 3, name: 'Third' },
          { id: 4, name: 'Fourth' },
          { id: 5, name: 'Fifth' },
          { id: 6, name: 'Sixth' },
          { id: 7, name: 'Seventh' },
          { id: 8, name: 'Eighth' },
          { id: 9, name: 'Ninth' },
          { id: 10, name: 'Tenth' },
        ]
        // To modify the array of displayed data (currencies) by using defaultCurrencies
        const filterCurrencies = () => {
          if (selectedOptions.value.length === 0) {
            return defaultCurrencies
          }
          return defaultCurrencies.filter(currency => selectedOptions.value.includes(currency.id))
        }
        // Array of displayed data
        const currencies = computed(filterCurrencies)
        
        return { options, selectedOptions, currencies }
      }
    })
    app.mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.4.23/dist/vue.global.prod.js"></script>

    <div id="app">
      <span v-for="(option, index) in options" :key="index">
        <input type="checkbox" :value="option.value" v-model="selectedOptions">
        <label>{{ option.label }}</label>
      </span>
      
      <p>Selected: {{ selectedOptions }}</p>
      <div>
        <p v-for="(currency, index) in currencies" :key="currency.id">- {{ currency.name }}</p>
      </div>
    </div>

<!-- end snippet -->
