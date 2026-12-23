# Stack Overflow Question 76939350

- Question ID: 76939350
- Title: How to change HTML before confirm-prompt?
- URL: https://stackoverflow.com/questions/76939350/how-to-change-html-before-confirm-prompt
- Question author: jaheraho
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

My goal with vue.js is to change the HTML before a confirm-prompt appears.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    new Vue({
      el: "#vueexample",
      data: { userIsDeciding: false },
      methods: {
        colorFunction: function () {
          this.userIsDeciding = true;
          if (confirm("please confirm")) {
            //some stuff
          }
          this.userIsDeciding = false;
        },
      },
    });

<!-- language: lang-html -->

    <script src='https://cdn.jsdelivr.net/npm/vue/dist/vue.min.js'></script>

    <div id="vueexample">
      <button @click="colorFunction()">Click me!</button>
      <p v-if="userIsDeciding" style="background-color: yellow">
        The user has to decide.
      </p>
    </div>


<!-- end snippet -->

[(Here is the fiddle.)][1]

**The problem**: `p-tag` isn't shown before the confirm-prompt.

**My question**: How can I make `p-tag` shown before the confirm-prompt?

Any help is appreciated ❤️

  [1]: https://jsfiddle.net/9pa7b4gz/
