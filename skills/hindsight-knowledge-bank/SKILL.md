---
name: hindsight-knowledge-bank
description: Read and write Hindsight knowledge banks: list and inspect banks, ingest or replace Markdown documents, search them, verify ingest status, and remove documents or banks. Use when a project needs durable reference docs, when a knowledge bank must be queried from another project, or when deciding whether a fact belongs in a knowledge bank or a memory bank.
---

# Hindsight knowledge bank

Knowledge banks are static document corpora stored by Hindsight. They sit beside memory banks but do not learn from sessions. Every write is an explicit ingest. Re-ingesting the same document id replaces the previous document.

## Access model

- Knowledge banks are server-side and not tied to a git project. Any client that can reach the API can read any bank by id.
- The coding-agent plugin auto-injects only the project's memory bank. Knowledge banks are an explicit lookup, not automatic context.
- A knowledge page inside a memory bank is not a knowledge bank. The APIs are separate.

## Requirements

- Python 3.10 or newer.
- A reachable Hindsight API.
- Set `HINDSIGHT_API_URL` for a non-default server. Set `HINDSIGHT_API_TOKEN` when the server requires a bearer token.

The helper defaults to `http://127.0.0.1:8890`. Override the base URL with `--api-url` or `HINDSIGHT_API_URL`.

## Helper

Run the CLI from this skill directory. Paths below are relative to it.

```bash
python scripts/hindsight_kb.py list
```

## Read

### List banks

```bash
python scripts/hindsight_kb.py list
```

The list is the current source of truth for bank names. Use lowercase, stable bank ids. They are independent of project paths.

### Inspect one bank

```bash
python scripts/hindsight_kb.py get <bank>
python scripts/hindsight_kb.py docs <bank>
```

`docs` shows document ids, status, passage counts and tags. Use it before writing so you update an existing document instead of creating a duplicate.

### Search a bank

```bash
python scripts/hindsight_kb.py search <bank> "representative query"
python scripts/hindsight_kb.py search <bank> "query" --full --limit 10
python scripts/hindsight_kb.py search <bank> "query" --tag rust --tag async
```

Search is the read path. It returns matching passages with document ids. Use `--full` for complete hit text, `--tag` to narrow, and `--json` for the raw API response.

## Write

### Create a bank

```bash
python scripts/hindsight_kb.py create <bank>
```

Creating an existing bank is a no-op.

### Ingest or replace a document

```bash
python scripts/hindsight_kb.py ingest <bank> path/to/document.md --tag <tag> --tag <tag>
python scripts/hindsight_kb.py ingest <bank> path/to/document.md --document-id stable-id
```

- One topic per document.
- Use a stable kebab-case document id. Use the same id to replace a document.
- Do not put a version or date in the id; that creates duplicates.
- Write English Markdown unless the bank has a different convention.
- State purpose and scope first, then verified facts, commands, constraints and limitations.
- Record only facts verified from the user, code, configuration or a command result. Mark unverified claims as unverified.
- Never include secrets, tokens, credentials or personal data.
- Prefer project-specific knowledge over generic descriptions that an agent can look up.
- Use `--async` for large batches. Then poll `docs` until every status is `ready`.
- The server returns `unchanged_document_ids` when the content is identical. That is success, not an error.

### Update a document

Edit the source Markdown, then re-ingest with the same `document_id`. Do not create a new id.

### Delete a document or bank

```bash
python scripts/hindsight_kb.py delete-doc <bank> <document_id> --yes
python scripts/hindsight_kb.py delete-bank <bank> --yes
```

Confirm with the user before either deletion.

## Verify

A write is complete when both conditions hold:

1. `docs <bank>` shows the document as `ready`.
2. A representative `search <bank> "query"` returns that document.

If either condition fails, fix the document and re-ingest it. A `ready` status alone does not prove the content is retrievable.

## Limits

- The helper ingests UTF-8 text documents. Use the Hindsight UI or the `files/ingest` endpoint for PDFs, images, audio and video.
- A 404 from a bank endpoint usually means the bank does not exist or knowledge banks are disabled on the server.
- This skill does not manage memory banks, observations, mental models or pages. Leave those to the coding-agent plugin unless the user explicitly asks.
