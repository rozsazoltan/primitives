# Rust CSV transform and MariaDB fixtures

Package and fixtures from [the MariaDB import guide](../../references/mariadb-import.md).

## CSV transform

The package uses `csv = "1.4.0"` with a locked dependency. The fixture keeps the source's fixture rules: UTF-8, semicolons, digit-only four-character animal codes, whole kilograms and a 1 MiB total cap.

```sh
cargo run --offline --locked --quiet < fixtures/input.csv > /tmp/staged.tsv
cmp fixtures/staged.tsv /tmp/staged.tsv
```

Write to a scratch file and consume it **only on success**. A failed parse may have written a prefix; discard that scratch output. Expected staged rows are `101	0007	12000` and `102	0007	9000`.

## SQL fixtures

These files are manual fixtures for a **fresh disposable database**, not scripts run by `scripts/verify.sh`. No database is contacted or written by verification.

1. [`sql/01-schema.sql`](sql/01-schema.sql): creates InnoDB tables and inserts the fixture mappings and normalized staging rows.
2. [`sql/02-reconcile.sql`](sql/02-reconcile.sql): starts a transaction and selects missing mappings or conflicting payloads.
3. [`sql/03-publish.sql`](sql/03-publish.sql): inserts only absent rows, commits, and checks the two-row/21,000-gram checksum.
4. [`sql/04-explain.sql`](sql/04-explain.sql): candidate `EXPLAIN` for the read path; it is an observation, not advice to add an index.

Run `02` and `03` in the same database session only after the `02` result is empty. Repeating the transaction must add no rows; changing event 101's staged weight must make `02` return `101` instead of silently overwriting it. Keep DDL outside the transaction.
