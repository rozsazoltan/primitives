# Stack Overflow Question 78290712

- Question ID: 78290712
- Title: How to display a list in a columnar fashion in Vue.js 3?
- URL: https://stackoverflow.com/questions/78290712/how-to-display-a-list-in-a-columnar-fashion-in-vue-js-3
- Question author: mrjayviper
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

It might be best explained with an example (using Bootstrap grid).

----
1 item in list
```html
<div class="container">
  <div class="row">
    <div class="col-sm-12">item 1</div>
  </div>
</div>
```

----
2 items in list
```html
<div class="container">
  <div class="row">
    <div class="col-sm-6">item 1</div>
    <div class="col-sm-6">item 2</div>
  </div>
</div>
```

----
3 items in list

```html
<div class="container">
  <div class="row">
    <div class="col-sm-4">item 1</div>
    <div class="col-sm-4">item 2</div>
    <div class="col-sm-4">item 3</div>
  </div>
</div>
```

----
4+ items in list, same as 3 items in list except new rows are created

 - 4 items / 3 = 2 rows are used
 - 8 items / 3 = 3 rows are used
