# Stack Overflow Question 72499293

- Question ID: 72499293
- Title: Passing dynamic arbitrary values not working via JavaScript variables
- URL: https://stackoverflow.com/questions/72499293/passing-dynamic-arbitrary-values-not-working-via-javascript-variables
- Question author: Ezra Butler
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I know that you are unable to dynamically generate an arbitrary string in TailwindCSS like `hue-rotate-[${randomHueColor}deg]`, because the arbitrary string has to exist at build time. 

I see that it also seems impossible to generate the string in a different component and pass it through a prop to the component.

```html
<script setup>
import {ref, onBeforeMount} from 'vue'
import ImageComponent from './components/ImageComponent.vue'
const randomHue = ref('')

function generateRandomHue(){
  let random = Math.floor(Math.random() * 361);
  randomHue.value = String(`hue-rotate-[${random}deg]`) // or String(`filter: hue-rotate(${random}deg)`)
}

onBeforeMount(() => {
  generateRandomHue()
})
</setup>

<template>
  <ImageComponent :hueColor="randomHue" />
</template>
```

On the component side, I've tried both `class:` and `style:` (with `filter:`). 

Is there another way to go about this, so I can have a truly dynamic random arbitrary `hue-rotate`? 
