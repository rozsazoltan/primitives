# Stack Overflow Question 79502923 — Answers

- Question ID: 79502923
- Question title: How to disable changing the value of <InputNumber> component using up, down, etc. arrows?
- Question URL: https://stackoverflow.com/questions/79502923/how-to-disable-changing-the-value-of-inputnumber-component-using-up-down-etc
- Question author: DZN
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79503014
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79502923/how-to-disable-changing-the-value-of-inputnumber-component-using-up-down-etc/79503014#79503014
- Question author: DZN

### Answer Markdown

Although [@KrysztofKrzeszewski pointed out the answer](https://stackoverflow.com/revisions/79502992/1), unfortunately, it is not possible to influence the behavior externally, but we have the option to override it. However, this does not mean that we cannot use the original functionality (@KrysztofKrzeszewski created a duplication in the answer, which doesn't follow updates).

Before overriding, create a backup of the original function, then call it after your own logic, like this:

* [PrimeVue Playground (stackblitz.com)](https://stackblitz.com/edit/achsdydn-vzktftz3?file=src%2FApp.vue)

```js
import { ref, onMounted } from 'vue';

const value = ref(50);

const myInputNumber = ref(null);
onMounted(() => {
  const originalOnKeyDown = myInputNumber.value.onInputKeyDown;
  myInputNumber.value.onInputKeyDown = (e) => {
    if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      return;
    }

    originalOnKeyDown(e);
  };
});
```

```html
<InputNumber
  ref="myInputNumber"
  inputId="minmax"
  v-model="value"
  :min="0"
  :max="100"
/>
```

### Update

My answer inspired @KrzysztofKrzeszewski, so now their answer is complete: [Revision #3](https://stackoverflow.com/a/79502992/15167500)

> Use the `bind()` function to correctly define the `this`.

My solution was complemented with a very correct this fix by @Krzysztof, which ensures that the original function will always run with its own `this`. I will also add the updated answer with some documentation and explanation.

* [`Function.prototype.bind()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind) - MDN Docs
* [Why use bind() when I can just copy another method by reference?](https://stackoverflow.com/a/38214270/15167500) - StackOverflow

> The `bind()` method of `Function` instances creates a new function that, when called, calls `this` function with its this keyword set to the provided value, and a given sequence of arguments preceding any provided when the new function is called.

So the completed answer:

* [PrimeVue Playground (stackblitz.com)](https://stackblitz.com/edit/achsdydn-nt4m5fy1?file=src%2FApp.vue)

```js
import { ref, onMounted } from 'vue';

const value = ref(50);

const myInputNumber = ref(null);
onMounted(() => {
  const originalOnKeyDown = myInputNumber.value.onInputKeyDown.bind(myInputNumber.value);
  myInputNumber.value.onInputKeyDown = (e) => {
    if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      return;
    }

    originalOnKeyDown(e);
  };
});
```

```html
<InputNumber
  ref="myInputNumber"
  inputId="minmax"
  v-model="value"
  :min="0"
  :max="100"
/>
```
