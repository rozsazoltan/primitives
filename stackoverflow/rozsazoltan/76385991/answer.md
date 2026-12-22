# Stack Overflow Question 76385991 — Answers

- Question ID: 76385991
- Question title: Vue 3 - Laravel - Inertia Partial reloading not working properly
- Question URL: https://stackoverflow.com/questions/76385991/vue-3-laravel-inertia-partial-reloading-not-working-properly
- Question author: Aleksandar Đokić
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76400021
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76385991/vue-3-laravel-inertia-partial-reloading-not-working-properly/76400021#76400021
- Question author: Aleksandar Đokić

### Answer Markdown

We use templates called "layouts" to build web pages. The advantage of layouts is that the components declared within them will not reload after a page refresh... only the content they load will change.

#### Declare Layout

```html
<!-- ./resources/js/layouts/Layout.vue -->
<template>
  <div>
    <!-- Header elements (ex. navigation) -->
    <h1>This is layout</h1>
    <nav>
      <Link :href="route('home')">Home</Link>
      <Link :href="route('info')">Info</Link>
      <Link :href="route('about')">About</Link>
    </nav>

    <div class="content">
      <!-- Submenu, You need to implement the submenu in the layout if you want to avoid reloading it every time. It is not impossible, and this approach will help you achieve a consistent page layout. -->
      <slot name="submenu"></slot> <!-- it will not update, while content equal, because outside of transition -->
     
      <!-- Content -->
      <div class="submenu-content">
        <Transition name="page" appear>
          <slot></slot> <!-- it will update, when refresh page by transition -->
        </Transition>
      </div>
    </div>
  </div>
</template>
```

It is up to you to design it. The important thing is to place a default slot somewhere where Vue can later implement the content of the page.

### Page (How to implement Layout?)

```html
<!-- ./resources/js/pages/HomePage.vue -->
<template>
  <div>
     <!-- Submenu -->
     <template #submenu>
       <SubMenu />
     </template>
    
     <!-- Page content -->
     <h1>I'm submenu component and my content is here</h1>
  </div>
</template>

<script setup>
import Layout from '@/layouts/Layout.vue'
import SubMenu from '@/components/SubMenu.vue'

defineOptions({
  layout: Layout, // define Layout to Page (Vue 3 Composition API)
})
</script>
```

If you invoke the HomePage component through Inertia, its content will be placed inside the slot element of the Layout. If you navigate from there to another page, such as AboutUsPage.vue, which also specifies MyLayout as its layout, only the content within the slot will be updated, and everything outside the slot will remain unchanged.

### Separated submenu

**IMPORTANT: it's not layout, just a component.** You can only have one layout to page.

```html
<!-- ./resources/js/components/SubMenu.vue -->
<template>
  <div>
    <ul>
      <li>
        <Link :href="route('my.route.1')">Menu 1</Link>
        <Link :href="route('my.route.2')">Menu 2</Link>
        <Link :href="route('my.route.3')">Menu 3</Link>
      </li>
    </ul>
  </div>
</template>
```

### Transition

Elements placed in a `<transition>` block refresh after the page loads, so it is necessary for the submenu...

1) to be placed in a separate transition block.
or
2) to be placed outside the transition - like in the current example -.

<br><br>

#### More informations

[What is "defineOptions"?](https://vuejs.org/api/sfc-script-setup.html#defineoptions)

[InertiaJS Layout-Page relationship](https://inertiajs.com/pages)

[Vue Transitions](https://vuejs.org/guide/built-ins/transition.html)
