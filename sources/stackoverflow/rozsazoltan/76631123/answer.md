# Stack Overflow Question 76631123 — Answers

- Question ID: 76631123
- Question title: Vue js reach child components child from parent
- Question URL: https://stackoverflow.com/questions/76631123/vue-js-reach-child-components-child-from-parent
- Question author: Bálint Háló
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76631193
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76631123/vue-js-reach-child-components-child-from-parent/76631193#76631193
- Question author: Bálint Háló

### Answer Markdown

Your code would actually be correct. However, **if you want to pass a variable** to the component in an HTML attribute, **instead of using `text=`, you should use `:text=`**.

And instead of passing the `{ }` object, both the `Card.vue` and `Button.vue` props expect a String. So, instead of an object, pass the specific string as follows: `:text="myVariableWithStringValue"`

#### Card.vue

```html
<template>
  <Button :text="buttonText"> <!-- here need use ":text" instead of "text" -->
    <template #default="{ text }">
      <button>{{ text }}</button>
    </template>
  </Button>
</template>

<script setup>
import Button from './Button.vue'

const props = defineProps({
  // I renamed your prop from 'props.text' to 'props.buttonText' so that we don't get confused by calling everything 'text'
  buttonText: {
    type: String,
    required: true
  }
});
</script>
```

#### Form.vue

```html
<template>
  <div>
    <!-- I renamed your prop from 'props.text' to 'props.buttonText' so that we don't get confused by calling everything 'text' --> 
    <!-- If you want give text from variable then can use :buttonText="variableName" -->
    <!-- Now, just give to "Some text" string as buttonText -->
    <Card buttonText="Some text"></Card>
    <!-- And you can't use <template> in <Card> because don't have got defined <slot> in Card.vue's template -->
  </div>
</template>

<script setup>
import Card from './Card.vue'
</script>
```
