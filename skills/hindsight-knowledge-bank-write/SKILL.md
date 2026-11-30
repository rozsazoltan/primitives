---
name: hindsight-knowledge-bank-write
description: Create and modify Hindsight knowledge bank documents. Use when the user asks to create a bank, add or replace a document, tag documents, delete one document, or verify that a write is searchable. Bank deletion is not supported. Use the read skill for read-only exploration.
---

# Hindsight knowledge bank write

Create banks and documents, replace documents by stable id, tag them, verify them and delete individual documents through the bundled `scripts/hindsight_kb.py`.

## Requirements

- Python 3.10 or newer.
- Run the script from this skill directory.
- The API defaults to `http://127.0.0.1:8890`. Set `HINDSIGHT_API_URL` for another server.
- Set `HINDSIGHT_API_TOKEN` when the server requires a bearer token.
- Knowledge banks are global server-side corpora. They are separate from the automatic memory banks written by the coding-agent plugin.

## Commands

### Create a bank

```bash
python scripts/hindsight_kb.py create <bank>
```

`create` is idempotent. Create a bank only when the user asks for it.

### List documents

```bash
python scripts/hindsight_kb.py docs <bank>
```

Inspect existing document ids, status, passage counts and tags before writing.

### Ingest or replace a document

```bash
python scripts/hindsight_kb.py ingest <bank> <file> --document-id <stable-id> --tag <tag>
python scripts/hindsight_kb.py ingest <bank> <file> --document-id <stable-id> --async
```

Re-ingesting the same `--document-id` replaces that document. Use stable kebab-case ids. The default filename stem is convenient for one-off drafts, but an explicit id keeps replacements predictable. When `--async` is used, poll `docs` at most five times. If the document is still not `ready`, stop and report the document id and status.

### Search for verification

```bash
python scripts/hindsight_kb.py search <bank> "query" --limit 5
```

Use search to confirm the new document is retrievable with representative terms.

### Delete one document

```bash
python scripts/hindsight_kb.py delete-doc <bank> <document-id> --yes
```

Delete a document only on an explicit user request. The `--yes` flag is required.

## Workflow

1. Confirm the target bank id and the document topic.
2. Inspect the existing documents with `docs` and search for an existing version.
3. Write English Markdown with one topic per document. Keep the content self-contained and factual.
4. Ingest with an explicit stable `--document-id` and useful tags.
5. Run `docs` and confirm the document status is `ready`.
6. Run a representative search and confirm the document is returned.
7. Report the bank id, document id, status and passage count.

Completion criterion: `docs` shows `ready` and a representative search returns the document.

## Retry limit

- Poll an async ingest at most five times. Then stop and report the document id and status.
- Do not re-ingest identical content in a loop. The server returns `unchanged_document_ids` when content is identical; treat that as success.
- If the verification search misses, try at most two alternate queries, then stop and report the document id and what was searched.

## Rules

- Keep banks permanent. Bank deletion is prohibited and the CLI has no `delete-bank` command. Do not call the API directly to delete a bank. If the user asks to delete a bank, stop and explain that this skill cannot do it.
- Delete individual documents only on an explicit request, with `--yes`.
- Re-ingest with the same document id to update content. Do not create a second id for the same topic.
- Use UTF-8 text files. Send binary media through the Hindsight UI instead.
- Do not store secrets, tokens, credentials or personal data in a bank.
- Memory banks are outside this skill. Use the coding-agent plugin for those.
- For read-only exploration, use the `hindsight-knowledge-bank-read` skill.
