# Vue component and browser tests

Use this guide when mounting Vue components or deciding between node, DOM simulation and a real browser. Official references: [Vue Testing](https://vuejs.org/guide/scaling-up/testing), [Vue Test Utils Guide](https://test-utils.vuejs.org/guide/), [Crash Course](https://test-utils.vuejs.org/guide/essentials/a-crash-course.html), [Async Behavior](https://test-utils.vuejs.org/guide/advanced/async-suspense.html), [Vitest Component Testing](https://vitest.dev/guide/browser/component-testing), [Browser Mode](https://vitest.dev/guide/browser/), [vitest-browser-vue](https://vitest.dev/api/browser/vue), and [Playwright provider](https://vitest.dev/config/browser/playwright).

## Pick the boundary before writing the test

| Goal | Tool and environment |
| --- | --- |
| Composable or pure UI helper logic | Vitest `node` project, unless it needs a component instance or DOM |
| Props, emitted events, slots, form input, conditional rendering | Vue Test Utils with `jsdom` or `happy-dom` |
| CSS visibility, layout-adjacent behavior, real focus, keyboard, cross-browser APIs or user events | Vitest Browser Mode with a real browser provider |
| Full application flow across routes, server and storage | End-to-end runner such as Playwright; Vitest browser mode is not a drop-in E2E replacement |

Vue recommends Vitest for Vite-based applications. Its [testing guide](https://vuejs.org/guide/scaling-up/testing) also advises testing public component behavior, not private state or methods, and not relying only on HTML snapshots for correctness.

## Vue Test Utils in a DOM-simulation project

- Mount the component's public interface with `mount`; use `shallowMount` or stubs only to isolate an unrelated child, not by default.
- Pass `props`, slots and global plugins explicitly. Use stable `data-test` selectors or accessible labels rather than CSS classes and internal component names when possible.
- Vue updates the DOM asynchronously. `await` methods that change or trigger the DOM, including `trigger`, `setValue` and `setProps`; otherwise assertions can run before Vue renders the update.
- Use `flushPromises` from `@vue/test-utils` when a component awaits a non-Vue promise that `nextTick` cannot track. Bound the awaited work with a mocked or injected dependency.
- Assert emitted events with `wrapper.emitted('event')` and check their arguments, or assert the rendered result of the interaction. Prefer the user-visible result when it is the real contract.
- Do not assert component private state or call private methods. Extract complex logic into a composable or pure function and unit-test that separately.

```ts
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import StatusCard from '../../src/StatusCard.vue'

test('retry emits only when the card is in the error state', async () => {
  const wrapper = mount(StatusCard, {
    props: { title: 'Deploy', state: 'error' },
  })

  await wrapper.get('button').trigger('click')

  expect(wrapper.emitted('retry')).toHaveLength(1)
})
```

- Run these tests with `environment: 'jsdom'` or `'happy-dom'` and keep the Vue plugin in the Vite config. `@vue/test-utils` 2.x requires Vue 3.
- DOM simulators do not prove CSS layout, real scrolling, some focus and keyboard behavior, media queries or browser-specific APIs. If those are the change, move the assertion to browser mode or E2E.
- Clean up timers, listeners, mocked globals and pending promises; unmount only where unmount behavior matters. Vue Test Utils appends to a detached container by default, so most tests do not need manual DOM removal.

## Browser Mode with Vue

Install the matching browser provider and Vue integration in the project, then configure a browser instance. The configuration below reflects the current documentation structure; verify exact package versions against the installed Vitest release and provision browser binaries in CI.

```ts
// vitest.config.ts (browser project)
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  plugins: [vue()],
  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      headless: true,
    },
  },
})
```

- Vitest 5 uses a top-level `api` option for the browser server; `browser.api` is deprecated and ignored. The default browser port is `23315`.
- `vitest-browser-vue` renders with `const screen = await render(Component, options)`. In Vitest 5 `render` is async; `rerender` and `unmount` are also async.
- Interact through locators and user events such as `screen.getByRole('button', { name: 'Retry' }).click()`. Assert with retrying browser matchers such as `await expect.element(screen.getByText('Ready')).toBeVisible()`.
- `render` returns an object commonly assigned to `screen`; it includes locators plus `locator`, `container`, `baseElement`, `emitted`, `rerender` and `unmount`. Use locators rather than `container.querySelector`, and prefer visible behavior over emitted implementation details where possible.
- `render` registers cleanup between tests; use the `vitest-browser-vue/pure` entry point only when the test manages cleanup itself.
- Browser mode uses native ESM namespaces, so `vi.spyOn(namespace, 'export')` fails. Use `vi.mock('./module.js', { spy: true })` or a factory mock instead.
- Vitest is not a complete E2E runner. Keep a standalone E2E suite for production builds, real server/database wiring and multi-page flows.
- Browser startup and browser binaries are environment-dependent. Do not download browsers or change CI infrastructure without approval; report when browser checks were not run.

## Browser assertion guidance

- Prefer accessible roles, labels and visible text over CSS selectors. Assert what the user sees or can do: text, visibility, enabled state, focus or emitted change.
- Use `expect.element(locator)` for DOM assertions that should retry. It advances fake timers while retrying; use explicit timeouts only for a known slow step.
- Use visual snapshots (`toMatchScreenshot`) or ARIA snapshots only for stable, intentional outputs and review baseline images in code review. Do not use snapshots as the only proof of behavior.
- Test error, empty, loading and disabled states at the component boundary. Mock network dependencies with injected clients or MSW; never call a production API from a component test.
- When a browser test is flaky, check selector strictness, animation timing, viewport, network mocking, fake timers and parallel isolation before adding retries.
