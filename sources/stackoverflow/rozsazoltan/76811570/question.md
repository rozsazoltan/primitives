# Stack Overflow Question 76811570

- Question ID: 76811570
- Title: Vue list component doesn't render object attributes
- URL: https://stackoverflow.com/questions/76811570/vue-list-component-doesnt-render-object-attributes
- Question author: Ruben Pari
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have 2 components in Vue.js 3; the first is `FilmComp.vue` that represent a single film (a card div with some attributes) and a `ListFilms.vue` that represent a list of Film component rendered with a `v-for` but `FilmComp.vue` doesn't see the film object attributes.

FilmComp.vue
```html
<template>
  <div
    class="relative flex w-96 flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md"
  >
    <div
      class="relative mx-4 mt-4 h-80 overflow-hidden rounded-xl bg-white bg-clip-border text-gray-700 shadow-lg"
    >
      <img :src="film.imgSrc" alt="profile-picture" />
    </div>
    <div class="p-6 text-center">
      <h4
        class="mb-2 block font-sans text-2xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased"
      >
        {{ film.title }}
      </h4>
      <p
        class="block bg-gradient-to-tr from-pink-600 to-pink-400 bg-clip-text font-sans text-base font-medium leading-relaxed text-transparent antialiased"
      >
        {{ film.genre }}
      </p>
    </div>
    <div class="flex justify-center gap-7 p-6 pt-2">
      {{ film.year }}
    </div>
  </div>
</template>

<script setup>
const film = defineProps({
  film: {
    type: Object,
    required: true
  }
})
</script>
```

ListFilms.vue
```html
<template>
  <div class="bg-white">
    <div class="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <div class="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        <div v-for="film in films" :key="film.id" class="group relative">
          <FilmComp :film="film" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FilmComp from './FilmComp.vue'

const films = ref([
  {
    id: 1,
    title: 'The Shawshank Redemption',
    year: 1994,
    genre: 'drama',
    imgSrc: 'aaaaaaaaa'
  },
  {
    id: 2,
    title: 'The Godfather',
    year: 1972,
    genre: 'drama',
    imgSrc: 'aaaaaaaaa0'
  },
  {
    id: 3,
    title: 'The Godfather: Part II',
    year: 1974,
    genre: 'drama',
    imgSrc: 'aaaaaaaaa1'
  }
])
</script>
```

The `ListFilms` component should be see film property object for actuate datbiding in html (`{{ -- }}` syntax).
