# Public API contract examples

Illustrative contract for the farrowing workflow. The rules and trade-offs remain in [the offline API reference](../references/offline-api.md); this file shows one concrete request/response shape that the PHP and Rust implementations and the Vue client can test together. See the [machine-checkable fixture](offline-sync-cases.json) for the decisions behind these responses.

## OpenAPI 3.1 excerpt

```yaml
openapi: 3.1.1
info:
  title: Farrowing sync API
  version: 1.0.0
security:
  - bearerAuth: []
paths:
  /v1/sync/operations:
    post:
      operationId: submitOfflineOperation
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/OfflineOperation' }
      responses:
        '200':
          description: Accepted, replayed, confirmation or disputed; inspect outcome and eventState.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/SyncReceipt' }
        '202':
          description: Stored as pending review; official total unchanged.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/SyncReceipt' }
        '401': { $ref: '#/components/responses/Unauthorized' }
        '403': { $ref: '#/components/responses/Forbidden' }
        '409': { $ref: '#/components/responses/Conflict' }
        '422': { $ref: '#/components/responses/Unprocessable' }
  /v1/farrowing-events/{eventId}:
    get:
      operationId: getFarrowingEvent
      parameters:
        - { name: eventId, in: path, required: true, schema: { type: string, pattern: '^evt_[A-Za-z0-9]+$' } }
        - { name: If-None-Match, in: header, required: false, schema: { type: string } }
      responses:
        '200':
          headers:
            Cache-Control: { schema: { type: string, const: 'private, no-cache' } }
            ETag: { schema: { type: string } }
          content:
            application/json:
              schema: { $ref: '#/components/schemas/FarrowingEvent' }
        '304': { description: Not modified; reuse only an authorized cached page, with no body. }
        '401': { $ref: '#/components/responses/Unauthorized' }
        '403': { $ref: '#/components/responses/Forbidden' }
  /v1/farrowing-events/{eventId}/decisions:
    post:
      operationId: decideFarrowingEvent
      parameters:
        - { name: eventId, in: path, required: true, schema: { type: string } }
        - { name: If-Match, in: header, required: true, schema: { type: string, pattern: '^"review-[0-9]+"$' } }
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/ReviewDecision' }
      responses:
        '200':
          description: Decision committed; official total updated once.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/SyncReceipt' }
        '401': { $ref: '#/components/responses/Unauthorized' }
        '403': { $ref: '#/components/responses/Forbidden' }
        '412': { $ref: '#/components/responses/PreconditionFailed' }
        '422': { $ref: '#/components/responses/Unprocessable' }
components:
  securitySchemes:
    bearerAuth: { type: http, scheme: bearer }
  schemas:
    OfflineOperation:
      type: object
      additionalProperties: false
      required: [operationId, baseVersion, report]
      properties:
        operationId: { type: string, minLength: 1, maxLength: 128 }
        baseVersion: { type: integer, minimum: 1 }
        report:
          type: object
          additionalProperties: false
          required: [eventId, animalId, cycle, observationWindow, count, author, source, observationTime]
          properties:
            eventId: { type: string }
            animalId: { type: string }
            cycle: { type: string }
            observationWindow: { type: string }
            count: { type: integer, minimum: 0, maximum: 100 }
            author: { type: string }
            source: { type: string }
            observationTime: { type: string, format: date-time }
    SyncReceipt:
      type: object
      required: [operationId, outcome, disposition, eventId, officialTotal, eventState, reviewRevision]
      properties:
        operationId: { type: string }
        outcome: { enum: [accepted, replayed, pending_review, disputed, rejected] }
        disposition: { type: string }
        eventId: { type: [string, 'null'] }
        officialTotal: { type: [integer, 'null'] }
        eventState: { type: [string, 'null'] }
        reviewRevision: { type: [integer, 'null'] }
    ReviewDecision:
      type: object
      additionalProperties: false
      required: [operationId, decision, targetOperationId, reason, decidedAt]
      properties:
        operationId: { type: string }
        decision: { const: confirm }
        targetOperationId: { type: string }
        reason: { type: string, minLength: 1 }
        decidedAt: { type: string, format: date-time }
    FarrowingEvent:
      type: object
      required: [eventId, animalId, cycle, observationWindow, officialTotal, eventState, reviewRevision, reports, decisions]
      properties:
        eventId: { type: string }
        animalId: { type: string }
        cycle: { type: string }
        observationWindow: { type: string }
        officialTotal: { type: [integer, 'null'] }
        eventState: { enum: [pending, accepted, disputed] }
        reviewRevision: { type: integer, minimum: 0 }
        reports: { type: array, items: { type: object } }
        decisions: { type: array, items: { type: object } }
  responses:
    Unauthorized:
      description: Missing or expired authentication; error code missing_authentication.
    Forbidden:
      description: Missing permission or tenant scope; error code forbidden.
    Conflict:
      description: Business conflict such as changed_payload under a reused operation ID.
    PreconditionFailed:
      description: Stale review revision or resource version; error code stale_review.
    Unprocessable:
      description: Bounded field validation failed; error code invalid_report or invalid_limit.
```

## Automatic capture and confirmation

First report creates the accepted event:

