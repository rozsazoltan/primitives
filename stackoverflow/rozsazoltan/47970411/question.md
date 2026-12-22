# Stack Overflow Question 47970411

- Question ID: 47970411
- Title: Reload routes not working with Vue Router
- URL: https://stackoverflow.com/questions/47970411/reload-routes-not-working-with-vue-router
- Question author: BeeLee
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I just finished to build my portfolio on Vue.js 2 and went live.
I have three views. When I reload the home view it's ok but on the two other ones I have several error messages.

> Error parsing a meta element's content: ';' is not a valid key-value pair separator. Please use ',' instead.
> Work:30 A parser-blocking, cross site (i.e. different eTLD+1) script,
> No 'Access-Control-Allow-Origin' header is present on the requested resource. Origin 'http://website.com' is therefore not allowed access. The response had HTTP status code 403. 

It's the first time for me to go live with a single page webapp architecture. Any idea to fix this please?

Here is the router file:

```js
import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '@/views/Home'
import Work from '@/views/Work'
import About from '@/views/About'

Vue.use(VueRouter)

export default new VueRouter({
  mode: 'history',
  routes: [
    { path: '/', component: Home },
    { path: '/Work', component: Work },
    { path: '/About', component: About }
  ]
})
```
