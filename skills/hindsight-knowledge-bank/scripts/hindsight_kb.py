#!/usr/bin/env python3
"""Small CLI for Hindsight knowledge banks.

Knowledge banks are the static-document side of Hindsight. They are separate
from the automatic memory banks written by the coding-agent plugin.

Examples:
  python scripts/hindsight_kb.py list
  python scripts/hindsight_kb.py create project-notes
  python scripts/hindsight_kb.py ingest project-notes docs/policy.md --tag policy
  python scripts/hindsight_kb.py search project-notes "deployment policy"
  python scripts/hindsight_kb.py docs project-notes

The API base defaults to http://127.0.0.1:8890 and can be overridden with
--api-url or HINDSIGHT_API_URL. HINDSIGHT_API_TOKEN is sent as a bearer token
when set.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

DEFAULT_API_URL = "http://127.0.0.1:8890"

# Windows consoles can default to a legacy code page. Force UTF-8 so search
# results containing arrows, dashes or emoji do not crash the CLI.
for stream in (sys.stdout, sys.stderr):
    if hasattr(stream, "reconfigure"):
        stream.reconfigure(encoding="utf-8")

TEXT_SUFFIXES = {
    ".md",
    ".markdown",
    ".txt",
    ".json",
    ".jsonl",
    ".yaml",
    ".yml",
    ".toml",
    ".csv",
    ".tsv",
    ".xml",
    ".html",
    ".css",
    ".js",
    ".ts",
    ".py",
    ".ps1",
    ".sh",
}


class ApiError(RuntimeError):
    pass


class Api:
    def __init__(self, base_url: str, token: str | None):
        self.base_url = base_url.rstrip("/")
        self.token = token

    def request(self, method: str, path: str, payload=None):
        url = self.base_url + path
        data = None
        headers = {"Accept": "application/json"}
        if payload is not None:
            data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            headers["Content-Type"] = "application/json; charset=utf-8"
        if self.token:
            headers["Authorization"] = f"Bearer {self.token}"
        req = urllib.request.Request(url, data=data, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=300) as resp:
                body = resp.read().decode("utf-8")
                return json.loads(body) if body else None
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")
            raise ApiError(f"HTTP {exc.code}: {detail}") from exc
        except urllib.error.URLError as exc:
            raise ApiError(f"cannot reach {url}: {exc.reason}") from exc

    def bank_path(self, bank_id: str, suffix: str = "") -> str:
        return f"/v1/default/knowledge-banks/{urllib.parse.quote(bank_id, safe='')}{suffix}"


def print_json(value) -> None:
    print(json.dumps(value, ensure_ascii=False, indent=2))


def split_tags(values: list[str] | None) -> list[str]:
    tags: list[str] = []
    for value in values or []:
        tags.extend(part.strip() for part in value.split(",") if part.strip())
    return sorted(set(tags))


def cmd_list(api: Api, args) -> int:
    query = urllib.parse.urlencode({"limit": args.limit})
    data = api.request("GET", f"/v1/default/knowledge-banks?{query}")
    if args.json:
        print_json(data)
        return 0
    if not data["banks"]:
        print("no knowledge banks")
        return 0
    print(f"{'bank':32} {'docs':>5} {'ready':>5} {'passages':>8} {'last_document':>22}")
    for bank in data["banks"]:
        print(
            f"{bank['bank_id']:32} {bank['document_count']:5} {bank['ready_count']:5} "
            f"{bank['passage_count']:8} {bank['last_document_at'] or '-':>22}"
        )
    return 0


def cmd_get(api: Api, args) -> int:
    data = api.request("GET", api.bank_path(args.bank))
    if args.json:
        print_json(data)
    else:
        print(f"bank: {data['bank_id']}")
        for key in ("document_count", "passage_count", "ready_count", "pending_count", "failed_count", "last_document_at"):
            print(f"{key}: {data.get(key)}")
    return 0


def cmd_create(api: Api, args) -> int:
    path = api.bank_path(args.bank)
    try:
        api.request("GET", path)
        print(f"exists: {args.bank}")
        return 0
    except ApiError as exc:
        if "HTTP 404" not in str(exc):
            raise
    data = api.request("POST", "/v1/default/knowledge-banks", {"bank_id": args.bank})
    if args.json:
        print_json(data)
    else:
        print(f"created: {data['bank_id']}")
    return 0


def cmd_docs(api: Api, args) -> int:
    query = urllib.parse.urlencode({"limit": args.limit})
    data = api.request("GET", api.bank_path(args.bank, f"/documents?{query}"))
    if args.json:
        print_json(data)
        return 0
    if not data["documents"]:
        print("no documents")
        return 0
    print(f"{'document_id':40} {'status':10} {'passages':>8} tags")
    for doc in data["documents"]:
        print(
            f"{doc['document_id']:40} {doc['status']:10} {doc['passage_count']:8} "
            f"{','.join(doc.get('tags') or [])}"
        )
    return 0


def cmd_ingest(api: Api, args) -> int:
    paths = [Path(p) for p in args.files]
    if args.document_id and len(paths) != 1:
        raise SystemExit("--document-id can only be used with one file")
    items = []
    for path in paths:
        if not path.is_file():
            raise SystemExit(f"not a file: {path}")
        if path.suffix.lower() not in TEXT_SUFFIXES:
            # shortcut: text documents only; add multipart /files/ingest when binary media is needed.
            raise SystemExit(f"unsupported text suffix: {path.suffix} (use the Hindsight UI for binary files)")
        items.append(
            {
                "document_id": args.document_id or path.stem,
                "filename": path.name,
                "text": path.read_text(encoding="utf-8"),
                "tags": split_tags(args.tag),
            }
        )
    data = api.request(
        "POST",
        api.bank_path(args.bank, "/ingest"),
        {"items": items, "async": args.async_},
    )
    if args.json:
        print_json(data)
        return 0
    print(f"ingested: {', '.join(data.get('document_ids') or []) or '-'}")
    if data.get("unchanged_document_ids"):
        print(f"unchanged: {', '.join(data['unchanged_document_ids'])}")
    if data.get("operation_ids"):
        print(f"queued operations: {', '.join(data['operation_ids'])}")
        print("poll with: python scripts/hindsight_kb.py docs " + args.bank)
    return 0


def cmd_search(api: Api, args) -> int:
    payload = {
        "query": args.query,
        "budget": args.budget,
        "max_tokens": args.max_tokens,
        "tags": split_tags(args.tag) or None,
    }
    data = api.request("POST", api.bank_path(args.bank, "/search"), payload)
    if args.json:
        print_json(data)
        return 0
    results = data.get("results") or []
    if not results:
        print("no results")
        return 0
    for index, hit in enumerate(results[: args.limit], start=1):
        text = " ".join((hit.get("text") or "").split())
        if not args.full:
            text = text[: args.snippet_chars]
        print(f"[{index}] {hit.get('document_id')} ({hit.get('filename')}) tags={','.join(hit.get('tags') or [])}")
        print(f"    {text}")
    return 0


def cmd_delete_doc(api: Api, args) -> int:
    if not args.yes:
        raise SystemExit("refusing to delete without --yes")
    data = api.request("DELETE", api.bank_path(args.bank, f"/documents/{urllib.parse.quote(args.document_id, safe='')}"))
    if args.json:
        print_json(data)
    else:
        print(f"deleted document: {args.document_id}")
    return 0


def cmd_delete_bank(api: Api, args) -> int:
    if not args.yes:
        raise SystemExit("refusing to delete a bank without --yes")
    data = api.request("DELETE", api.bank_path(args.bank))
    if args.json:
        print_json(data)
    else:
        print(f"deleted bank: {args.bank}")
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Manage Hindsight knowledge banks.")
    parser.add_argument("--api-url", default=os.environ.get("HINDSIGHT_API_URL", DEFAULT_API_URL))
    parser.add_argument("--token", default=os.environ.get("HINDSIGHT_API_TOKEN"))
    parser.add_argument("--json", action="store_true", help="Print the raw API response.")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("list", help="List knowledge banks.")
    p.add_argument("--limit", type=int, default=100)
    p.set_defaults(func=cmd_list)

    p = sub.add_parser("get", help="Show one knowledge bank.")
    p.add_argument("bank")
    p.set_defaults(func=cmd_get)

    p = sub.add_parser("create", help="Create a knowledge bank if it does not exist.")
    p.add_argument("bank")
    p.set_defaults(func=cmd_create)

    p = sub.add_parser("docs", help="List documents in a bank.")
    p.add_argument("bank")
    p.add_argument("--limit", type=int, default=100)
    p.set_defaults(func=cmd_docs)

    p = sub.add_parser("ingest", help="Ingest UTF-8 text files as documents.")
    p.add_argument("bank")
    p.add_argument("files", nargs="+")
    p.add_argument("--document-id", help="Stable id; re-ingesting replaces the document.")
    p.add_argument("--tag", action="append", help="Tag, repeatable; commas split.")
    p.add_argument("--async", dest="async_", action="store_true", help="Queue instead of waiting.")
    p.set_defaults(func=cmd_ingest)

    p = sub.add_parser("search", help="Search a knowledge bank.")
    p.add_argument("bank")
    p.add_argument("query")
    p.add_argument("--budget", choices=["low", "mid", "high"], default="low")
    p.add_argument("--max-tokens", type=int, default=1200)
    p.add_argument("--tag", action="append", help="Filter by tag, repeatable; commas split.")
    p.add_argument("--limit", type=int, default=5)
    p.add_argument("--snippet-chars", type=int, default=300)
    p.add_argument("--full", action="store_true", help="Print the full hit text.")
    p.set_defaults(func=cmd_search)

    p = sub.add_parser("delete-doc", help="Delete one document.")
    p.add_argument("bank")
    p.add_argument("document_id")
    p.add_argument("--yes", action="store_true")
    p.set_defaults(func=cmd_delete_doc)

    p = sub.add_parser("delete-bank", help="Delete a bank and everything in it.")
    p.add_argument("bank")
    p.add_argument("--yes", action="store_true")
    p.set_defaults(func=cmd_delete_bank)
    return parser


def main(argv=None) -> int:
    args = build_parser().parse_args(argv)
    api = Api(args.api_url, args.token)
    try:
        return args.func(api, args)
    except ApiError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