```http
POST /v1/sync/operations HTTP/1.1
Content-Type: application/json
Authorization: Bearer <redacted>

{
  "operationId": "op-A",
  "baseVersion": 1,
  "report": {
    "eventId": "evt-7",
    "animalId": "sow-X",
    "cycle": "2026-12",
    "observationWindow": "2026-12-23T06:00/08:00",
    "count": 10,
    "author": "operator-a",
    "source": "device-a",
    "observationTime": "2026-12-23T07:05:00Z"
  }
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "operationId": "op-A",
  "outcome": "accepted",
  "disposition": "new_report",
  "eventId": "evt-7",
  "officialTotal": 10,
  "eventState": "accepted",
  "reviewRevision": 1
}
```

A second source reporting the same total keeps both sources and links the second report as confirmation. The total stays `10`, not `20`:

```http
POST /v1/sync/operations HTTP/1.1
Content-Type: application/json
Authorization: Bearer <redacted>

{
  "operationId": "op-B",
  "baseVersion": 1,
  "report": {
    "eventId": "evt-7",
    "animalId": "sow-X",
    "cycle": "2026-12",
    "observationWindow": "2026-12-23T06:00/08:00",
    "count": 10,
    "author": "operator-b",
    "source": "device-b",
    "observationTime": "2026-12-23T07:15:00Z"
  }
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "operationId": "op-B",
  "outcome": "accepted",
  "disposition": "confirmation",
  "eventId": "evt-7",
  "officialTotal": 10,
  "eventState": "accepted",
  "reviewRevision": 2
}
```

Replaying `op-A` with the same payload after a lost acknowledgement returns a replay receipt with no stored report:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "operationId": "op-A",
  "outcome": "replayed",
  "disposition": "retry",
  "eventId": "evt-7",
  "officialTotal": 10,
  "eventState": "accepted",
  "reviewRevision": 1
}
```

Reusing `op-A` with a changed count returns `409` and leaves event `evt-7` unchanged:

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":"changed_payload","message":"Operation ID was already recorded with a different payload."}
```

## Disagreement

A second source reporting `11` for the accepted `10` flags a discrepancy. Keep the last accepted total `10` marked disputed; do not sum, average or silently prefer the latest upload:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "operationId": "op-C",
  "outcome": "disputed",
  "disposition": "discrepancy",
  "eventId": "evt-7",
  "officialTotal": 10,
  "eventState": "disputed",
  "reviewRevision": 2
}
```

## Review-only mode and decisions

In review-only mode an authorized unambiguous report is stored as pending. The official total stays `null` until approval:

```http
HTTP/1.1 202 Accepted
Content-Type: application/json

{
  "operationId": "op-A",
  "outcome": "pending_review",
  "disposition": "pending",
  "eventId": "evt-7",
  "officialTotal": null,
  "eventState": "pending",
  "reviewRevision": 1
}
```

An authorized reviewer approves against the current review revision. `If-Match: "review-1"` maps to `reviewRevision: 1` in the fixture:

```http
POST /v1/farrowing-events/evt-7/decisions HTTP/1.1
If-Match: "review-1"
Content-Type: application/json
Authorization: Bearer <redacted>

{
  "operationId": "op-review-1",
  "decision": "confirm",
  "targetOperationId": "op-A",
  "reason": "Checked the farrowing card",
  "decidedAt": "2026-12-23T08:00:00Z"
}
```

```http
HTTP/1.1 200 OK
ETag: "review-2"
Content-Type: application/json

{
  "operationId": "op-review-1",
  "outcome": "accepted",
  "disposition": "approved",
  "eventId": "evt-7",
  "officialTotal": 10,
  "eventState": "accepted",
  "reviewRevision": 2
}
```

A late approval built on `review-1` after that commit returns `412`; it changes neither total nor provenance:

```http
HTTP/1.1 412 Precondition Failed
Content-Type: application/json

{"error":"stale_review","message":"Reload the event comparison before deciding."}
```

## Scoped read, validation and tenancy

A GET returns the authorized event and a validator tied to identity, tenant, permission revision, contract version and query. Authorize before evaluating `If-None-Match`:

```http
GET /v1/farrowing-events/evt-7 HTTP/1.1
Accept: application/json
If-None-Match: "event-v7"
Authorization: Bearer <redacted>
```

```http
HTTP/1.1 200 OK
Cache-Control: private, no-cache
ETag: "event-v7"
Content-Type: application/json

{
  "eventId": "evt-7",
  "animalId": "sow-X",
  "cycle": "2026-12",
  "observationWindow": "2026-12-23T06:00/08:00",
  "officialTotal": 10,
  "eventState": "disputed",
  "reviewRevision": 2,
  "reports": [
    {"operationId":"op-A","author":"operator-a","source":"device-a","count":10,"observationTime":"2026-12-23T07:05:00Z","syncTime":"2026-12-23T07:10:00Z"},
    {"operationId":"op-C","author":"operator-b","source":"device-b","count":11,"observationTime":"2026-12-23T07:15:00Z","syncTime":"2026-12-23T07:20:00Z"}
  ],
  "decisions": []
}
```

A matching authorized `If-None-Match` yields `304` with no body and reuses only the scoped cached page. Missing authentication returns `401`, a cross-tenant or missing-permission request returns `403`, and bounded field violations return `422` with a stable public code:

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{"error":"missing_authentication"}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error":"forbidden"}
```

```http
HTTP/1.1 422 Unprocessable Entity
Content-Type: application/json

{"error":"invalid_report","message":"count must be an integer from 0 to 100."}
```

Never include table names, raw SQL errors or internal exceptions in these bodies. Maintain one compatibility window across PHP, Rust and the Vue client, and test both implementations against the same fixtures.
