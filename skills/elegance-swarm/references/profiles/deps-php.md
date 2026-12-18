# PHP dependency manifest profile

## Scope

Inspects `composer.json` only. `composer.lock` and `vendor/` are excluded and never hand-edited.

## Inspect

- Unused direct `require` / `require-dev` packages with concrete evidence from code/config/framework discovery.
- Duplicate or misleading autoload/scripts/extra entries and obviously stale metadata (not style preference).

## Protect

- Dependency constraints, autoload/autoload-dev, platform config, scripts, extra and conflict/replace sections are `confirm` or `issue`.
- Confirm runtime, framework provider discovery, Composer plugins and CLI usage before calling a package unused; use an issue draft with verification steps when uncertain.
- Never edit `composer.lock`, install/update dependencies or change PHP/extension constraints automatically.
- Preserve scripts/hooks and security-related configuration; removing them requires confirmation.
