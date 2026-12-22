# Stack Overflow Question 76939350 — Answers

- Question ID: 76939350
- Question title: How to change HTML before confirm-prompt?
- Question URL: https://stackoverflow.com/questions/76939350/how-to-change-html-before-confirm-prompt
- Question author: jaheraho
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76939475
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76939350/how-to-change-html-before-confirm-prompt/76939475#76939475
- Question author: jaheraho

### Answer Markdown

Many people have dealt with this before, perhaps one of the most relevant answers to this - which is better than `setTimeout(..., 0)` - is a package.

- [`vuejs/vue` issue #9200 - How to wait for a browser re-render?](https://github.com/vuejs/vue/issues/9200#issuecomment-526996911) - GitHub
- [`vue-force-next-tick` package](https://www.npmjs.com/package/vue-force-next-tick) - npmjs.com

Positive feedback has been received regarding the use of the package mentioned here, so I thought I would check out how it works. It's quite simple.

 - [`doubleRequestAnimationFrame()` method](https://github.com/twickstrom/vue-force-next-tick/blob/e7aaf743bc571a871b9d25353be519b1b72a825d/src/index.js#L1) - `vue-force-next-tick\src\index.js`

Actually, the basic concept is embedding the native JavaScript function `requestAnimationFrame()` within itself, which seems to always wait for the rendering to refresh in every case.

The creator of the function named this function `forceNextTick()`, which can be invoked without a callback function.

If there is no callback, it invokes the `doubleRequestAnimationFrame()` as an `new Promise`.

Try out the package, **or take a look at the package-less implementation of the solution it applies**:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    new Vue({
      el: '#vueexample',
      data() { 
        return { userIsDeciding: false }
      },
      methods: {
        colorFunction: function () {             
          this.userIsDeciding = true; 
          
          // SOURCE
          // https://github.com/vuejs/vue/issues/9200#issuecomment-526996911
          // https://github.com/twickstrom/vue-force-next-tick
          // https://github.com/twickstrom/vue-force-next-tick/blob/e7aaf743bc571a871b9d25353be519b1b72a825d/src/index.js#L1
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if(confirm("please confirm")){
                // some stuff
              }   
              this.userIsDeciding = false;
            })
          })
        }
      }
    });

<!-- language: lang-html -->

    <script src='https://cdn.jsdelivr.net/npm/vue/dist/vue.min.js'></script>
    <div id='vueexample'>
      <button @click="colorFunction()">Click me!</button>
      <p v-if="userIsDeciding" style="background-color: yellow;">The user has to decide.</p>
    </div>

<!-- end snippet -->

- [`window.requestAnimationFrame()` method](https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame) - MDN Docs
- [How does double `requestAnimationFrame` work?](https://stackoverflow.com/a/44146560/15167500) - StackOverflow answer
