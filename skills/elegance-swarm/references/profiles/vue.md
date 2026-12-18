# Vue profile

## Check hints

Use existing project checks such as `pnpm test` and `vue-tsc --noEmit`; never install dependencies or tooling.

## Inspect

- Duplicated local logic inside one component, dead local computed values/methods/data, and comments that only restate the template or script.
- Small script/template simplifications that preserve reactivity, props, emits, slots and rendered behavior.

## Protect

- `props`, `emits`, `expose`, `defineModel`, `v-model` contracts, `inheritAttrs`, slots and component public API are never auto-changed.
- Preserve template refs, lifecycle behavior, watcher timing, `nextTick`, keys, accessibility attributes and validation.
- Template comments, style scoping (`scoped`, `:deep`, `:slotted`) and fallthrough behavior are protected; selector/style cleanup is `confirm` at best.
- Keep component tests, snapshots and e2e coverage; do not rename events/props for style.
- Cross-component extraction is a design change: use `issue` unless the duplicate is trivial and explicitly confirmed.
