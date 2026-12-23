# Stack Overflow Question 79756188 — Answers

- Question ID: 79756188
- Question title: In `test.projects`, each subfolder is a project, but the parent folder is also treated as one, so tests run twice
- Question URL: https://stackoverflow.com/questions/79756188/in-test-projects-each-subfolder-is-a-project-but-the-parent-folder-is-also-t
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79757382
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79756188/in-test-projects-each-subfolder-is-a-project-but-the-parent-folder-is-also-t/79757382#79757382
- Question author: rozsazoltan

### Answer Markdown

So, when a `vitest.config.ts` is present in a folder, it seems logical that the folder itself would automatically be considered a project. For example, if I had `./packages/vitest.config.ts`, then `./packages` would be a project.

If `./packages/vitest.config.ts` does not exist, the phenomenon seems strange. I tested further. I have a `./packages/tsconfig.base.json` file in the folder. I noticed that the presence of any file in `./packages` causes `./packages` to be automatically treated as a project. (I think this behavior is somewhat inconsistent, but after finding a solution, I considered it more of a documentation gap.)

Now, in the root `vitest.config.ts`, in the projects array, you can not only add but also exclude files, so you can block a file:

* [`vitest-dev/vitest` discussion #8535 - comment #1-3](https://github.com/vitest-dev/vitest/discussions/8535#discussioncomment-14325520)

```js
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      './packages/*',
      '!./packages/tsconfig.base.json',
    ],
  },
})
```

But my final (**recommended**) solution is much more universal, and I think it should be the standard (after all, who would think of a `./packages` folder as a specific project?). I want every folder in `./packages`, but I exclude all files in `./packages` with the following:

* [`vitest-dev/vitest` discussion #8535 - comment #1-4](https://github.com/vitest-dev/vitest/discussions/8535#discussioncomment-14325528)

```js
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      './packages/*',
      '!./packages/*.*',
    ],
  },
})
```

## Answer 2 of 2

- Answer ID: 79756530
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79756188/in-test-projects-each-subfolder-is-a-project-but-the-parent-folder-is-also-t/79756530#79756530
- Question author: rozsazoltan

### Answer Markdown

I'm not sure how correct this solution is, but I'll share what I came up with. If I read the paths of the subfolders in the packages folder myself and build the projects array myself, I get the expected result, so I don't have to maintain `vitest.config.ts` manually.

```js
import { defineConfig } from 'vitest/config'
import fs from 'fs'
import path from 'path'

const packagesDir = path.resolve(__dirname, 'packages')

const projects = fs.readdirSync(packagesDir, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .map(dirent => path.join(packagesDir, dirent.name))

export default defineConfig({
  test: {
    projects,
  },
})
```

>  ✓  **@my-first-package**  src/utils/segment.test.ts (12 tests) 4ms<br>
>  ✓  **@my-first-package**  src/index.test.ts (2 tests) 44ms

I don't think this fully answers the question, and perhaps `./packages/*` doesn't work as expected. I think that if I want to treat `./packages` itself as a project, I would need to declare it separately in the array: `['./packages', './packages/*']`. In other words, I think this array would be consistent, but in Vitest 3.2.4, the same behavior is triggered on its own by `['./packages/*']`, which makes it impossible to exclude `./packages`.
