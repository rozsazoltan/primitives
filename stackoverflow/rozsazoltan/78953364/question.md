# Stack Overflow Question 78953364

- Question ID: 78953364
- Title: How to access dynamically defined ref
- URL: https://stackoverflow.com/questions/78953364/how-to-access-dynamically-defined-ref
- Question author: Nicolas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a component template that looks like this:
```html
<div v-for="thing of someListOfObject">
    <div :ref="thing.id">
       hi !
    </div>
</div>
```

To access a ref in the script, you should normally do : 
```vue
<template>
    <div ref="test" />
</template>
<script setup>
const test = ref(null)
</script>
```

The name of the const should be the same name as the ref. But, as my ref is declared from a property, I couldn't find a way to access it from my script. 

I already tried to access child from parents ref like that :
```vue
<template>
   <div v-for="thing of someListOfObject" ref="things">
      <div>
       hi !
      </div>
   </div>
</template>
<script>
const things = ref([])
</script>
```

And it kinda worked, but in my case, the child element is nested in a bunch of other div so access it from the parent is a real mess.

Any ideas how directly access the nested ref?
