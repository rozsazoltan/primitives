# API client contract

Copy this before implementing an external or remote API client. Replace each prompt with a concrete decision.

## Runtime and trust boundary
- Supported runtimes, module format and allowed origin:
- Request/input schema and runtime validation:
- Server-side authentication and tenant authorization:
- Secret source; confirm no secret reaches browser config or logs:

## Resource and failure policy
- Maximum request/response bytes, items and parse depth:
- Timeout, concurrency, queue and retry budgets:
- Cancellation and stale-response behavior:
- Error categories callers may handle:
- Offline cache scope, maximum age/size and invalidation:

## Verification
- Success, malformed/oversized, denied, timeout, abort and race cases:
- Runtime/type-check, lint, test and build commands:
- Evidence and checks not run:
