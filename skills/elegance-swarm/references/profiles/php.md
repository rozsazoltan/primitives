# PHP profile

## Check hints

Use the project's existing Composer scripts or tools: `composer validate`, PHPUnit, PHPStan/Psalm, and `php -l` on changed files. Do not install tools or packages.

## Inspect

- Dead private methods, duplicated local helpers with identical behavior, unused imports that the language/tooling can verify, and comments that only restate trivial code.
- Redundant docblocks when native types already express the same thing; keep docblocks carrying types, generics, framework magic, reflection, attributes or public API documentation.
- Local complexity that can be simplified without changing public behavior or framework lifecycle hooks.

## Protect

- Public methods, interfaces, traits, attributes, magic methods, hooks and framework conventions: never auto-rename or change signatures.
- Preserve type declarations, validation, sanitization, escaping, authorization and comments explaining framework quirks or upstream bugs.
- `composer.json` belongs to `deps-php`; `composer.lock`, generated proxies and vendored code are never touched.
- Tests are preserved unless a duplicate is explicitly proven and confirmed.
