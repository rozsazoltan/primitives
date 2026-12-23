# Stack Overflow Question 78441002 — Answers

- Question ID: 78441002
- Question title: Object is possibly 'undefined' in vue3 typescript
- Question URL: https://stackoverflow.com/questions/78441002/object-is-possibly-undefined-in-vue3-typescript
- Question author: user824624
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78441162
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78441002/object-is-possibly-undefined-in-vue3-typescript/78441162#78441162
- Question author: user824624

### Answer Markdown

However [@alexwbt described the problem & solution](https://stackoverflow.com/a/78441104/15167500), **another alternative could be to specify [Setup Stores](https://pinia.vuejs.org/core-concepts/#Setup-Stores)** instead of [Option Stores](https://pinia.vuejs.org/core-concepts/#Option-Stores).

```
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useTenantStore = defineStore('tenant', () => {
  const tenants = ref([]);
  
  const setMyTenants = (payload) => {
    tenants.value = payload;
  }

  return {
    tenants,
    setMyTenants,
  };
});
```
