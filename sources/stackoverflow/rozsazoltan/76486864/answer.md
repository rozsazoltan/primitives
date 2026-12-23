# Stack Overflow Question 76486864 — Answers

- Question ID: 76486864
- Question title: show few datas(ticks) more than than max in y axis in apex chart
- Question URL: https://stackoverflow.com/questions/76486864/show-few-datasticks-more-than-than-max-in-y-axis-in-apex-chart
- Question author: Salil Rajkarnikar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76543677
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76486864/show-few-datasticks-more-than-than-max-in-y-axis-in-apex-chart/76543677#76543677
- Question author: Salil Rajkarnikar

### Answer Markdown

Can use [`options.yaxis.max`](https://apexcharts.com/docs/options/yaxis/) property with dynamically value.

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
        const maxDataValue = computed(() => data.length === 0 ? 0 : Math.max(...data.value)) // find highest value
        
        /** Render Chart **/
        const renderChart = () => {
          /** RENDER CHART WITH EXTRA OPTIONS **/
          document.querySelector("#chart").innerHTML = ""
          const options = {
            chart: {
              type: 'line',
            },
            series: [{
              name: 'Example Value',
              data: data.value,
            }],
            yaxis: {
              max: maxDataValue.value + 5, // set end of Y axis to highest value + 5
              tickAmount: 5,
            },
          }
          const chart = new ApexCharts(document.querySelector("#chart"), options)
          chart.render()
          
          /** RENDER ORIGINAL CHART WITHOUT EXTRA OPTIONS **/
          // just render original chart to compare
          document.querySelector("#originalChart").innerHTML = ""
          const originalOptions = {
            chart: {
              type: 'line',
            },
            series: [{
              name: 'Example Value',
              data: data.value,
            }],
          }
          const originalChart = new ApexCharts(document.querySelector("#originalChart"), originalOptions)
          originalChart.render()
        }
        
        // Re-Render Chart when Data Changed
        watch(data, renderChart)
        
        // Render Chart when Mounted
        onMounted(() => {
          renderChart()
        })
        
        return { data, getRandomData }
      }
    }).mount('#app')

<!-- language: lang-css -->

    #chart, #originalChart {
      padding: 5px 0;
      width: 300px;
    }

    button {
      margin: 5px;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/apexcharts@latest"></script>

    <div id="app">
      <button @click="data = []">empty data</button>
      <button @click="data = getRandomData(1)">random data [1]</button>
      <button @click="data = getRandomData()">random data [12]</button>
      <h2>With extra ticks on yaxis</h2>
      <div id="chart"></div>
      <h2>Original</h2>
      <div id="originalChart"></div>
    </div>

<!-- end snippet -->
