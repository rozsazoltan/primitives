# Stack Overflow Question 77562630

- Question ID: 77562630
- Title: Can't resize a div at the click of button in Vue.js 3
- URL: https://stackoverflow.com/questions/77562630/cant-resize-a-div-at-the-click-of-button-in-vue-js-3
- Question author: user22190533
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to resize a DIV block using Vue.js 3 but the button when I click it brings up an "Cannot read properties of undefined (reading 'style')". I know the JavaScript part is wrong, but how do I correct it.

Here's the HTML part of the code:
```html
<div ref="block2">
  <button v-on:click="changeWidth()"></button>
</div>
```

Here's the JavaScript:
```js
methods: {
  changeWidth:function()
    this.$refs.block2.style.width = "150px";
  }     
}
```
And this is the CSS styling on the DIV:

```css
#block2 {
  position:absolute;
  z-index:5000;
  width:50px;
  height:50px;
  background-color: #7d7d7d;
  transition: all .3s ease-in;
}
```
