# PowerShell profile

## Check hints

Use existing PSScriptAnalyzer and Pester/PowerShell test commands when available; skip if the host lacks them and never install modules.

## Inspect

- Dead private functions, duplicated local helper code with identical behavior and stale comments.
- Local simplifications that preserve error handling, parameter binding, pipeline behavior and Windows path semantics.

## Protect

- Preserve parameter validation, `CmdletBinding`, `ShouldProcess`, approved verbs for exported commands, execution policy notes, credentials and secrets handling.
- Keep comments explaining Windows-specific behavior, quoting, encoding, COM/interop or security constraints.
- Never auto-rename exported functions, parameters, aliases or module surface; local renames need confirmation.
- Never remove `-ErrorAction`, `$PSScriptRoot` resolution, cleanup blocks or error handling just to shorten code.
