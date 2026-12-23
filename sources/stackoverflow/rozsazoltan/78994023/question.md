# Stack Overflow Question 78994023

- Question ID: 78994023
- Title: Vue3 @update:modelValue NOT working on objects?
- URL: https://stackoverflow.com/questions/78994023/vue3-updatemodelvalue-not-working-on-objects
- Question author: igorludi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

This is basic stuff, I'm missing something obvious.
I have reproduced the basic v-model example from the docs:
https://vuejs.org/guide/components/v-model.html#basic-usage
and it is working fine. I have added the: `@update:modelValue="modelUpdated"` handler and it works: the child component detects a change and emits the update event and everything is fine:

[Vue.js Playground](https://play.vuejs.org/#eNqFUstu2zAQ/JUFL3JgVyrQnlzZSBvkkAJtg75OvCjSymFMUQQfsgFD/94l6cgqECQ3cmc4O8udE/usdT54ZGtW2toI7cCi83rLleh0bxycwGALI7Sm7yAjajZBN49CNmcgL+ItaGWfuOKq7pV1UPdeuW99gxI2QWjx/uoCdqH+RzeVw4bgxRVstnDiCqCSaNwiO/Rmb1eg8JCEQFjIYDlTzYdKeiTNkauySBOQd7o47LQkZboBlMnq8C623HB2UeAMrn30sI7g3yBIjLk5zgqSKYuZJlsxZ2mMVuzyJ9sr+sDoPEh3WpD/H9oJGpOzdZopYJWU/eFrrDnjcfVcrx+x3r9Qf7LHUOPs3qBFMyBnE+Yqs0OX4Ntf3/FI5wkk914S+xXwJ9pe+uAx0b541ZDtGS+6vYu7Fmr3294eHSr7PFQwGphj5HNGm795ZfSL3Q/5x/iOlka/OMXmhQjOYkL5aLAVCuPSFjFFrVd1aARpf5Sf2C3yUzCWyzeT0YghHs7H+8ogBe2B8jHlhWJHg5zORsaxLGaPHrxzZOG6lqLeU26SF862d6o22JFYWSRO6nd++3+Yxn84AzOq)

But, when I change the example from the primitive value (number) to object the event is no longer emitted!
So, instead of: 
```js
const countModel = ref(0)
```

Now I'm using:
```js
const countModel = ref({
  name: "Joe",
  age: 30
})
```

The object IS changed, but I'm not being notified. Tried watching that object too, did not work:

[Vue.js Playground](https://play.vuejs.org/#eNqFUstu2zAQ/JUFL3JgVyqQnlzZSBvkkABtg75OvCjSymFMkQIfsgFD/54l6dgKECQ3cnd2doacA/vW9/ngkS1ZaWsjegcWne/XXImu18bBAQy2MEJrdAcZQbNT6/pRyObYyIt4C1zZV664qrWyDmrtlfuhG5SwCkSzA1cAqupwCZzdaeRsESrVhgqXn7kaL87DXZj71zeVw4bGZxewWkMkqCQaN8t22mztAhTuAgEICxnMJzvzoZIec+oR68hVWSSP5I4uDrteEjfdAMpkZvgUl644O7NwBlc+qljG5v9ASoipPM4KoimLCSdbMGfJSCs2+ZPVip44ag/UXS/Iwa/eCTLK2TK5Cr1KSr27izVnPMbHiTOPWG/fqD/Zfahxdm/QohleHjT0XGU26FL75s9P3NP51CT1XhL6neZvtFr6oDHBvnvVkOwJLqq9jWkQavPX3uwdKvtiKggNyDHiOaNsXL9j/Sz3Mv8S5+jT6BVPwXojpJOgUEIabIXC+GmzmKPWqzosgvR/lKC4LeLP4ZjPP0xHI4Z4OB7vK4PKwQNl5JQZih+ZORzFjGNZTIYevHMk46qWot5SdpIezta3qjbYEVlZJEzad5x9HajxGccXPzU=)

How do I listen (from the parent) for the changes that the child component did via `v-model`?
