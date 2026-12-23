# Stack Overflow Question 78994023 — Answers

- Question ID: 78994023
- Question title: Vue3 @update:modelValue NOT working on objects?
- Question URL: https://stackoverflow.com/questions/78994023/vue3-updatemodelvalue-not-working-on-objects
- Question author: igorludi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78994235
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78994023/vue3-updatemodelvalue-not-working-on-objects/78994235#78994235
- Question author: igorludi

### Answer Markdown

As @AlexanderNenashev also noted, `defineModel` is best suited for simpler data types. In my second example, you'll see that `defineModel` practically loses its purpose since I activate a new watcher.

Vue's `v-model` by default (with `deep: false`) cannot deeply observe the properties of an object (the Vue Docs mention, it is too expensive and not cost-effective). If you modify only one of the object's internal properties (like `age`), Vue does not automatically detect this change, which is why the `update:modelValue` event does not get triggered.

> You can, however, force the second case into a deep watcher by explicitly using the `deep` option.
>
> In Vue 3.5+, the `deep` option can also be a number indicating the max traversal depth - i.e. how many levels should Vue traverse an object's nested properties.
> <hr>
>
> > **Use with Caution**
> >
> >Deep watch requires traversing all nested properties in the watched object, and can be expensive when used on large data structures. Use it only when necessary and beware of the performance implications.
> <hr>
>
> Source: [Deep Watchers](https://vuejs.org/guide/essentials/watchers.html#deep-watcherss) - Vue Docs

### Solution # 1

Call manually `update:modelValue` emit.

```js
const model = defineModel()

const emit = defineEmits(['update:modelValue'])

function update() {
  model.value.age++
  emit('update:modelValue', model.value) // call manually
}
```

[Vue Playgound](https://play.vuejs.org/#eNqVU01vm0AQ/SujvUBkFyq57cHCVtrIh0RqG/Xr0q0qAmNnY1jQfmBXFv+9swvGuLEi9WDDzrx9+97O48De13XUWGRzluhMidqARmPrJVdcirKulIEDKFxDC2tVlRAQOBg1bx5FkfetKPYrx+ch7pdVUhvIKivNxyrHAhaOLTy4HoBMS5wDZ3cVcjbtaumGSrPXftVenfOUjuJ7nacGc2IKr2CxhJ4rLVCZMNhVaqunIHHnmEBoCGAyEhA1aWExop7nbt1fEnfevWtfMFjWBZ3iKwBJZ7N55QUsODvxcQbX1iua++YPR0+IsVTOYk+UxGe8bMqMJmNrsYmedCVpCAd3mqMva0F+PtdGkHHO5uSSOq6XFkW1u/M1oyxOj/XsEbPthfqT3rsaZ/cKNarG33TfM6naoOnaq6+fcE/vQ5Mc2ILQLzS/oK4K6zR2sA9W5iR7hPNqb31WhNx806u9QamPppxQh2w9njNKzs0L1k9yZ9Ebv48GSLc4xO5ijEfRoczkuBYS/ejCf9KFpTADYkULHf4Mns02+DVsW1uZOZXQgSiOfRY9+pS0yaQruwPCC4zT8YYriGPI6N6gTKWl55//yGkumv61X9ynCqWBB8rrkF/6KOhSD/2h7itp2yQ+2/pgjSFf11khsi2ludPM2fJWZgpLokziDnM8edj/POS/G1Ru5DSdWfQ2esfav1o8iEg=)

### Solution # 2

Define own `watch` with `deep: true` property. 

Note: _In this case, I wouldn't use `defineModel` in this case anymore, as it would unnecessarily trigger another non-deep watcher._

```js
import { watch } from 'vue'

const model = defineModel()

const emit = defineEmits(['update:modelValue'])

// Watch the model deeply
watch(
  () => model.value,
  (newValue) => {
    emit('update:modelValue', newValue)
  },
  { deep: true }, // This makes the watcher listen to nested changes
)

function update() {
  model.value.age++
}
```

[Vue Playgound](https://play.vuejs.org/#eNqVU1Fv2jAQ/isnv5CqLJnEtgcEqFvFQyttq7Zue1imKU0OcEmcyHaACeW/73wOaSgVUh8g9t3n776zv9uLj1UVbmoUYzExqZaVBYO2rmaxjpUsqlJb2IPGBTSw0GUBAwIPesnrlcyzNhVGvHN8DHG/tFTGQlrWyn4uM8xh6tiCvcsBqKTAMcTitsRYDH0sWVJo9JZ3zcUxT+EoflRZYjEjpuACpjNouZIctQ0G21KvzRAUbh0TSAMDuOwJCDdJXmNIOeZu3N8k8r1z1xywWFQ5VeEIwMS3uXnDAqaxeOKLBVzVrGjMyZ+OnhB9qbGImGgSHfGKobCGGlvIZfhoSkWPsHfVHH1RSerna2UlNR6LMXVJGZdL8rzc3nLM6hqHh3i6wnT9QvzR7FwsFncaDeoN33Sbs4leovXp+fcvuKN1l6QO6pzQZ5Lf0JR57TR62KdaZSS7h2O1N+wVqZb3Zr6zqMyhKSfUIRvGx4Kcc32m9Se5o/Adn6MHpFvsbHfextvEpqsTIz9zF9kqw4VUyK8bPDMgFtJ2iDltTPB7cPL8gz/dsSiCX1zWrrAtkCFW+T+XZEGBt5j3MiO8RdtxCMjJTNr3OrCQ4IXK7HyP91C6Wv7uua6/cgoCCbtf0XQUyRoNq2M1qCGXht4IbElUtMogXSVqicbxdH0tapW6BwIvgdS30noduCG7vHzFlGVy0y7bzV2iUVl4oGnrpo9Gmiyxbwu5GW+aSXR09KG2lqRdpblM1zSLXmMsZjcq1VgQ5STymEPl7vzpiP7doHaGJW+NwvfhB9H8B8HNyZ8=)

### Solution # 3

You have the option to observe not only the object itself but also an internal property. This is more cost-effective than the previous deep observation, especially if, as in the example, only changes to `age` are important to you.

```js
import { watch } from 'vue'

const model = defineModel()

const emit = defineEmits(['update:modelValue'])

// Watch the model.age
watch(
  () => model.value.age,
  () => {
    emit('update:modelValue', model.value);
  },
)

function update() {
  model.value.age++
}
```

[Vue Playground](https://play.vuejs.org/#eNqVU8tu2zAQ/JUFL5JhVyrgtgdXNtIGPiRA26DPQ1UUirS2GUuUQFKyAUP/niUpy6/AQA5+cGd3dpac3bFPVRU0NbIJi1QqeaVBoa6rWSxjwYuqlBp2IHEBLSxkWYBHyd4ReLviedZBQWhPhs+mmE9aCqUhLWuhv5QZ5jA1bP7OYAAiKXACMbsvMWYjF0uWFBq/tad2cMpTGIpfVZZozIjJH8B0Bh1XkqPUvrcp5VqNQODGMAFX4MHwSEDQJHmNAWGWuzVfUehmt1PbgMaiyqmLjQBEbszmjRUwjdmBL2ZwU1tFEwv+NvSUcSw1ZqElisITXjZiWtFgC74MnlQp6BF2ppuhLypO83yrNKfBYzahKQkxWJLn5ebexrSscbSPpytM1y/En9TWxGL2IFGhbOxNd5hO5BK1g+c/vuKW/vcgTVDnlH0F/I6qzGuj0aV9rkVGso/yrNo76xUulj/VfKtRqP1QRqjJbG1+zMg5t1dGP8gdB+9sHT0g3WJvu+s23iQ6XV0Y+cxdZKsMF1ygfV3/zIBYcN1nzOmg/L/exfN7//qyMIQ/tq1eoWtgrGcQq8Z3/nJGdnDvz24fTkwOVoH/QsvRcfngo0une6XfXsyiFqm5VXDlxNzRnnUeDl+xGhlvur/d4SGRKDQ80or0K0N7SO+4O9wAtG0UnpQ+1lqTtJs05+maFshpjNnsTqQSC6KMQpez79zXX+7V/walcRkZYhy8Dz6w9hmK366j)
