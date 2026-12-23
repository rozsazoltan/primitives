# Stack Overflow Question 78571078

- Question ID: 78571078
- Title: Vue: Access v-slot variables from JS
- URL: https://stackoverflow.com/questions/78571078/vue-access-v-slot-variables-from-js
- Question author: Nicola Carminati
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Is it possible to read values of the `v-slot` of a component in the script?

Example template:

```lang-html
<cron-core v-model="value" :periods="periods" :format="format" v-slot="{fields, period, error}">
  {{period}}
  <div v-for="field in fields" :key="field.id">
    {{field.id}}....
  </div>
  <div>error: {{error}}</div>
</cron-core>
```

I'm trying to read the `fields` value without success. I cannot directly edit the sub-component, because is a predefined component.
