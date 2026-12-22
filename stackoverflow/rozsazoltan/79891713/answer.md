# Stack Overflow Question 79891713 — Answers

- Question ID: 79891713
- Question title: New TailwindCSS v4 utilities are not working in v4.1, even though the documentation lists them
- Question URL: https://stackoverflow.com/questions/79891713/new-tailwindcss-v4-utilities-are-not-working-in-v4-1-even-though-the-documentat
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79891714
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79891713/new-tailwindcss-v4-utilities-are-not-working-in-v4-1-even-though-the-documentat/79891714#79891714
- Question author: rozsazoltan

### Answer Markdown

These listed utilities all belong to block and inline type properties. They were absent in TailwindCSS for a long time, as they only appeared with the newer Baseline around 2020. Since TailwindCSS v4 targets Baseline 2023, and you can see these lists in the documentation, it's reasonable to assume they are available throughout v4. However, they were only introduced in v4.2. So you need at least v4.2 to access these new utilities.

References:
* [`tailwindlabs/tailwidncss` PR #19601 - Add logical block-start/block-end border, margin, and padding utilities](https://github.com/tailwindlabs/tailwindcss/pull/19601)
* [`tailwindlabs/tailwidncss` PR #19612 - Add logical sizing utilities (inline-size`, `block-size`)](https://github.com/tailwindlabs/tailwindcss/pull/19612)
* [`tailwindlabs/tailwidncss` PR #19613 - Add logical inset utilities (`inset-s`, `inset-e`, `inset-bs`, `inset-be`)](https://github.com/tailwindlabs/tailwindcss/pull/19613)
* [`tailwindlabs/tailwidncss` PR #19623 - Add `font-features-*` utility for `font-feature-settings`](https://github.com/tailwindlabs/tailwindcss/pull/19623)
* [`tailwindlabs/tailwindcss.com` PR #2445 - Update docs with new 4.2 utilities](https://github.com/tailwindlabs/tailwindcss.com/pull/2445)

Note: It's worth noting that [PR #19613](https://github.com/tailwindlabs/tailwindcss/pull/19613) also introduces a breaking change, because previously, starting from v4.0, the `start-*` and `end-*` utilities were available for the `inset-inline-start` and `inset-inline-end` properties; these have been replaced with the `inset-s-*` and `inset-e-*` utilities which is more consistent.
