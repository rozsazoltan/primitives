# Stack Overflow Question 76792127

- Question ID: 76792127
- Title: Creating a Fortune Wheel with Decelerating Spin
- URL: https://stackoverflow.com/questions/76792127/creating-a-fortune-wheel-with-decelerating-spin
- Question author: HJH
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am making a wheel of fortune or roulette. Everything works well, just the spinning part, I want the spin to slow down near the end of the spin. Where should I change or add in my script?

```js
let index = Math.floor(Math.random() * this.max)
let rotations = 360 * ((Math.ceil(Math.random() * 10)) + 20) + ((index - 1) / this.max * 360) + (Math.floor(Math.random() * (360/this.max)))
// let rotations = ((index - 1) / this.max * 360)
let seconds = 2 + Math.ceil(Math.random() * 2)
console.log(rotations)
console.log(index)
console.log(this.prizes[index])
const randomAnswer = this.prizes[index]
```

How to slow down rotation when the rotation at the end, like a wheel of fortune?
