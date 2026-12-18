# CSS profile

## Check hints

Use the repository's existing Stylelint/build checks if present. Do not add formatters or rewrite generated/minified CSS.

## Inspect

- Duplicated declarations or selectors that are clearly identical in intent and safe under the existing cascade.
- Redundant comments restating obvious declarations; keep comments explaining browser fallbacks, specificity constraints, design tokens, accessibility and upstream bugs.
- Small unused local custom properties or dead declarations when their removal is proven safe by existing checks.

## Protect

- CSS cascade, specificity, ordering, imports, keyframes and media-query order: removing or merging selectors is `confirm` at best and often `never`.
- Preserve fallback declarations (for example `color: black; color: var(--text);`), vendor prefixes, accessibility styles (`prefers-reduced-motion`, focus states) and design-token contracts.
- Source maps, minified files, generated CSS and lockfiles are excluded; never reformat unrelated selectors.
