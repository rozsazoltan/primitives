# Rust CSV transformation and MariaDB synchronization

Start with the deployed engine and driver. In a MariaDB project, design and measure on MariaDB first. Record `SELECT VERSION(), @@sql_mode, @@time_zone, @@character_set_connection, @@collation_connection;`, table definitions, indexes, data distribution and the slow query. Check the actual InnoDB configuration, not a MySQL or PostgreSQL default. If the MariaDB skill is installed, load only the matching topic: `mariadb-load-data`, `mariadb-explain` or `mariadb-query-optimization`.

## Profile before transforming

- Identify the grain: a snapshot, a correction, a movement or an independent observation? Record source system, tenant, stable source key, revision, extraction time and mapping version. A file digest detects identical files, not equivalent events. Never infer deletes from absence in a partial export.
- Inspect encoding, BOM, delimiter, quoted newlines, headers, decimal separator, time zone and null markers. Count missing values, invalid rows, ranges, duplicate identities and unmapped foreign keys. A sample suggests rules; validate the full input before publication. Keep high-cardinality counts in indexed staging or bounded sketches, not an unbounded Rust map.
- Write the mapping before coding. Preserve leading zeros in identifiers. Normalize units with checked integer arithmetic or exact decimals, convert instants with explicit time zones and reject ambiguous conversions. Keep a restricted reject ledger with run ID, record position and reason. Avoid copying personal data into logs.
- Use Rust for decoding and row-local rules. Use SQL for set joins, crosswalks, uniqueness checks and aggregates. Load parent mappings before children. Avoid one database lookup per row. For a clean compatible export, compare direct staging with [LOAD DATA INFILE](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/inserting-loading-data/load-data-into-tables-or-index/load-data-infile) before building a parser. Server-side file access and `LOCAL` have different trust boundaries; do not enable either globally for convenience. Inspect warnings and reconcile counts before publishing.

## Small reproducible transformation

An old system exports one measurement per event. Map external animal codes to internal IDs, kilograms to grams and a stable event number to one immutable fact. Here the source uses UTF-8, semicolons, digit-only codes and whole kilograms. These are fixture rules, not universal CSV defaults.

Fixture input: [`examples/mariadb-import/fixtures/input.csv`](../examples/mariadb-import/fixtures/input.csv).

The runnable package is [examples/mariadb-import](../examples/mariadb-import/README.md), a disposable Cargo binary using `csv = "1.4.0"` with a committed lockfile. Its transform is [src/main.rs](../examples/mariadb-import/src/main.rs). Run `cargo run --offline --locked --quiet < fixtures/input.csv > staged.tsv` with the locked dependency already available. Consume the file **only on success**. A failed parse may have written a prefix; discard that scratch output. The small fixture caps the entire stream at 1 MiB, including headers; [fixtures/staged.tsv](../examples/mariadb-import/fixtures/staged.tsv) records the expected rows.

For large files, reuse a [record buffer](https://docs.rs/csv/latest/csv/struct.Reader.html#method.read_record) as in [Andrew Gallant's CSV tutorial](https://burntsushi.net/csv/). A reusable record can still grow as large as one field. Enforce a decoded record and field budget during parsing, for example with fixed output buffers in a streaming CSV parser. A newline is not a record boundary inside quotes. Bound batches by bytes and rows, channel capacity, connections, scratch disk and retained rejects. Start sequentially; parallelize only the measured bottleneck. Preserve source order when corrections depend on it.

## Stage, reconcile, publish

The SQL fixtures use a **fresh disposable database**. The two literal staging rows represent the normalized TSV. In an application bind validated values in bounded batches. Supply tenant `3` from the authorized import context. This fixture has a single source per tenant and one publisher; use a source namespace for multiple systems. These are manual fixtures: `scripts/verify.sh` does not connect to or write a database.

Schema and seed fixture: [`examples/mariadb-import/sql/01-schema.sql`](../examples/mariadb-import/sql/01-schema.sql).

Freeze this run's staging rows and mappings. Begin a transaction and inspect exceptions **before** the insert. On any result, roll back and resolve the missing mapping or conflicting payload. Identical replays are not exceptions.

Transaction preflight fixture: [`examples/mariadb-import/sql/02-reconcile.sql`](../examples/mariadb-import/sql/02-reconcile.sql).

Only when the result is empty:

Conditional publish and checksum fixture: [`examples/mariadb-import/sql/03-publish.sql`](../examples/mariadb-import/sql/03-publish.sql).

Expect two rows and 21,000 grams as a reconciliation checksum, not a current weight. Repeat the transaction: no new rows. Change event 101's weight in staging: the exception query must return 101. Do not silently overwrite it. Keep [DDL outside the transaction](https://mariadb.com/docs/server/reference/sql-statements/transactions/sql-statements-that-cause-an-implicit-commit).

For real sync, isolate each staged run by tenant and source. Serialize publishers for that scope or use conditional version checks. On failure roll back the batch; commit its checkpoint with the data, not before. Use a source revision or change log with explicit tombstones. An increasing primary key alone misses updates and deletes. If readers need an atomic snapshot, validate a separate generation in batches and switch the active generation in one short transaction. Retain the prior generation for rollback under a storage budget. Never synchronize unrestricted database tables to mobile clients.

## Tune the read path

Start with [Rick James's index cookbook](https://mariadb.com/docs/server/ha-and-performance/optimization-and-tuning/optimization-and-indexes/building-the-best-index-for-a-given-select): equality columns first, then consider the range or ordering. This is a candidate index, not a command to add one. Check existing leftmost prefixes and other queries before increasing write costs.

Read-path candidate plan fixture: [`examples/mariadb-import/sql/04-explain.sql`](../examples/mariadb-import/sql/04-explain.sql).

The composite B-tree narrows by the two equality predicates, then scans an ordered range. It supports this cursor, not arbitrary searches by `animal_id` alone. Appending `grams` may avoid row lookups but increases index size and import work. Compare plans on realistic distributions, including a large tenant. A scan on the two-row fixture is not a regression.

Use [ANALYZE FORMAT=JSON](https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements/analyze-format-json) only on safe, bounded reads in an appropriate environment: it **executes** the statement. Compare estimates with actual `r_rows` per loop and `r_loops` where available. Investigate skew, stale statistics, implicit conversions, join multiplication, temporary tables and sorting. Compare equivalent results, p95 latency, rows examined, import rows/second, peak memory, disk growth and lock waits before and after each change. Avoid global tuning, disabled integrity checks or relaxed durability as shortcuts.

[Sergei Petrunia's buffer-pool example](https://petrunia.net/2023/09/26/analyze-formatjson-now-shows-innodb-buffer-pool-reads/) distinguishes pages accessed from pages read from disk. Check which engine counters your release exposes. Report warm and cold runs separately; do not flush a shared production cache to run a benchmark.

If PostgreSQL becomes a target, reuse the mapping and acceptance fixtures. Revisit collation, unsigned ranges, time semantics, loading, conflict handling and plans on that engine. Keep a single MariaDB implementation until a second backend is required.
