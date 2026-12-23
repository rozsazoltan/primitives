# Vue verified sources

For offline apps: [service worker installation](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers), [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) and [storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).

Access date: 2026-12-22. Links were fetched and reviewed while building this skill. Registry versions came from npm metadata on the same date; always inspect the target project's installed versions.

## User-supplied entry points

- Vue guide introduction: https://vuejs.org/guide/introduction.html
- VueUse: https://vueuse.org/ and https://vueuse.org/guide/

## Official Vue 3 documentation

- Guide: https://vuejs.org/guide/
- Ways of using Vue: https://vuejs.org/guide/extras/ways-of-using-vue.html
- Composition API FAQ: https://vuejs.org/guide/extras/composition-api-faq.html
- Reactivity fundamentals: https://vuejs.org/guide/essentials/reactivity-fundamentals.html
- Computed: https://vuejs.org/guide/essentials/computed.html
- Watchers: https://vuejs.org/guide/essentials/watchers.html
- Template refs: https://vuejs.org/guide/essentials/template-refs.html
- Lifecycle: https://vuejs.org/guide/essentials/lifecycle.html
- Components basics: https://vuejs.org/guide/essentials/component-basics.html
- Props: https://vuejs.org/guide/components/props.html
- Events: https://vuejs.org/guide/components/events.html
- v-model: https://vuejs.org/guide/components/v-model.html
- Slots: https://vuejs.org/guide/components/slots.html
- Provide/inject: https://vuejs.org/guide/components/provide-inject.html
- Async components: https://vuejs.org/guide/components/async.html
- Single-file components: https://vuejs.org/guide/scaling-up/sfc.html
- Tooling: https://vuejs.org/guide/scaling-up/tooling.html
- Routing: https://vuejs.org/guide/scaling-up/routing.html
- State management: https://vuejs.org/guide/scaling-up/state-management.html
- Testing: https://vuejs.org/guide/scaling-up/testing.html
- SSR: https://vuejs.org/guide/scaling-up/ssr.html
- Composables: https://vuejs.org/guide/reusability/composables.html
- TypeScript overview: https://vuejs.org/guide/typescript/overview.html
- Style guide: https://vuejs.org/style-guide/
- Performance: https://vuejs.org/guide/best-practices/performance.html
- Security: https://vuejs.org/guide/best-practices/security.html
- Production deployment: https://vuejs.org/guide/best-practices/production-deployment.html
- API reference: https://vuejs.org/api/

## Ecosystem documentation

- [Vue Router lazy loading](https://router.vuejs.org/guide/advanced/lazy-loading.html): route loaders versus async child components.

- [VueUse authoring guidelines](https://vueuse.org/guidelines): shallow data, scope disposal and configurable globals.
- [Watch handle API](https://vuejs.org/api/reactivity-core.html#watch) and [programmatic navigation](https://router.vuejs.org/guide/essentials/navigation.html).

- Vue Router: https://router.vuejs.org/ ; guide https://router.vuejs.org/guide/ ; dynamic matching https://router.vuejs.org/guide/essentials/dynamic-matching.html ; named routes https://router.vuejs.org/guide/essentials/named-routes.html ; navigation guards https://router.vuejs.org/guide/advanced/navigation-guards.html
- Pinia: https://pinia.vuejs.org/ ; getting started https://pinia.vuejs.org/getting-started.html ; core concepts https://pinia.vuejs.org/core-concepts/
- VueUse: https://vueuse.org/guide/ ; core list https://vueuse.org/core/ ; useStorage https://vueuse.org/core/useStorage/ ; useEventListener https://vueuse.org/core/useEventListener/ ; useMediaQuery https://vueuse.org/core/useMediaQuery/ ; useFetch https://vueuse.org/core/useFetch/ ; useDebounceFn https://vueuse.org/core/useDebounceFn/ ; useIntersectionObserver https://vueuse.org/core/useIntersectionObserver/
- Vue Test Utils: https://test-utils.vuejs.org/guide/
- Vite guide: https://vite.dev/guide/ ; build https://vite.dev/guide/build.html ; env/modes https://vite.dev/guide/env-and-mode.html
- Vitest guide: https://vitest.dev/guide/ ; features https://vitest.dev/guide/features.html ; mocking https://vitest.dev/guide/mocking.html ; projects https://vitest.dev/guide/projects.html

## Practitioner and release sources

- Anthony Fu, [Composable Vue](https://antfu.me/posts/composable-vue-vueday-2021): composable lifetimes and SSR boundaries. Check current APIs rather than copying proposal-era snippets.
- Eduardo San Martin Morote, [Top 5 mistakes to avoid when using Pinia](https://masteringpinia.com/blog/top-5-mistakes-to-avoid-when-using-pinia): store context, nullable state, replaceable collections and URL ownership.

- Evan You: https://evanyou.me/
- Vue Point "Announcing Vue 3.5" (Evan You): https://blog.vuejs.org/posts/vue-3-5
- Vue Point 3.4: https://blog.vuejs.org/posts/vue-3-4 ; 3.3: https://blog.vuejs.org/posts/vue-3-3
- Vue 2 EOL: https://blog.vuejs.org/posts/vue-2-eol
- Anthony Fu:
  - https://antfu.me/posts/categorize-deps
  - https://antfu.me/posts/async-sync-in-between
  - https://antfu.me/posts/move-on-to-esm-only
  - https://antfu.me/posts/epoch-semver
  - https://antfu.me/posts/pluggable-extensible-playful-devtools
- Josh Goldberg on linter architecture: https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-1-architecture/

## Observed version baseline

npm metadata on 2026-12-22: Vue 3.5.48; Vue Router 5.7.6; Pinia 4.1.1 (peer `@vue/devtools-api`); VueUse 15.1.0; Vite 8.4.5; [Vitest 5.1.2](https://registry.npmjs.org/vitest/5.1.2) (Vite `^6.4.0 || ^7.0.0 || ^8.0.0`, Node `^22.12.0 || ^24.0.0 || >=26.0.0`); `@vue/test-utils` 2.6.0; `vue-tsc` 3.4.4. Vue 2 support ended 2023-12-31. These are individual releases, not a tested lockfile.

## Archive note

The repository's Stack Overflow archive under `sources/stackoverflow/rozsazoltan/` is user-contributed material. See [cases.md](cases.md) for the Vue-tagged selection and archive lookup instructions.
