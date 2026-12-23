# Vue components and patterns

Use this guide for single-file components, props, events, `v-model`, slots, provide/inject, async components and component performance.

## Single-file components

- Use `<script setup lang="ts">` for new components. It gives concise typed props/emits and compiler-optimized bindings.
- Keep the template declarative; move complex expressions into computed values or helper functions.
- Use `defineProps<Props>()` and `defineEmits<{ change: [value: string] }>()` type-only declarations. Do not mix runtime and type declarations for the same prop.
- Use `withDefaults` or reactive props destructure defaults where appropriate. Do not mutate props.
- Use scoped styles by default (`<style scoped>`); global styles belong in a documented layout/base file.

```vue
<script setup lang="ts">
interface Props {
  title: string
  count?: number
}
const props = withDefaults(defineProps<Props>(), { count: 0 })
const emit = defineEmits<{ confirm: [id: number]; cancel: [] }>()
</script>

<template>
  <button type="button" @click="emit('confirm', props.count)">{{ props.title }}</button>
</template>
```

## Component contracts

- **Props down**: pass data explicitly; keep props minimal and serializable. Use `defineModel<Type>()` for simple `v-model` or `modelValue` + `update:modelValue` for explicit control.
- **Events up**: emit named events after user actions; let the parent decide what state changes. Do not mutate parent objects to propagate changes.
- **Slots for composition**: use default/named slots for layout variation; scoped slots when the child owns data the parent needs to render. Keep fallback content meaningful.
- **Provide/inject for dependencies**: use for cross-cutting theme, i18n, container or store-like services when props would tunnel through many levels. Use `InjectionKey<T>` and provide a default or fail clearly if missing.
- **Async components**: use `defineAsyncComponent` for optional widgets inside a view. For [route components](https://router.vuejs.org/guide/advanced/lazy-loading.html), pass a loader directly, e.g. `component: () => import('./BoardView.vue')`. Check a cold direct visit and a failed chunk load.

```ts
import type { InjectionKey, Ref } from 'vue'

export interface ToastService {
  readonly items: Ref<string[]>
  notify(message: string): void
}

export const toastKey: InjectionKey<ToastService> = Symbol('toast')
```

## v-model and forms

- Prefer `v-model` on one clear input per component. For multiple fields, use explicit props/events rather than overloading a giant object unless the form is cohesive.
- Handle modifiers explicitly; do not assume the parent wants trimming/lazy sync unless designed.
- Use `<form @submit.prevent="...">` and native validation/accessibility attributes. Keep validation messages associated with inputs.
- Handle loading/disabled states during async submission and prevent duplicate submissions.

## Accessibility and UI state

- Prefer native buttons, links, inputs and labels; add ARIA only when semantics need it.
- Preserve keyboard focus on dialogs, drawers and inline edits; return focus after close.
- Use `v-if` for true mount/unmount and `v-show` for frequent toggles; ensure hidden controls are not focusable.
- Keep route/page titles and headings meaningful; don't encode status in color alone.

## Performance patterns

- Lazy-load route-level views and heavy optional widgets; keep critical content in the initial chunk.
- Use `shallowRef` for large immutable payloads; avoid `deep: true` on large lists.
- Keep keys and [props stable](https://vuejs.org/guide/best-practices/performance.html). For a selected row, pass `:active="row.id === selectedId"` rather than passing the changing `selectedId` to every child. Profile a selection change: only the old and new rows should need the changed prop.
- `v-once` for genuinely static subtrees; `v-memo="[...]"` only when profiler evidence shows repeated expensive subtree updates and all dependencies are included.
- Avoid anonymous inline handlers creating unnecessary closures in hot lists only after measuring; clarity first.
- Keep global state narrow; Pinia selectors/computed should avoid subscribing components to unrelated state.

## Security

- Never use `v-html` with user-generated or remote HTML. If rich text is required, sanitize with a maintained sanitizer and render through a dedicated component.
- Never pass untrusted strings to Vue's `template` option/runtime compiler or `innerHTML`-style APIs.
- Use `rel="noopener noreferrer"` on external links opened in new tabs; validate URL schemes before binding `href`/`src`.
- Do not put secrets in `import.meta.env` values exposed to the client; all Vite client env vars are public.
- Escape interpolations (default `{{ }}`); do not bypass with raw HTML.

## Review checklist

- [ ] Props/emits are typed and minimal; parent-owned state stays in the parent.
- [ ] Slots/provide-inject are used for composition, not to hide global singleton state.
- [ ] Async components have loading/error handling and do not break SSR/hydration.
- [ ] Forms and interactive widgets are keyboard accessible and submit-safe.
- [ ] No unsafe HTML/template injection; route-level code splitting is present.
