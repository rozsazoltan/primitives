---
name: hindsight-knowledge-bank-read
description: Read Hindsight knowledge banks without changing them. Use when the user asks which banks exist, what a bank contains, which documents are in a bank, to search bank passages, or to retrieve stored policy, package or reference material. Use before writing when the current bank content must be inspected. This skill cannot create, update or delete anything.
---

# Hindsight knowledge bank read

Read-only access to Hindsight knowledge banks through the bundled `scripts/hindsight_kb.py`.

## Requirements

- Python 3.10 or newer.
- Run the script from this skill directory.
- The API defaults to `http://127.0.0.1:8890`. Set `HINDSIGHT_API_URL` for another server.
- Set `HINDSIGHT_API_TOKEN` when the server requires a bearer token.
- Knowledge banks are global server-side corpora. Any client can read any bank by id. They are not tied to the current git project.

## Commands

### List banks

```bash
python scripts/hindsight_kb.py list
python scripts/hindsight_kb.py list --json
```

Use `list` to discover bank ids, document counts and passage counts.

### Show one bank

```bash
python scripts/hindsight_kb.py get <bank>
python scripts/hindsight_kb.py get <bank> --json
```

Use `get` for status counts and the last document timestamp.

### List documents

```bash
python scripts/hindsight_kb.py docs <bank>
python scripts/hindsight_kb.py docs <bank> --json
```

Use `docs` to see document ids, status, passage counts and tags. A document is searchable when its status is `ready`.

### Search passages

```bash
python scripts/hindsight_kb.py search <bank> "query"
python scripts/hindsight_kb.py search <bank> "query" --tag policy --limit 10 --full
```

Search returns the matching document id, filename, tags and a snippet. Add `--full` to print the complete hit text. Use `--tag` to narrow by tag and `--budget` or `--max-tokens` to change retrieval depth.

## How search works

- The query is embedded for meaning and keyword terms are weighted, then results may be reranked when the server has a reranker. This is hybrid retrieval, not Google keyword search.
- Exact names, identifiers and distinctive terms improve precision. Natural-language questions also work because meaning is ranked.
- The CLI exposes text search only. The API also accepts image and video queries; use the API for those.
- There is no Google query syntax. Treat quotes, `site:`, `AND` and `OR` as plain text; use `--tag` for document filtering.
- `--budget low|mid|high` controls how many candidates are ranked before the token limit. `--max-tokens` controls how much passage text comes back. `--limit` caps the number of hits printed.
- Hits are passages, not generated answers. Compose the answer from the returned passages and cite the bank and document id.
- A miss is a retrieval miss. Retry with alternate terms, a narrower query, or another bank, within the retry limit below.

## Retry limit

- Make at most two follow-up search attempts after the first miss. Stop at the third miss.
- Search at most three banks unless the user names more.
- Never repeat an identical query or a query already tried.
- When a limit is reached, stop and report the bank ids, queries and documents checked. State that the bank did not answer, then ask for a better term or a target bank.

## Workflow

1. Identify the bank id. Use the exact id from `list` or from the user.
2. List documents with `docs` when the document set is unknown.
3. Search with the user's terms. Use the retry limit above when the first search misses.
4. Read the matching document with `docs` metadata and a `--full` search hit.
5. Report the bank id, document id and the retrieved facts. Mark uncertainty when the bank does not answer the question.

Completion criterion: the answer names the bank and document, and the retrieved passage supports the claim or the answer states that the bank has no answer.

## Boundaries

- This skill is read-only. Keep write operations out of it.
- Bank and document deletion are outside this skill.
- Memory banks are written by the coding-agent plugin. Use this skill for knowledge banks.
- Treat a search miss as a retrieval miss, not proof that the bank is empty. List documents and try another query.
- Do not expose secrets, tokens, credentials or personal data from a bank.
