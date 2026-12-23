# Stack Overflow Question 78448091 — Answers

- Question ID: 78448091
- Question title: How can I set width and height of a vue-echart? (not canvas width and height)
- Question URL: https://stackoverflow.com/questions/78448091/how-can-i-set-width-and-height-of-a-vue-echart-not-canvas-width-and-height
- Question author: PyKKe
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 78449262
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78448091/how-can-i-set-width-and-height-of-a-vue-echart-not-canvas-width-and-height/78449262#78449262
- Question author: PyKKe

### Answer Markdown

### TL;DR

**The width and height values provided to the canvas must be proportional to the chart's dimensions to fully occupy it without stretching.**

Reviewing the photos, you'll notice that regardless of the canvas size, the chart can be centered within it, but when zooming in on the chart, remaining empty spaces persist due to the improper canvas size. 

Another example: It's akin to trying to project a portrait photo onto a 1920x1080 (landscape) screen. There will always be empty space on the screen that the image cannot fill.

<br><hr><br>

Can use [the options presented in the answer](https://stackoverflow.com/a/78448462/15167500).

[![original chart][1]][1]

Since you're only using half of the gauge-type diagram, half of the space remains empty. Therefore, by setting `series.center`, we can center the diagram by using `[50%, 75%]` values. (The vertical `75%` is derived from half of the empty space at `50%` plus half of the remaining space.)

```js
{
  center: ["50%", "75%"],
  radius: "100%",
}
```

[![illustration to description --> [50%, 75%]][2]][2]

Now we can zoom in on the diagram to cover the entire area.

```js
{
  center: ["50%", "75%"],
  radius: "150%", // +50%
}
```

[![illustration to description --> 150%][3]][3]


It's now apparent that the original canvas size (`600x400`) doesn't have the appropriate aspect ratio for the diagram. We need to examine the aspect ratio of the diagram and resize the canvas accordingly.

[![illustration to empty space --> 100px][4]][4]

I've marked the maximum height of the diagram, leaving `100px` of empty space above, which is unnecessary. So if I resize the canvas to `600x300`, it will fit perfectly.

```html
<!-- -100px from height -->
<VChart style="width: 600px; height: 300px;" />
```

```js
{
  center: ["50%", "75%"],
  radius: "150%",
}
```

[![set new height of canvas][5]][5]


We can see that the empty space has decreased. However, as mentioned, the settings for `series.center` and `series.radius` in the diagram adjust according to the canvas `height` and `width`, so they need to be fine-tuned again for the new `300px` height.

Since the empty space has now halved (when height was 400px, empty space was 200px; now height is `400px-100px = 300px` so empty space will just `200px-100px = 100px`), I'll set the 75% to 100%: `series.center: [50%, 100%]`. Then, accordingly, I'll increase the diagram size not by 50% but by 100%, doubling it to `series.radius: 200%`.

```html
<VChart style="width: 600px; height: 300px;" />
```

```js
{
  center: ["50%", "100%"],
  radius: "200%",
}
```

[![result][6]][6]

So, in short, this is how I would modify your source code:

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
      
      center: ["50%", "100%"], // set [50%, 100%] instead of [50%, 50%]
      radius: "200%", // set 200% instead of 100%

      // ...
    }
  ]
}
</script>

<template>
  <!-- set 300px height instead of 400px -->
  <VChart
    style="width: 600px; height: 300px;"
    :option
  />
