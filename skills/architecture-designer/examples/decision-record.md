# Offline farrowing capture with pending review — accepted

**Owner and date:** Farm operations lead, 2026-12-23
**Constraint:** Authorized operators record one farrowing total in barns without connectivity on a bundled Tauri/Vue device, then sync after reconnect. Illustrative planning budget: zero silent losses or duplicate official totals in failure drills, a 500-report or 20 MiB queue cap per device, and bounded retry work; replace these targets with device measurements. Rules and failure modes follow the [offline API reference](../references/offline-api.md).
**Invariant:** A report is shown as saved only after an atomic local commit. Retrying an operation never creates another observation. An event's official total is one accepted reported total, never the sum of confirmations. Review-only mode changes no official total until an authorized reviewer commits a decision against the current review revision. Asynchronous writes and decisions serialize on the event.

| Option | Evidence and cost | What would rule it out? |
| --- | --- | --- |
| Keep or tune the current design | Online-only form or paper/phone capture. Simplest contract, but barns disconnect and manual reconciliation can double-count or lose provenance. | Disconnection is rare enough, or online capture already meets the measured reconciliation budget. |
| Smallest viable change | Bundle the Vue UI in Tauri, persist a bounded pending queue in protected local storage, and add one public sync contract with a pending-review queue and explicit decisions. Cost: conflict-review UI, local data protection and retry/deduplication records. | Devices cannot protect persisted data, or the operation must stay online because immediate revocation is mandatory. |

**Choice and consequence:** Choose the smallest viable change. The API owns official event totals, review revisions and decision records; the device owns only the local pending queue until a receipt is stored. Remaining uncertainty: match-suggestion accuracy and the device key threat model need measurement and security review before storing sensitive data.

## Contract probe

- Given tenant `farm-a`, operator `operator-a`, one accepted event `evt-7` with official total `10` and report `op-A`.
- When `op-A` is replayed after a lost acknowledgement, `op-B` reports `10`, `op-C` reports `11`, and a review-only operator submits an unambiguous `10`.
- Then the replay adds no observation; `10+10` keeps both sources and total `10`; the `11` marks the event disputed without summing, averaging or replacing `10`; a review-only `10` stays pending until an authorized approval commits once; an outdated approval returns `412`; provenance retains authors, sources, observation times, sync times and decision reasons.
- Counterexample: summing `10+10` to `20`, preferring the latest upload `11`, or merging same-animal reports with different confirmed event IDs would break the invariant. The [executable cases](offline-sync-cases.json) and [API examples](public-api.md) exercise these paths.

## Delivery

Ship the first slice: one farrowing form, an atomic local queue with capacity warnings, `POST /v1/sync/operations`, `POST /v1/farrowing-events/{eventId}/decisions` and a scoped read endpoint. Observe duplicate official updates (target `0`), unreviewed disputes and oldest pending age against the declared budget. Roll back by disabling new offline capture while preserving acknowledged server records and exporting unanswered local work. Revisit when measured conflict volume, device capacity or the revocation requirement exceeds this design.
