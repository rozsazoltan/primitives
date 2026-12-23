# Stack Overflow Question 76631123

- Question ID: 76631123
- Title: Vue js reach child components child from parent
- URL: https://stackoverflow.com/questions/76631123/vue-js-reach-child-components-child-from-parent
- Question author: Bálint Háló
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have 3 components: `Form`, `Card` and `Button`.

First, my `Button.vue` component:
```html
<template>
  <div>
    <slot v-bind="{ text }">
      <button>{{ text }}</button>
    </slot>
  </div>
</template>

<script setup>
const props = defineProps({
  text: {
    type: String,
    required: true
  }
});
</script>
```

Here is my `Card.vue` component:
```html
<template>
  <Button text="{ text }">
    <template #default="{ text }">
      <button>{{ text }}</button>
    </template>
  </Button>
</template>

<script setup>
import Button from './Button.vue'

const props = defineProps({
  text: {
    type: String,
    required: true
  }
});
</script>
```

And last, here is my `Form.vue` component:
```html
<template>
  <div>
    <Card text="Some text">
      <template #default="{ text }">
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from './Card.vue'
</script>
```

My question is, **how could I pass the text from the `Form.vue` to the `Button.vue` child component?**
