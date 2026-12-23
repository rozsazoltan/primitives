# Stack Overflow Question 76609681 — Answers

- Question ID: 76609681
- Question title: How to change font size of axis titles in Apex charts?
- Question URL: https://stackoverflow.com/questions/76609681/how-to-change-font-size-of-axis-titles-in-apex-charts
- Question author: Hemanth
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76609999
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76609681/how-to-change-font-size-of-axis-titles-in-apex-charts/76609999#76609999
- Question author: Hemanth

### Answer Markdown

## Use default `fontSize` property

I have implemented an example for creating the correct options. I have also created a dynamic variable called `fontSize` that tracks changes in its value (when it changes, I re-render the diagram). This way, you have the ability to change the font size to see how the setting works.

**After changing any setting, it is necessary to redraw the diagram**, which is why I put the rendering process into a separate function. Then, when a setting is changed, I call my rendering function again.

By default, ApexCharts only enables listening to the client window resize event, and in that case, it performs the same process.

#### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, computed, watch, onMounted } = Vue

    const app = createApp({
      setup() {
        /** Get Example Array **/
        const getRandomData = (length = 12) => Array.from(
          { length: length },
          () => Math.floor(Math.random() * length * 3)
        )  
        const data = ref(getRandomData())
        
        /** Get Fontsize **/
        const fontSize = ref(10)

        /** Render Chart **/
        const renderChart = () => {
          /** Clear #chart **/
          document.querySelector("#chart").innerHTML = ""
          /** Set new options **/
          const options = {
            chart: {
              type: 'line',
            },
            series: [{
              name: 'Example Value',
              data: data.value,
            }],
            yaxis: {
              labels: {
                formatter: function (value) {
                  return "$" + value;
                }           
              },
              title: {
                text: 'Estimated Value',
                style:{
                  fontSize: `${fontSize.value}px`
                } 
              }
            }
          }
          /** Add new chart to #chart **/
          const chart = new ApexCharts(document.querySelector("#chart"), options)
          chart.render()
        }
        
        // Re-Render Chart when FontSize Changed
        watch(fontSize, renderChart)
        
        // Render Chart when Mounted
        onMounted(() => {
          renderChart()
        })
        
        return { fontSize, data, getRandomData }
      }
    }).mount('#app')

<!-- language: lang-css -->

    #chart, #originalChart {
      padding: 5px 0;
      width: 300px;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/apexcharts@latest"></script>

    <div id="app">
      <div>
        <button @click="fontSize--">-</button>
        <input v-model="fontSize" />
        <button @click="fontSize++">+</button>
      </div>
      <div id="chart"></div>
    </div>

<!-- end snippet -->

## Alternative (with CSS class)

Use `apexcharts-text apexcharts-yaxis-title-text` definition on css.

```css
#chart .apexcharts-text.apexcharts-yaxis-title-text {
  font-size: 20px;
}
```

Mannipulate with JavaScript

```js
const chartTitle = chartContainer.querySelector(".apexcharts-text.apexcharts-yaxis-title-text")
chartTitle.style.fontSize = fontSize.value + "px"
```

#### Example #1

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, computed, watch, onMounted } = Vue

    const app = createApp({
      setup() {
        /** Get Example Array **/
        const getRandomData = (length = 12) => Array.from(
          { length: length },
          () => Math.floor(Math.random() * length * 3)
        )  
        const data = ref(getRandomData())
        
        /** Get Fontsize **/
        const fontSize = ref(10)

        /** Render Chart **/
        const renderChart = () => {
          /** Clear #chart **/
          const chartContainer = document.querySelector("#chart")
          chartContainer.innerHTML = ""
          /** Set new options **/
          const options = {
            chart: {
              type: 'line',
            },
            series: [{
              name: 'Example Value',
              data: data.value,
            }],
            yaxis: {
              labels: {
                formatter: function (value) {
                  return "$" + value;
                }           
              },
              title: {
                text: 'Estimated Value',
              }
            }
          }
          /** Add new chart to #chart **/
          const chart = new ApexCharts(chartContainer, options)
          chart.render()
          
          /** Set title's fontSize **/
          const chartTitle = chartContainer.querySelector(".apexcharts-text.apexcharts-yaxis-title-text")
          chartTitle.style.fontSize = fontSize.value + "px"
        }
        
        // Re-Render Chart when FontSize Changed
        watch(fontSize, renderChart)
        
        // Render Chart when Mounted
        onMounted(() => {
          renderChart()
        })
        
        return { fontSize, data, getRandomData }
      }
    }).mount('#app')

<!-- language: lang-css -->

    #chart, #originalChart {
      padding: 5px 0;
      width: 300px;
    }

    #chart .apexcharts-text.apexcharts-yaxis-title-text {
      font-size: 20px;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/apexcharts@latest"></script>

    <div id="app">
      <div>
        <button @click="fontSize--">-</button>
        <input v-model="fontSize" />
        <button @click="fontSize++">+</button>
      </div>
      <div id="chart"></div>
    </div>

<!-- end snippet -->

#### Example #2

With `Object.assign()`

```js
const chartStyle = computed(() => ({
  fontSize: `${fontSize.value}px`
}))

const chartTitle = chartContainer.querySelector(".apexcharts-text.apexcharts-yaxis-title-text")
Object.assign(chartTitle.style, chartStyle.value)
```

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, computed, watch, onMounted } = Vue

    const app = createApp({
      setup() {
        /** Get Example Array **/
        const getRandomData = (length = 12) => Array.from(
          { length: length },
          () => Math.floor(Math.random() * length * 3)
        )  
        const data = ref(getRandomData())
        
        /** Get Fontsize **/
        const fontSize = ref(10)
        /** Get Title's style **/
        const chartStyle = computed(() => ({
          fontSize: `${fontSize.value}px`
        }))

        /** Render Chart **/
        const renderChart = () => {
          /** Clear #chart **/
          const chartContainer = document.querySelector("#chart")
          chartContainer.innerHTML = ""
          /** Set new options **/
          const options = {
            chart: {
              type: 'line',
            },
            series: [{
              name: 'Example Value',
              data: data.value,
            }],
            yaxis: {
              labels: {
                formatter: function (value) {
                  return "$" + value;
                }           
              },
              title: {
                text: 'Estimated Value',
              }
            }
          }
          /** Add new chart to #chart **/
          const chart = new ApexCharts(chartContainer, options)
          chart.render()
          
          /** Set title's fontSize **/
          const chartTitle = chartContainer.querySelector(".apexcharts-text.apexcharts-yaxis-title-text")
          Object.assign(chartTitle.style, chartStyle.value)
        }
        
        // Re-Render Chart when FontSize Changed
        watch(fontSize, renderChart)
        
        // Render Chart when Mounted
        onMounted(() => {
          renderChart()
        })
        
        return { fontSize, data, getRandomData }
      }
    }).mount('#app')

<!-- language: lang-css -->

    #chart, #originalChart {
      padding: 5px 0;
      width: 300px;
    }

    #chart .apexcharts-text.apexcharts-yaxis-title-text {
      font-size: 20px;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/apexcharts@latest"></script>

    <div id="app">
      <div>
        <button @click="fontSize--">-</button>
        <input v-model="fontSize" />
        <button @click="fontSize++">+</button>
      </div>
      <div id="chart"></div>
    </div>

<!-- end snippet -->
