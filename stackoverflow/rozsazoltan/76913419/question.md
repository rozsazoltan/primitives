# Stack Overflow Question 76913419

- Question ID: 76913419
- Title: How context bind on click in Vue?
- URL: https://stackoverflow.com/questions/76913419/how-context-bind-on-click-in-vue
- Question author: Viktor Bylbas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How context bind on click in Vue?

Html with click function:

    <li v-on:click="itemClick($event, this)"></li>
    
My vue js code:

    var app = new Vue({
        el: '#mainApp',
        methods: {
            itemClick: (event, context) => {
                context.someFunction(); // undefined
                this.someFunction(); // undefined
            }, 
            someFunction: function() {
                // ...
            }
        }
    }

Any ideas?
