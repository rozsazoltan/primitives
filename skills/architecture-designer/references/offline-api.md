# PHP and Rust APIs for offline JS/Vue clients

Ask whether the user has already signed in online. For a provisioned Tauri/Vue mobile app that must accept records without a reachable server, start with **Offline capture and review** below. A fresh device has no session or cached data; treat first launch as a separate requirement.

Start with one user action. Which fields does it need and how stale may they be? Prefer online-only sensitive operations and read-only offline snapshots until a real workflow needs queued writes. Do not start with a sync engine or a second database schema on the client.

## One public contract, two implementations

Keep the [OpenAPI document](https://spec.openapis.org/oas/v3.1.1.html) with the API. Describe the operation ID, authentication, required permissions, parameter bounds, media types, required versus nullable fields, examples, errors, cache policy and compatibility window. Treat generated types as a convenience, not validation. Demonstrate the same operation in PHP, Rust and the JS consumer with one shared fixture.

Example: an authenticated member reads a page of their team's available slots. Derive tenant and permissions from verified identity and membership. Project an explicit field list. Never send table names, column maps, join paths, raw SQL errors or database metadata, even at login. Map public names independently of storage.

```http
GET /v1/availability?limit=20 HTTP/1.1
Accept: application/json
```

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, no-cache
ETag: "page-v7"

{"items":[{"id":"s_8","startsAt":"2026-12-23T09:00:00Z"}],"next":null}
```

Here `limit` is an integer from 1 to 50. `id` is opaque, `startsAt` is UTC, and `next` is a required opaque cursor or `null`. Order by `(startsAt, id)` with a stable tie-breaker. Bind cursors to scope, filters and contract version; validate them on every request. Return `422` for out-of-range limits, `401` for missing authentication and `403` for missing list permission. Document a stable error code such as `invalid_limit`, not internal exceptions.

For this revalidatable page, the client can send `If-None-Match` on the next online read. Authorize **before** comparing the representation validator. A `304` has no JSON body; reuse only a matching, authorized page. Otherwise get a fresh page. Scope validators and caches by identity, tenant, permission revision, version and query. A collection ETag is not a write precondition for one item.

## Spend bytes where they matter

1. Measure compressed transfer bytes, decoded bytes, peak heap, stored bytes and latency for a cold start, repeat visit and one changed item. Set budgets on the smallest supported device. Limit counts **and** sizes, concurrency and elapsed time. Avoid buffering a full export in SQL, PHP/Rust, JS and reactive state at once.
2. Try projection, pagination, HTTP compression for appropriate content and conditional reads before inventing a codec. Never compress secrets alongside attacker-controlled reflections. Repeated JSON keys often compress well. Compare equivalent payloads including decoder cost and schema downloads.
3. Ship a stable public contract with the client. If a measured bottleneck still warrants compact tuples, version a **public** field dictionary independently of login. For example, `slots.v1` defines `[id, startsAt]`. Bind the version to each batch and stored snapshot. Validate arity and types. Reject unknown versions; fetch a compatible representation when online. Never guess positions or reuse a field number. Compact encoding is not access control.

## What survives disconnection?

| Requirement | Smallest useful design |
| --- | --- |
| Current tab only | Keep a bounded, session-scoped memory cache. No persistent copy. |
| Relaunch after an online visit | Install a versioned app shell with a [service worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) over HTTPS. Precache only approved static assets. Test launching with the network disabled. |
| First launch with no server ever available | Distribute a signed application with bundled assets and an embedded store. A remote URL, `file://` or a first-time service worker registration is not a deployment strategy for this case. |

Keep HTTP caching separate from explicit offline data. The example's `no-cache` requires HTTP revalidation. For offline reads, define a separately approved minimal snapshot, expiry and unlock policy. Never copy `no-store` responses into application storage. Show last sync and stale status; cached availability cannot guarantee a booking. Remote revocation cannot reach a disconnected device immediately. If that is unacceptable, keep the operation online.

Use [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) transactions for bounded structured data, not a JSON dump in synchronous `localStorage`. Keep a short-lived view in Vue. Key by user, tenant and contract version. Cancel pending work on logout or account change; invalidate late writes, clear private state and remove local keys per policy. Isolate pending edits; ask before discarding unsynced work. Track [quota and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). Evict replaceable data first. If a write cannot be stored, show failure rather than claiming it was saved.

## Privacy and keys

Assume the device owner can inspect client code, traffic after TLS termination and unlocked values. Obfuscating names or encrypting with a key shipped in JS cannot prevent this. Minimize disclosure at the server. Use TLS, strict output encoding and a restrictive content security policy. Keep credentials, raw payloads and private keys out of logs and Web Storage.

For sensitive offline data, identify the threat first. For lost-device protection use a reviewed authenticated-encryption implementation with unique nonces per key, bound account/record/version context and a separate unlock mechanism. Prefer platform-protected keys where available. Define lock, rotation, recovery and deletion before persisting anything. A non-extractable [Web Crypto](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API) key may still be usable by same-origin malicious code. If the required protection is unavailable, do not persist that data.

## Offline capture and review

Separate **saved on this device**, **received by the server** and **accepted as the official record**. A successful upload can still require review.

1. **Enroll online.** After sign-in, provision only the permitted working set, account and tenant scope, and an expiring offline access policy. Unlock locally using device protection. A local unlock does not extend server credentials. On expiry, lock access and preserve pending work for the original account.
2. **Capture offline.** The bundled Vue UI runs without a web server. Through a narrow Tauri command, validate and atomically persist the observation and pending status in protected local storage. A pending flag on the observation can serve as the queue. Show “Saved on device” only after commit. Bound queued bytes and warn before capacity runs out. Never evict unsent records to free cache space.
3. **Reconnect.** Attempt sync on app resume, restored connectivity or manual retry. Do not rely on background execution. Renew authentication as needed, recheck permissions on the server and send bounded batches with per-operation acknowledgements. Preserve unanswered items across restarts. Stop automatic retries on permission denial or a business conflict.
4. **Decide separately.** In automatic mode, accept an unambiguous, authorized report under the current business rules. In review mode, upload it to a pending list without changing official totals. In either mode, route ambiguous matches and disagreements to review. Pull the decision back to all authorized clients.

### Example: two reports of the same event

An operator records ten piglets for sow X while offline. Another operator may already have recorded the same farrowing. The count is a **reported total**, not an increment. Keep the ID of the submission separate from the ID of the event. Use a shared event ID when available; otherwise use the animal, cycle and observation window to suggest matches, not to silently merge them. Device timestamps alone cannot establish identity or correctness.

| Incoming report | Decision |
| --- | --- |
| Same operation ID, same payload after a lost acknowledgement | Return the prior receipt. No new observation or confirmation. |
| Different operation IDs, both report 10 | Keep both sources. Link the second as confirmation or mark it redundant after checking intent. The event total stays 10, not 20. |
| Different operation IDs, one reports 10 and one 11 | Flag a discrepancy. Keep the last accepted value marked disputed, or leave the total undecided. Never sum, average or silently prefer the latest upload. |
| Same animal, different confirmed event | Keep separate totals even if the counts match. |

On desktop or mobile, show authorized reviewers the candidate event, current accepted value, competing reports, authors, observation times and sync times. Allow the submitter or another reviewer according to policy. Actions: confirm, mark redundant, separate events, select a report or enter a verified correction with a reason. Preserve the original reports under the retention policy. Record who decided, when and why.

Serialize decisions for one event. Check the review revision, including newly arrived reports, before committing the resolution and its audit entry together. If another reviewer acted or evidence changed, reload the comparison. Update the official total once per event, not once per submission.

[Concrete input and expected outcomes](../examples/offline-sync-cases.json), [public API examples](../examples/public-api.md) and the [offline validator](../scripts/validate-offline-sync.mjs) apply these rules; this reference remains authoritative.

## Sync protocol

For a Rust pipeline feeding MariaDB, separate legacy imports from mobile observation sync. Bulk-load into isolated staging, validate identity mappings and reconcile totals before publication. Publish accepted changes and their sync records in one InnoDB transaction. Use a commit-ordered feed or a relay that discovers late commits. A cursor based only on the largest allocated auto-increment ID can skip a transaction that commits later. Expose a scoped public change feed, not physical replication or table names.

Use a server-issued change cursor scoped to the authorized dataset. Apply one bounded page, including deletions, and advance its checkpoint atomically. On expired cursors or changed permissions, invalidate the old scope and resnapshot; keep pending edits separate. A page cursor alone is not a change feed.

For offline writes store an operation ID, public resource ID, base version and minimal change. Limit queued bytes, count, age and retries. On reconnect reauthenticate and reauthorize each operation. Deduplicate by principal, tenant and operation ID, reject a changed payload under the same key, and commit the result atomically with the mutation. Retain deduplication records for the supported retry window. Use a strong resource `If-Match` for edits; surface `412` for stale versions and `409` for business conflicts. Never mark a reservation confirmed before the server commits.

## Risk-based verification

Reuse the fixture above for producer and consumer checks. Select only risks introduced by the change:

- **Contract:** compare both backends and JS on one valid page and one malformed or incompatible response. Assert the exact public keys, not an entire internal model.
- **Privacy:** switch tenants during a read. No old rows, unlocked data or cached `304` results cross the boundary.
- **Offline:** cold-start disconnected, then simulate quota exhaustion or a locked key. No false success or silent loss.
- **Writes:** lose the acknowledgement and replay once. Expect one effect; a conflicting edit must not overwrite newer data.
- **Review:** restart offline with a pending report. Compare an identical retry, an independent matching count and a conflicting count. Accept a decision on desktop, then try a stale mobile approval. Only the current decision may change the total.
- **Performance:** measure against the agreed device budget with a realistic page and an oversized input. Do not duplicate every case at every layer.
