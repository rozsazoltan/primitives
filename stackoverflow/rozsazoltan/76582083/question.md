# Stack Overflow Question 76582083

- Question ID: 76582083
- Title: Vue.js iterate complex object by data key
- URL: https://stackoverflow.com/questions/76582083/vue-js-iterate-complex-object-by-data-key
- Question author: user2239318
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Vue.js 3 to build a simple article configurator.

Let's define a complex object:
```js
const article = reactive({
  code: 'code',
  specs: {
    type: { text: 'description type', value:'mytype'} ,
    prop1: { text: 'description prop1', value: 'myprop1' },        
    prop2: { text: 'description prop1', value: 'myprop1' },                
  },
  dimensions: { base: 10, height: 20}
})
```

Let's see every article.spec:
```html
<li v-for="(value, propertyName, index) in article.specs">
  {{ propertyName }}:  {{ value }} ({{ index }})
</li>
```

Result:
> ```json
> type: { "text": "description type", "value": "mytype" } (0)
> prop1: { "text": "description prop1", "value": "myprop1" } (1)
> prop2: { "text": "description prop1", "value": "myprop1" } (2)
> ```

But how do I extract property "value" only to get.

```json
type: description type
prop1: description prop1
prop2: description prop1
```

I'v tried with:
```html
{{ propertyName }}:  {{ value[text] }}  ({{ index }})
```

But result in empty values:

> ```json
> type: (0)
> prop1: (1)
> prop2: (2)
> ```
