# Vue feature contract

Copy this for a feature that changes navigation, shared state or remote data. Remove fields that do not apply.

## User flow
- User goal and entry route:
- Loading, empty, ready, stale/offline and error states:
- Keyboard and screen-reader behavior:

## Data and state
- State owner: component / composable / Pinia / route / server
- API contract and runtime validation:
- Offline cache scope, maximum age/size and invalidation:
- Request timeout, cancellation and stale-response rule:

## Safety and verification
- Server-side user/tenant authorization:
- Input, response and work limits:
- Focused behavior and failure tests:
- Type-check, lint/build commands and known gaps:
