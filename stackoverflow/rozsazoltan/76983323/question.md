# Stack Overflow Question 76983323

- Question ID: 76983323
- Title: Vue Transition not working with v-autocomplete
- URL: https://stackoverflow.com/questions/76983323/vue-transition-not-working-with-v-autocomplete
- Question author: KorbenDose
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to conditionally show or hide a selection text field using Vue's `Transition`. Still, the text field pops up and leaves without any transition.

```
<template>
  <Transition
    v-if="isActive"
    name="fade"
  >
    <v-autocomplete
      :items="[1,2,3]"
    ></v-autocomplete>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'
const isActive = ref(false); // This will be toggled in a different location of the code
</script>


<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
```

I have tried different things, such as putting the `v-if` on the `v-autocomplete` component instead of the `Transition`, but I cant get it running. Here is an example on [Vuetify Playground](https://play.vuetifyjs.com/#eNqlUUtu2zAQvcqUm7SAPkncblQncO6QneUFTY1SNhJJkCMVhuG7d0hJjWBvAnRHDt93uD+LF+eKcUBRiS1h7zpJ+FwbgO2YH8nATnVavT/VQocXRXpEeIIvy7kWz6/27a3DbZnQE/HVSxM0aWtgzHW74tYCjOyRJ61sIjvik5UcyCrL9kgIleYkgVH7h+wx2xwYGA3WmMmp/LDiwbZcFeBrUF47goA0uITXvbOe4AweW7hA620Pd9z9LsIBlDWBYNWTYV/JD/gtak9qszKdOoSgrMMmKRexT46G0Ocy0bOPcYdyxHkM56ky/QtegXVSaTrBffEjAMqAPyPmMoVaK8fAN7pkF81Zp4L7RYBTx6QcUWRiap/30hW/gzX84YnHv5MeQi2qRakWvJV4r8UvIheqslSNYVqDnR59YZBK4/pyx7DSD4Z0j3lj+92m2BTfy0YHWo8LDH1+9PZPQM8itUglZhvS7ekTVjMyOTw8ThbzLO/kMUSPG+2SDUdenEfToEf/2UpXtHWtq6ebavPmL7zwTpv3cLVrFdKe90vI/+uc1KLUITpeMpGCsvXEEIe/NMJQtQ==)

What am I doing wrong? If this is not possible with `Transition`, how can I achieve the same result anyway?
