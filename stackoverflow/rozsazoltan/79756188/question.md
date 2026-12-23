# Stack Overflow Question 79756188

- Question ID: 79756188
- Title: In `test.projects`, each subfolder is a project, but the parent folder is also treated as one, so tests run twice
- URL: https://stackoverflow.com/questions/79756188/in-test-projects-each-subfolder-is-a-project-but-the-parent-folder-is-also-t
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to run Vitest tests in a monorepo. I'd like to distinguish between the tests of my different packages when running them, so I used the `test.projects` array in `vitest.config.ts`. To avoid listing every package manually, I used the following setup:
```js
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      './packages/*',
    ],
  },
})
```

However, I noticed that Vitest also treated the packages folder, which contains my packages, as a project, causing my tests to run and appear twice.

>  ✓  **packages**  @my-first-package/src/utils/segment.test.ts (12 tests) 4ms<br>
>  ✓  **@my-first-package**  src/utils/segment.test.ts (12 tests) 4ms<br>
>  ✓  **packages**  @my-first-package/src/index.test.ts (2 tests) 46ms<br>
>  ✓  **@my-first-package**  src/index.test.ts (2 tests) 44ms

**Note**: _The order of the tests is not significant._

When I listed my projects manually without the `*`, it worked correctly.
```js
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      './packages/@my-first-package',
      // ...
    ],
  },
})
```

>  ✓  **@my-first-package**  src/utils/segment.test.ts (12 tests) 4ms<br>
>  ✓  **@my-first-package**  src/index.test.ts (2 tests) 44ms

Is there a way to make `packages/*` work properly?

For better reproducibility, I should mention that in my project, the `./packages` folder directly contains a configuration file that is independent of Vitest and has no effect on the project:
```none
- packages
  - a                    (@my-first-package directory)
    - a.test.ts
  - b                    (@my-second-package directory)
    - b.test.ts
  - tsconfig.base.json   (file)
```
