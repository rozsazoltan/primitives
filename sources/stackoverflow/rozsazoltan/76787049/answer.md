# Stack Overflow Question 76787049 — Answers

- Question ID: 76787049
- Question title: Rendering object as Dropdown in PrimeVue
- Question URL: https://stackoverflow.com/questions/76787049/rendering-object-as-dropdown-in-primevue
- Question author: nrgyzer
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76793844
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76787049/rendering-object-as-dropdown-in-primevue/76793844#76793844
- Question author: nrgyzer

### Answer Markdown

### Use Array instead of Object

```sh
[Vue warn]: Invalid prop: type check failed for prop "options". Expected Array, got Object
```

The message is clear. You are passing an object instead of an array. You should pass an array.

```js
const objectFromApiResult = respTags.data // {tag1: {version: "1.2.3"}, tag2: {version: "1.2.4"}}
tags.value = Object.keys(objectFromApiResult).map((key) => ({
  value: key,
  label: objectFromApiResult[key].version
})) // [{label: "1.2.3", value: "tag1"}, {label: "1.2.4", value: "tag2"}]
```

With `Object.keys()`, I create an array containing the keys of your object. Then, I manipulate each element using `.map`, and instead of the string-type key name, I insert an object with two properties, label and value.

[`Object.keys()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) - MDN Docs<br>
[`Array.property.map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) - MDN Docs<br>
[Dropdown - `props.options`](https://primevue.org/dropdown/#api.dropdown.props.options) - PrimeVue Docs (required, type `array`)<br>

> **An array of selectitems** to display as the available options.	

<hr>

### How to set the names of the label and value properties

You can specify the column names of the key and value variables in the object present within the array. The column name for the label can be passed using the `props.optionLabel` property, and the corresponding value can be set using the `props.optionValue` property.

```html
<Dropdown v-model="tag" :options="tags" optionLabel="name" optionValue="version" />
```

```js
const objectFromApiResult = respTags.data // {tag1: {version: "1.2.3"}, tag2: {version: "1.2.4"}}
tags.value = Object.keys(objectFromApiResult).map((key) => ({
  version: objectFromApiResult[key].version,
  name: `Version: ${objectFromApiResult[key].version}, TagKey: ${key}`
})) // [{version: "1.2.3", name: "Version: 1.2.3, TagKey: tag1"}, {version: "1.2.4", name: "Version: 1.2.4, TagKey: tag2"}]
```

[Dropdown - `props.optionLabel`](https://primevue.org/dropdown/#api.dropdown.props.optionLabel) - PrimeVue Docs - (optional, type `string`, default: `label`)<br>
[Dropdown - `props.optionValue`](https://primevue.org/dropdown/#api.dropdown.props.optionValue) - PrimeVue Docs - (optional, type `string`, default: `value`)

<hr>

### Extracting the label and value from the same property

So, the label and value can be referenced from a single property as well.

```html
<Dropdown v-model="tag" :options="tags" optionLabel="version" optionValue="version" />
```

```js
const objectFromApiResult = respTags.data // {tag1: {version: "1.2.3"}, tag2: {version: "1.2.4"}}
tags.value = Object.keys(objectFromApiResult).map((key) => ({
  version: objectFromApiResult[key].version,
})) // [{version: "1.2.3"}, {version: "1.2.4"}]
```

### If we want to convert only the values of the object into an array

Although in this case, using the `Object.values` function is more reasonable than `Object.keys`.

```html
<Dropdown v-model="tag" :options="tags" optionLabel="version" optionValue="version" />
```

```js
const objectFromApiResult = respTags.data // {tag1: {version: "1.2.3"}, tag2: {version: "1.2.4"}}
tags.value = Object.values(objectFromApiResult) // [{version: "1.2.3"}, {version: "1.2.4"}]
```

[`Object.values()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) - MDN Docs