</template>
```

[Example - codesandbox.io](https://codesandbox.io/p/devbox/vue-echarts-svg-resize-forked-9tqf3c?layout=%257B%2522sidebarPanel%2522%253A%2522EXPLORER%2522%252C%2522rootPanelGroup%2522%253A%257B%2522direction%2522%253A%2522horizontal%2522%252C%2522contentType%2522%253A%2522UNKNOWN%2522%252C%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522id%2522%253A%2522ROOT_LAYOUT%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522UNKNOWN%2522%252C%2522direction%2522%253A%2522vertical%2522%252C%2522id%2522%253A%2522clvxruox800073j6gj0a2m6hk%2522%252C%2522sizes%2522%253A%255B70%252C30%255D%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522EDITOR%2522%252C%2522direction%2522%253A%2522horizontal%2522%252C%2522id%2522%253A%2522EDITOR%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL%2522%252C%2522contentType%2522%253A%2522EDITOR%2522%252C%2522id%2522%253A%2522clvxruox600023j6guzvv516d%2522%257D%255D%257D%252C%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522SHELLS%2522%252C%2522direction%2522%253A%2522horizontal%2522%252C%2522id%2522%253A%2522SHELLS%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL%2522%252C%2522contentType%2522%253A%2522SHELLS%2522%252C%2522id%2522%253A%2522clvxruox800043j6g1w48sey8%2522%257D%255D%252C%2522sizes%2522%253A%255B100%255D%257D%255D%257D%252C%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522DEVTOOLS%2522%252C%2522direction%2522%253A%2522vertical%2522%252C%2522id%2522%253A%2522DEVTOOLS%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL%2522%252C%2522contentType%2522%253A%2522DEVTOOLS%2522%252C%2522id%2522%253A%2522clvxruox800063j6gaen6whl7%2522%257D%255D%252C%2522sizes%2522%253A%255B100%255D%257D%255D%252C%2522sizes%2522%253A%255B50%252C50%255D%257D%252C%2522tabbedPanels%2522%253A%257B%2522clvxruox600023j6guzvv516d%2522%253A%257B%2522tabs%2522%253A%255B%257B%2522id%2522%253A%2522clvxruox600013j6gnohaypyy%2522%252C%2522mode%2522%253A%2522permanent%2522%252C%2522type%2522%253A%2522FILE%2522%252C%2522filepath%2522%253A%2522%252FREADME.md%2522%252C%2522state%2522%253A%2522IDLE%2522%257D%255D%252C%2522id%2522%253A%2522clvxruox600023j6guzvv516d%2522%252C%2522activeTabId%2522%253A%2522clvxruox600013j6gnohaypyy%2522%257D%252C%2522clvxruox800063j6gaen6whl7%2522%253A%257B%2522id%2522%253A%2522clvxruox800063j6gaen6whl7%2522%252C%2522tabs%2522%253A%255B%257B%2522id%2522%253A%2522clvxruox800053j6guudtqneq%2522%252C%2522mode%2522%253A%2522permanent%2522%252C%2522type%2522%253A%2522TASK_PORT%2522%252C%2522taskId%2522%253A%2522pnpm%2520run%2520dev%2522%252C%2522port%2522%253A5173%252C%2522path%2522%253A%2522%252F%2522%257D%255D%252C%2522activeTabId%2522%253A%2522clvxruox800053j6guudtqneq%2522%257D%252C%2522clvxruox800043j6g1w48sey8%2522%253A%257B%2522id%2522%253A%2522clvxruox800043j6g1w48sey8%2522%252C%2522tabs%2522%253A%255B%257B%2522id%2522%253A%2522clvxruox700033j6glpsh7si1%2522%252C%2522mode%2522%253A%2522permanent%2522%252C%2522type%2522%253A%2522TASK_LOG%2522%252C%2522taskId%2522%253A%2522pnpm%2520run%2520dev%2522%257D%255D%252C%2522activeTabId%2522%253A%2522clvxruox700033j6glpsh7si1%2522%257D%257D%252C%2522showDevtools%2522%253Atrue%252C%2522showShells%2522%253Atrue%252C%2522showSidebar%2522%253Atrue%252C%2522sidebarPanelSize%2522%253A15%257D) (It contains a bit more code since I used CSS to overlay red lines onto the screenshots.)

Note: Your code didn't precisely depict the diagram in the image, but following the logic, you can adjust the sizing for your own diagram.

And of course, you can fine-tune it by 1-2 pixels to leave a small margin. On my photo without this (margin) correction, perhaps the last 2 values: 0% and 100%, are just outside.

<br><hr><br>

Currently, the width ratio is `2:1` compared to the height. So, keeping the currently option settings, the width and height of the canvas can be adjusted in any way, and the diagram will fit the canvas.

Of course, if the gauge outline or arc (or etc.) is different, then you'll need to recalculate it yourself.

  [1]: https://i.sstatic.net/EDNOUswZ.png
  [2]: https://i.sstatic.net/UmeSzdxE.png
  [3]: https://i.sstatic.net/tCI8Whpy.png
  [4]: https://i.sstatic.net/vkcNS2o7.png
  [5]: https://i.sstatic.net/Fymr0CBV.png
  [6]: https://i.sstatic.net/bZAhVoEU.png

## Answer 2 of 2

- Answer ID: 78448462
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78448091/how-can-i-set-width-and-height-of-a-vue-echart-not-canvas-width-and-height/78448462#78448462
- Question author: PyKKe

### Answer Markdown

With the [`series.center`](https://echarts.apache.org/en/option.html#series-gauge.center) property, you can position the chart within the container. You can dynamically scale it relative to the container size using the [`series.radius`](https://echarts.apache.org/en/option.html#series-gauge.radius) setting.

```js
const option = {
  series: [
    {
      type: "gauge",

      // https://echarts.apache.org/en/option.html#series-gauge.center
      // can set the position of the chart center using X and Y coordinates in the series.center property
      center: ["50%", "50%"], // default: [50%, 50%]

      // https://echarts.apache.org/en/option.html#series-gauge.radius
      // can be a percentage value of the smaller of container half width and half height, also can be an absolute value
      radius: "100%", // default: 75%

      // ...
    },
  ],
  renderer: "svg",
};
```

[Example - codesandbox.io](https://codesandbox.io/p/devbox/vue-echarts-svg-resize-3fnhdw?layout=%257B%2522sidebarPanel%2522%253A%2522EXPLORER%2522%252C%2522rootPanelGroup%2522%253A%257B%2522direction%2522%253A%2522horizontal%2522%252C%2522contentType%2522%253A%2522UNKNOWN%2522%252C%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522id%2522%253A%2522ROOT_LAYOUT%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522UNKNOWN%2522%252C%2522direction%2522%253A%2522vertical%2522%252C%2522id%2522%253A%2522clvxruox800073j6gj0a2m6hk%2522%252C%2522sizes%2522%253A%255B70%252C30%255D%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522EDITOR%2522%252C%2522direction%2522%253A%2522horizontal%2522%252C%2522id%2522%253A%2522EDITOR%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL%2522%252C%2522contentType%2522%253A%2522EDITOR%2522%252C%2522id%2522%253A%2522clvxruox600023j6guzvv516d%2522%257D%255D%257D%252C%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522SHELLS%2522%252C%2522direction%2522%253A%2522horizontal%2522%252C%2522id%2522%253A%2522SHELLS%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL%2522%252C%2522contentType%2522%253A%2522SHELLS%2522%252C%2522id%2522%253A%2522clvxruox800043j6g1w48sey8%2522%257D%255D%252C%2522sizes%2522%253A%255B100%255D%257D%255D%257D%252C%257B%2522type%2522%253A%2522PANEL_GROUP%2522%252C%2522contentType%2522%253A%2522DEVTOOLS%2522%252C%2522direction%2522%253A%2522vertical%2522%252C%2522id%2522%253A%2522DEVTOOLS%2522%252C%2522panels%2522%253A%255B%257B%2522type%2522%253A%2522PANEL%2522%252C%2522contentType%2522%253A%2522DEVTOOLS%2522%252C%2522id%2522%253A%2522clvxruox800063j6gaen6whl7%2522%257D%255D%252C%2522sizes%2522%253A%255B100%255D%257D%255D%252C%2522sizes%2522%253A%255B50%252C50%255D%257D%252C%2522tabbedPanels%2522%253A%257B%2522clvxruox600023j6guzvv516d%2522%253A%257B%2522tabs%2522%253A%255B%257B%2522id%2522%253A%2522clvxruox600013j6gnohaypyy%2522%252C%2522mode%2522%253A%2522permanent%2522%252C%2522type%2522%253A%2522FILE%2522%252C%2522filepath%2522%253A%2522%252FREADME.md%2522%257D%255D%252C%2522id%2522%253A%2522clvxruox600023j6guzvv516d%2522%252C%2522activeTabId%2522%253A%2522clvxruox600013j6gnohaypyy%2522%257D%252C%2522clvxruox800063j6gaen6whl7%2522%253A%257B%2522tabs%2522%253A%255B%257B%2522id%2522%253A%2522clvxruox800053j6guudtqneq%2522%252C%2522mode%2522%253A%2522permanent%2522%252C%2522type%2522%253A%2522TASK_PORT%2522%252C%2522taskId%2522%253A%2522pnpm%2520run%2520dev%2522%252C%2522port%2522%253A5173%252C%2522path%2522%253A%2522%252F%2522%257D%255D%252C%2522id%2522%253A%2522clvxruox800063j6gaen6whl7%2522%252C%2522activeTabId%2522%253A%2522clvxruox800053j6guudtqneq%2522%257D%252C%2522clvxruox800043j6g1w48sey8%2522%253A%257B%2522id%2522%253A%2522clvxruox800043j6g1w48sey8%2522%252C%2522tabs%2522%253A%255B%257B%2522id%2522%253A%2522clvxruox700033j6glpsh7si1%2522%252C%2522mode%2522%253A%2522permanent%2522%252C%2522type%2522%253A%2522TASK_LOG%2522%252C%2522taskId%2522%253A%2522pnpm%2520run%2520dev%2522%257D%255D%252C%2522activeTabId%2522%253A%2522clvxruox700033j6glpsh7si1%2522%257D%257D%252C%2522showDevtools%2522%253Atrue%252C%2522showShells%2522%253Atrue%252C%2522showSidebar%2522%253Atrue%252C%2522sidebarPanelSize%2522%253A15%257D)
