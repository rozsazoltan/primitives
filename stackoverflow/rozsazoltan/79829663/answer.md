# Stack Overflow Question 79829663 — Answers

- Question ID: 79829663
- Question title: OKLCH colors are converted to LAB colors when I start using Rolldown-Vite instead of Vite
- Question URL: https://stackoverflow.com/questions/79829663/oklch-colors-are-converted-to-lab-colors-when-i-start-using-rolldown-vite-instea
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79829664
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79829663/oklch-colors-are-converted-to-lab-colors-when-i-start-using-rolldown-vite-instea/79829664#79829664
- Question author: rozsazoltan

### Answer Markdown

TailwindCSS v4 uses LightningCSS under the hood. However, TailwindCSS provides LightningCSS with the correct target information so that it does not make compatibility modifications like the ones mentioned in the question.

Therefore, you can rule out TailwindCSS and the LightningCSS it runs exclusively in production as the cause.

This leaves Rolldown-Vite. [In Rolldown-Vite, LightningCSS is used instead of PostCSS](https://vite.dev/guide/rolldown#overview-of-major-changes) (in both dev and production modes) to process CSS. Since you did not provide extra targets for your project, it worked with the default targets, which are likely lower than the minimum browser versions required by TailwindCSS v4 (and for using `oklch()`).

```none
Baseline 2023
- Chrome: 111
- Firefox: 128
- Safari: 16.4
```

If you configure the necessary minimum browser versions in Rolldown-Vite under [`css.lightningcss.targets`](https://vite.dev/config/shared-options#css-lightningcss), it will not make your code compatible with older browsers.

```js
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { Features, transform } from 'lightningcss';

export default {
  css: {
    // source: https://github.com/tailwindlabs/tailwindcss/blob/dfc449c9ff2ef2d5ca6615c2874ee71ed67ecbaa/packages/%40tailwindcss-node/src/optimize.ts#L34-L55
    lighningcss: {
      drafts: {
        customMedia: true,
      },
      nonStandard: {
        deepSelectorCombinator: true,
      },
      include: Features.Nesting | Features.MediaQueries,
      exclude: Features.LogicalProperties | Features.DirSelector | Features.LightDark,
      targets: {
        safari: (16 << 16) | (4 << 8),
        ios_saf: (16 << 16) | (4 << 8),
        firefox: 128 << 16,
        chrome: 111 << 16,
      },
      errorRecovery: true,
    },
  },
}
```

References:
* https://caniuse.com/mdn-css_types_color_oklch
* https://tailwindcss.com/docs/compatibility
* https://vite.dev/guide/rolldown#overview-of-major-changes
