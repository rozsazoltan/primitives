# Stack Overflow Question 79609843 — Answers

- Question ID: 79609843
- Question title: Convert Laravel routes with params in a vue template component
- Question URL: https://stackoverflow.com/questions/79609843/convert-laravel-routes-with-params-in-a-vue-template-component
- Question author: paul kendal23
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79610337
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79609843/convert-laravel-routes-with-params-in-a-vue-template-component/79610337#79610337
- Question author: paul kendal23

### Answer Markdown

## Ziggy

As [another answer (Rooneyl) mentions](https://stackoverflow.com/a/79610075/15167500), Ziggy is a well-established bridge between Laravel routes and Vue.

* [`tighten/ziggy`](https://github.com/tighten/ziggy) - GitHub

I'd like to expand this with a more complex example specifically tailored to the template mentioned in the question:

```none
composer require tightenco/ziggy
```
```none
npm install ziggy-js
```

#### A.) Install with using `@routes` in Blade

Now add `@routes` to your Blade.

Option A solution injects the routes from the server into the response. It may not comply with all security policies, so I'm also leaving Option B below - where only the command converts the current route state into a JSON array, which you can then use to create your own function.

#### B.) Install without `@routes` (using JSON)

```none
php artisan ziggy:generate resources/js/ziggy.js
```

Now you need to generate `resources/js/ziggy.js`, add it to your route setup, and declare your own route in `resources/js/utils.js`.

```js
import { route as ZiggyRoute } from 'ziggy-js'
import { Ziggy } from './ziggy'

export function route(name?, params?, absolute?, config?) {
  return ZiggyRoute(name, params, absolute, config ?? Ziggy)
}
```

Or with TypeScript in `resources/js/utils.ts`:
```js
import { route as ZiggyRoute } from 'ziggy-js'
import type { Config, RouteName, RouteParams, Router } from 'ziggy-js'
import { Ziggy } from './ziggy'

export function route(): Router;
export function route<T extends RouteName>(name: T, params?: RouteParams<T>, absolute?: boolean, config?: Config): string;
export function route<T extends RouteName>(name?: T, params?: RouteParams<T>, absolute?: boolean, config?: Config): Router;
export function route<T extends RouteName>(
  name?: T,
  params?: RouteParams<T> | undefined,
  absolute?: boolean,
  config?: Config
) {
  if (typeof name === 'undefined' && typeof params === 'undefined') {
    return ZiggyRoute(undefined, undefined, absolute, config ?? Ziggy as Config) as unknown as Router
  }

  return ZiggyRoute(name, params, absolute, config ?? Ziggy as Config) as string
}
```

#### Use Ziggy in Component

**Component.vue**
```html
<template>
  <a
    class="no-underline hover:underline text-black"
    :href="profileUrl"
  >
    {{ shortName }}
  </a>
</template>

<script setup>
// Option A.)
import route from 'ziggy-js'

// Option B.)
import route from './utils'

import { computed } from 'vue'

const props = defineProps({
  shortName: String,
  data: Object,
})

const profileUrl = computed(() =>
  route('display.profile.index', { id: props.data.member_id })
)
</script>
```

## Laravel Wayfinder

However, the Laravel team has recently started developing a different package that also includes this functionality but takes a different approach.

You can use Wayfinder.

* [`laravel/wayfinder`](https://github.com/laravel/wayfinder) - GitHub

It's still far from being as stable as Ziggy, but I believe it could become a viable solution to the problem within a certain amount of time.

That said, Ziggy remains a fantastic and essential package for passing routes.

```none
composer require laravel/wayfinder
```

```none
npm i -D vite-plugin-run
```

**vite.config.js**
```js
import { run } from "vite-plugin-run";

export default defineConfig({
  plugins: [
    // ...
    run([
      {
        name: "wayfinder",
        run: ["php", "artisan", "wayfinder:generate"],
        pattern: ["routes/**/*.php", "app/**/Http/**/*.php"],
      },
    ]),
  ],
});
```

* [`php artisan wayfinder:generate` and custom path](https://github.com/laravel/wayfinder?tab=readme-ov-file#generating-typescript-definitions) - Laravel Wayfinder Readme

**Component.vue**
```html
<template>
  <a
    class="no-underline hover:underline text-black"
    :href="profileUrl"
  >
    {{ shortName }}
  </a>
</template>

<script setup>
// route function for "display.profile.index"
import { index as displayProfileIndex } from '@/routes/display/profile'
import { computed } from 'vue'

const props = defineProps({
  shortName: String,
  data: Object,
})

const profileUrl = computed(() =>
  displayProfileIndex.url({ id: props.data.member_id })
)
</script>
```
