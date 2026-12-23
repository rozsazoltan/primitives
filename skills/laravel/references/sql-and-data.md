# SQL-first Laravel data access

Start with one sentence describing the result: “one row per visible project, including projects with no tasks, with separate task and command counts.” Name the tenant, time zone, consistency requirement, expected row counts and latency budget. These decide the query shape.

Use the [Laravel query builder](https://laravel.com/php/docs/queries) for binding, composition and transactions. Use `DB::select($sql, $bindings)` for SQL that reads more clearly as a statement. Bind values, including tenant IDs from authenticated context. Map requested sort keys to known column names and directions. Bindings cannot protect identifiers or arbitrary raw expressions.

## Diagnose the wrong answer before the slow answer

**A count doubles after a join.** Joining tasks to commands multiplies task rows before counting. Aggregate children at their own grain before counting parents, following the [PostgreSQL aggregate guidance](https://www.postgresql.org/docs/current/tutorial-agg.html). The SQL below implements the reporting goal, assuming globally unique IDs, enforced foreign keys and no soft deletes.

```sql
WITH task_counts AS (
    SELECT t.project_id, t.id, COUNT(c.id) AS commands
    FROM projects AS p
    JOIN tasks AS t ON t.project_id = p.id
    LEFT JOIN commands AS c ON c.task_id = t.id
    WHERE p.tenant_id = ?
    GROUP BY t.project_id, t.id
)
SELECT p.id, COUNT(tc.id) AS tasks, COALESCE(SUM(tc.commands), 0) AS commands
FROM projects AS p
LEFT JOIN task_counts AS tc ON tc.project_id = p.id
WHERE p.tenant_id = ?
GROUP BY p.id
ORDER BY p.id
```

Bind the same authorized tenant twice. With tenant-local IDs include the tenant in every join and key. For a dashboard page, restrict both stages to the same bounded project keyset before expanding children. Inspect `projects(tenant_id, id)`, `tasks(project_id)` and `commands(task_id)` in the actual plan.

| Fixture | Expected tasks / commands | Wrong shortcut |
| --- | --- | --- |
| No tasks | 0 / 0 | `COUNT(*)` counts the null-extended row |
| Two tasks, one with three commands, one with none | 2 / 3 | Counting tasks after joining commands gives four |
| Same shape in another tenant | No output | Filtering only the children leaks parent IDs |

**PHP fails before any SQL runs.** `->count()` is a builder terminal that executes a SQL aggregate, while `count()` is the PHP function. Use `->count()` for a scalar row count, or `->selectRaw('project_id, COUNT(*) AS total')->groupBy('project_id')` for grouped counts; see the [Laravel query builder](https://laravel.com/php/docs/queries) and [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html). `COUNT(column)` skips nulls. Do not call a terminal operation while building a select list.

**AM/PM order looks random.** Store and sort by a typed timestamp in UTC, add a unique tie-breaker and format only at presentation; see the [PostgreSQL date/time types](https://www.postgresql.org/docs/current/datatype-datetime.html). Check noon, midnight and duplicate timestamps. Wrapping the indexed column in a formatting function can force a sort or prevent index use.

## Rebuild a large projection

Brent Roose measured a Tempest event replay, not an Eloquent versus SQL contest. [Part one](https://stitcher.io/blog/processing-11-million-rows) isolates hydration, deep offsets, reflection, buffered writes and commit costs. [Part two](https://stitcher.io/blog/11-million-rows-in-seconds) combines repeated increments **in PHP** and reduces event decoding. A SQL-first design still has to measure where work belongs.

**Path A: relational facts already in the database.** For an immutable snapshot with normalized UTC reporting days, compute final counts in the engine. Bind a new build ID, tenant, inclusive start and exclusive end. Use a unique key on `(build_id, tenant_id, visit_day)`.

```sql
INSERT INTO daily_visits (build_id, tenant_id, visit_day, visits)
SELECT ?, tenant_id, visit_day, COUNT(*)
FROM visits
WHERE tenant_id = ? AND visit_day >= ? AND visit_day < ?
GROUP BY tenant_id, visit_day
```

Verify per-day counts and the total against the same snapshot. Publish by changing the active build pointer in a short transaction guarded by the expected previous build. Keep the prior build for rollback. A failed build stays invisible. Retry into an empty build; blindly adding counts twice corrupts the result. If readers expect zero days, join a calendar rather than inventing event rows.

**Path B: events require application decoding or ordered rules.** Read narrow, bounded pages from a stable snapshot. Here `id` is a unique, immutable replay sequence and the source is sealed through `$high`. A live `MAX(id)` alone cannot exclude a late commit with a lower ID.

```php
$page = DB::table('stored_events')
    ->select(['id', 'payload'])
    ->where('tenant_id', $tenantId)
    ->where('id', '>', $cursor)
    ->where('id', '<=', $high)
    ->orderBy('id')
    ->limit($pageSize)
    ->get();
```

Stop on an empty page. Decode only fields needed by this projection. For additive metrics combine repeated keys in a bounded map. Write one batch of deltas and advance the checkpoint **in the same transaction**. Compare the stored cursor with the expected cursor under lock; if it changed, discard the stale batch. Roll back both writes on failure. Never skip malformed events without an explicit quarantine and reconciliation policy.

Do not parallelize state transitions across the same ordered stream. A cancellation followed by a reinstatement cannot be reduced to two independent counts. Partition only where invariants are independent. If the projection is relational, benchmark path A before paying to transfer the events.

## Prove the improvement

1. Use the same input snapshot, tenant distribution, output contract, transaction guarantees and warm/cold cache conditions. Include a large tenant and a sparse one.
2. Record SQL statements, rows examined and returned, bytes transferred, database CPU, lock waits, commits, peak PHP memory and end-to-end time. Compare p95 under representative concurrency, not only single-run throughput.
3. Use `EXPLAIN` first. Compare estimated versus actual rows on a safe replica or fixture; `EXPLAIN ANALYZE` executes the statement. Check join fan-out, scans, sorts and spills. A scan can beat index probes for a full rebuild.
4. Change one variable: projection, predicate, index, page size or transaction size. For an equality filter followed by a range/order, try `(tenant_id, id)` for the replay. SQL predicate text order does not determine index order. Measure write amplification too.
5. Compare complete outputs, not just totals. Interrupt a batch before and after commit, resume, replay a duplicate and verify identical counts. Stop if the faster path loses ownership checks, changes ordering or violates the memory budget.

## Writes and migrations

- Replace read-then-write checks with a conditional update and inspect affected rows. Use a unique constraint for exclusive keys. Keep transactions short and acquire locks in the same order. See [the booking example](examples.md).
- When replacing model calls, inventory implicit scopes, soft-delete predicates, casts, timestamps, observers and audit events. Encode each required behavior explicitly and compare old and new results on the same fixtures.
- Add forward migrations instead of changing deployed history. Expand the schema, backfill in resumable batches, verify constraints, switch reads, then retire obsolete columns after the rollback window. Rehearse index creation and locking on the deployment engine.
- Verify isolation, null semantics, constraint errors and concurrent writers on the real engine. SQLite is useful for fast SQL fixtures, not a substitute for PostgreSQL or MySQL concurrency tests.
