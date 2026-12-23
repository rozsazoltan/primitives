# Stack Overflow Question 78448091

- Question ID: 78448091
- Title: How can I set width and height of a vue-echart? (not canvas width and height)
- URL: https://stackoverflow.com/questions/78448091/how-can-i-set-width-and-height-of-a-vue-echart-not-canvas-width-and-height
- Question author: PyKKe
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using [vue-echarts][1] and I created following component:
```html
<script setup lang="ts">
import { use } from 'echarts/core'
import { GaugeChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'

use([GaugeChart, CanvasRenderer])

const option = {
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      radius: '100%',
      detail: {
        width: '60%', // default 100
        lineHeight: 40, // default 30
        offsetCenter: [0, -12],
        formatter: (value) => `{value|${value}}`,
        rich: {
          value: { fontSize: 40 }
        }
      },
      data: [{ value: 58.2 }]
    }
  ]
}
</script>

<template>
  <VChart
    style="width: 600px; height: 400px"
    :option
  />
</template>
```

When I use the component, this is the result:
[![enter image description here][2]][2]

As you can see the perimeter of the gauge chart is way smaller than its container (canvas). Since I want to use this component in other places, I don't want all of this white space. Is there a way to specify the exact width and height that the chart must take?

### Edit #1

With some trial and error, I manged to reach this point:

[![enter image description here][3]][3]

Now the gauge chart looks exactly how I want it, the only issue is the extra bottom space which make it heigher than it really is.
Since I want to use this component around (and align it), I can't use it with this extra bottom space. Is there a way to remove it without impacting the appearance it has right now?

Updated code:
```html
<script setup lang="ts">
import { use } from 'echarts/core'
import { GaugeChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
import VChart from 'vue-echarts'

use([GaugeChart, CanvasRenderer])

const option = {
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      radius: '100%',
      detail: {
        offsetCenter: [0, -8],
        formatter: (value) => `{value|${value}}`,
        rich: {
          value: { fontSize: 24 }
        }
      },
      data: [{ value: 58.2 }]
    }
  ]
}
</script>

<template>
  <VChart
    style="width: 150px; height: 150px"
    :option
  />
</template>
```

### Edit #2

Thanks to @rozsazoltan precious insights, I was able to reach my goal, full code below:
```html
<script setup lang="ts">
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { GaugeChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'

const props = defineProps<{
  kpi: number
}>()

use([GaugeChart, CanvasRenderer])

const roundCap = true
const width = 12

const option = {
  series: [
    {
      type: 'gauge',
      center: ['50%', '62.5%'],
      radius: '100%',
      startAngle: 180,
      endAngle: 0,
      min: 0,
      max: 100,
      splitNumber: undefined,
      itemStyle: { color: '#58D9F9' },
      progress: {
        show: true,
        roundCap,
        width
      },
      pointer: undefined,
      axisLine: {
        roundCap,
        lineStyle: { width }
      },
      title: {
        offsetCenter: [0, 20],
        fontSize: 12
      },
      detail: {
        offsetCenter: [0, -8],
        valueAnimation: true,
        formatter: (value) => `{value|${value}}`,
        rich: {
          value: {
            fontSize: 20,
            fontWeight: 'bolder',
            color: 'black'
          }
        }
      },
      data: [
        {
          value: props.kpi,
          name: 'My Title'
        }
      ]
    }
  ]
}
</script>

<template>
  <VChart
    class="chart d-inline-block"
    :option
  />
</template>

<style scoped>
.chart {
  width: 105px;
  height: 105px;
}
</style>
```

  [1]: https://github.com/ecomfe/vue-echarts
  [2]: https://i.sstatic.net/65g2f0hB.png
  [3]: https://i.sstatic.net/XHWE85cg.png
