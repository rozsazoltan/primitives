# After refresh: single-target fixture

Same `vue` target after a narrow refresh. Only routing, state guidance and its bibliography change; other routes and packages stay untouched. Excerpts are illustrative, not fetched evidence.

## Router excerpt

```markdown
| Task | Read first |
| --- | --- |
| Reactivity, watchers, cleanup, composables | [reactivity and composables](references/reactivity-composables.md) |
| Router, Pinia, VueUse, API and offline/cache behavior | [routing and state](references/routing-state-vueuse.md) |
| Runtime, compiler, package or test-tool upgrades | [upgrading](references/upgrading.md) |
```

## Reference excerpt

```markdown
# Routing, shared state and VueUse

- Choose one state owner: component, composable, Pinia store or route.
- Keep fetched server data separate from client UI state and validate imported data at runtime.
- Bound cache size and age; cancel obsolete requests and ignore stale responses.
- Check the linked primary guides for the current API and compatibility before choosing versions.
```

## Bibliography excerpt

```markdown
## Official references

- Vue guide: https://vuejs.org/guide/introduction.html
- Vue Router: https://router.vuejs.org/
- Pinia: https://pinia.vuejs.org/
- VueUse: https://vueuse.org/
```
