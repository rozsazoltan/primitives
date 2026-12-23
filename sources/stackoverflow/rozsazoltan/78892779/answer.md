# Stack Overflow Question 78892779 — Answers

- Question ID: 78892779
- Question title: How to use Vue Vapor mode beta?
- Question URL: https://stackoverflow.com/questions/78892779/how-to-use-vue-vapor-mode-beta
- Question author: MacGregor
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79774494
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78892779/how-to-use-vue-vapor-mode-beta/79774494#79774494
- Question author: MacGregor

### Answer Markdown

In Vue 3.6, built-in support for Vapor mode will be introduced. For now, it's available in alpha. It only works in Single File Components using the Composition API.

* [Changelog: 3.6.0-alpha.1 (2025-07-12) - About Vapor Mode](https://github.com/vuejs/core/blob/minor/CHANGELOG.md#about-vapor-mode)

To enable it, you need to include the `vapor` attribute like this:

```html
<script setup vapor>
// ...
</script>
```

For the `vapor` attribute to work, there are two enablement scenarios.

The first is to use `createVaporApp` instead of `createApp`:

> Inside a Vapor app instance create via `createVaporApp`. Apps created this way avoids pulling in the Virtual DOM runtime code and allows bundle baseline size to be drastically reduced.

```js
import { createVaporApp } from 'vue'
import App from './App.vue'

createVaporApp(App)
  .mount('#app')
```

The second is to integrate the `vaporInteropPlugin`:

> A Vapor app instance can also install `vaporInteropPlugin` to allow vdom components to be used inside, but it will pull in the vdom runtime and offset the benefits of a smaller bundle.

```js
import { createApp, vaporInteropPlugin } from 'vue'
import App from './App.vue'

createApp(App)
  .use(vaporInteropPlugin) // enable vapor interop
  .mount('#app')
```

> ### VDOM Interop Limitations
> 
> When the interop plugin is installed, Vapor and non-Vapor components can be nested inside each other. This currently covers standard props, events, and slots usage, but does not yet account for all possible edge cases. For example, there will most likely still be rough edges when using a VDOM-based component library in Vapor Mode.
> 
> This is expected to improve over time, but in general, we recommend having distinct "regions" in your app where it's one mode or another, **and avoid mixed nesting as much as possible**.

So, for a fully Vapor-mode application, use `createVaporApp` (first scenario), while for partial support just integrate the `vaporInteropPlugin` (second scenario). In the second case, you can still use components without Vapor mode, but it's recommended to avoid mixed nesting.

> ### Feature Compatibility
> By design, Vapor Mode supports a subset of existing Vue features. For the supported subset, we aim to deliver the exact same behavior per API specifications. At the same time, this means there are some features that are explicitly not supported in Vapor Mode:
> * Options API
> * `app.config.globalProperties`
> * `getCurrentInstance()` returns null in Vapor components
> * Implicit instance properties like `$slots` and `$props` are not available in Vapor template expressions
> * `@vue:xxx` per-element lifecycle events
> 
> Custom directives in Vapor also have a different interface:
> ```js
> type VaporDirective = (
>   node: Element | VaporComponentInstance,
>   value?: () => any,
>   argument?: string,
>   modifiers?: DirectiveModifiers,
> ) => (() => void) | void
> ```
> 
> value is a reactive getter that returns the binding value. The user can set up reactive effects using watchEffect (auto released when component unmounts), and can optionally return a cleanup function. Example:
> 
> ```js
> const MyDirective = (el, source) => {
>   watchEffect(() => {
>     el.textContent = source()
>   })
>   return () => console.log('cleanup')
> }
> ```

So this means a definitive break with the use of the Options API that has been carried over since Vue 2.

Some related useful reference:
* [Reactivity in depth: Connection to signals](https://vuejs.org/guide/extras/reactivity-in-depth.html#connection-to-signals)
* [`vuejs/vue-vapor` repository (archived: moved to `core` from v3.6)](https://github.com/vuejs/vue-vapor)
* [Preview of Vue 3.6 & Vapor Mode](https://vueschool.io/articles/news/vn-talk-evan-you-preview-of-vue-3-6-vapor-mode/)
