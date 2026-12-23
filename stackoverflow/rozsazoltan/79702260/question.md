# Stack Overflow Question 79702260

- Question ID: 79702260
- Title: Use of iconify/tailwind4 plugin with vue dynamic class names
- URL: https://stackoverflow.com/questions/79702260/use-of-iconify-tailwind4-plugin-with-vue-dynamic-class-names
- Question author: Cereal Killer
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using 

```css
@plugin "@iconify/tailwind4";
```

in my Vue.js project. This works fine using "static" class names like:

```html
<span
  :class="`icon-[tabler--carrot]`"
  class="text-base-content/80"
></span>
```

However, it does not work with dynamic class names:

```js
const iconClass = computed(() => {
  return `icon-[tabler--${iconName}]`;
});
```

```html
<span
  v-if="iconName"
  :class="iconClass"
  class="text-base-content/80"
></span>
```

It looks like the plugin cannot scan the code looking for dynamic class names; is there a way to include for example all the `tabler` icon set so that this can work?
