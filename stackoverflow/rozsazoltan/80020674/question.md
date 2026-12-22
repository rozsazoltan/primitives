# Stack Overflow Question 80020674

- Question ID: 80020674
- Title: How to import jQuery in Vue3 project
- URL: https://stackoverflow.com/questions/80020674/how-to-import-jquery-in-vue3-project
- Question author: user30935374
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I wanted to import lightbox2 in my Vue3 personal project which uses jQuery, currently on checking the dev build I face this error:

```
Uncaught TypeError: can't access property "jQuery", root is undefined    jQuery
```

I hear it may not be best practice to use jQuery instead of Vue3 but I am most acquainted with this light box and would like to use it across the site. (I didn't have luck using lightbox-plus-jquery.js)

In my src/main.ts file the simple import statements for the light-box seem to work but not for jQuery

```typescript
import * as $ from 'jquery'
import "../node_modules/lightbox2/dist/js/lightbox.js"
import "../node_modules/lightbox2/dist/css/lightbox.css"
```

Tried putting these in App.vue & Gallery.vue instead (where the lightbox is first used) wondering if the location mattered but no luck. Both lightbox2 and jQuery are in my package.json What makes a jQuery import functional?
