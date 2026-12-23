# Stack Overflow Question 76481570 — Answers

- Question ID: 76481570
- Question title: How to lower space between label and field for Vuetify input controls?
- Question URL: https://stackoverflow.com/questions/76481570/how-to-lower-space-between-label-and-field-for-vuetify-input-controls
- Question author: baitendbidz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76505324
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76481570/how-to-lower-space-between-label-and-field-for-vuetify-input-controls/76505324#76505324
- Question author: baitendbidz

### Answer Markdown

The label is shifted on the Y-axis. When encountering such an issue, always use browser developer tools to identify the element whose position you don't understand, to find out "why it is there." Look for irrelevant settings and modifications that, when adjusted, will yield the desired result.

Factors influencing element position:
- generally `position`, with `top`, `bottom`, `left`, `right` (position changes relative to another element)
- `margin`, `padding`, `border` (developer tools indicate these)
- less frequently, transformations (`translateX()`, `translateY()`, `translateZ()`)

### Solution (label transform too high)

```css
.v-field--variant-plain .v-label.v-field-label--floating {
  transform: translate(0px);
}
```

[Vuetify Playground](https://play.vuetifyjs.com/#eNqlUttu2zAM/RVBTw0QWeu6Jy8bus8Y6j4oNtNo1Q0S7TUr8u+jZHtz3Qwr0CdJh+Q51CHvnvm3EKqhB17zHYINRiF8bRxju0GoEMq1PFrvUGkHcYIKiPCE4qDBdDPImFF7MF8aXk724CGxI0Ro+N+UQUWtHFIS6Wm3DHXgksYThVpvg2pxGTzqDkQH1IdJlKF69Mtw642PmTRqq+LpRciolEvsSVwvces7MGJQpgeKJm+B5T9dalvOXsi1GRkZvdrJhYf0THgywFLrA3Qlte4AwlU1CO1Cj5vtC6wYucKKi0K0RrePam9gw57HNg7Ugkj6F9Ts+mN4+pzRcxZdF8/E4+ti/Yd/1I91ZE8ZlyjDYpd5hTgYr1C7hz8KGJVLBx9tPV6zLd+vSGszi+1kMYic4VuubfARhVWh+pG8o4UsPM0USA2vZ+aG08bmd8OPiCHVUradozIaph5i5QClC1beUpqMvUNtaW+8vb2pbqpPstMJl3AFyYp99D8TRCJpeBnBJIP6QJv0X6kpc6kwQdmflCVeUUvSGyCKCK6jVYtv/dGqbKm5Cr362WT8mfw22j2mldVtKjbfzU2+68uFLDPdZ8HzlpdEUh7P+9+/AHiC)

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/QFIDm.png
