#!/usr/bin/env python3
"""Small CLI for writing Hindsight knowledge bank documents.

Knowledge banks are the static-document side of Hindsight. They are separate
from the automatic memory banks written by the coding-agent plugin.

This CLI creates banks and documents, and deletes individual documents. Bank
deletion is deliberately not implemented.

Examples:
  python scripts/hindsight_kb.py create project-notes
  python scripts/hindsight_kb.py ingest project-notes docs/policy.md --tag policy
  python scripts/hindsight_kb.py ingest-file project-notes screenshot.png --document-id screenshot --tag article
  python scripts/hindsight_kb.py docs project-notes
  python scripts/hindsight_kb.py search project-notes "deployment policy"
  python scripts/hindsight_kb.py delete-doc project-notes old-policy --yes

The API base defaults to http://127.0.0.1:8890 and can be overridden with
--api-url or HINDSIGHT_API_URL. HINDSIGHT_API_TOKEN is sent as a bearer token
when set.
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import os
import sys
import uuid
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

    def request_multipart(self, path: str, filename: str, content: bytes, content_type: str | None = None, fields: dict[str, str] | None = None):
        boundary = f"----hindsight-{uuid.uuid4().hex}"
        chunks: list[bytes] = []
        for name, value in (fields or {}).items():
            chunks.append(
                f"--{boundary}\r\n"
                f'Content-Disposition: form-data; name="{name}"\r\n\r\n'
                f"{value}\r\n".encode("utf-8")
            )
        safe_name = filename.replace('"', "_").replace("\r", "_").replace("\n", "_")
        ctype = content_type or mimetypes.guess_type(safe_name)[0] or "application/octet-stream"
        chunks.append(
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="files"; filename="{safe_name}"\r\n'
            f"Content-Type: {ctype}\r\n\r\n".encode("utf-8")
        )
        chunks.append(content)
        chunks.append(f"\r\n--{boundary}--\r\n".encode("utf-8"))
        url = self.base_url + path
        headers = {
            "Accept": "application/json",
            "Content-Type": f"multipart/form-data; boundary={boundary}",
        }
        if self.token:
            headers["Authorization"] = f"Bearer {self.token}"
        req = urllib.request.Request(url, data=b"".join(chunks), headers=headers, method="POST")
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


def cmd_get_doc(api: Api, args) -> int:
    path = api.bank_path(args.bank, f"/documents/{urllib.parse.quote(args.document_id, safe='')}")
    data = api.request("GET", path)
    if args.json:
        print_json(data)
        return 0
    print(f"document: {data.get('document_id')}")
    print(f"filename: {data.get('filename')}")
    print(f"status: {data.get('status')}")
    print(f"tags: {','.join(data.get('tags') or [])}")
    print()
    print("\n\n".join(p.get("text") or "" for p in data.get("passages") or [] if p.get("text")))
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


def cmd_ingest_file(api: Api, args) -> int:
    path = Path(args.file)
    if not path.is_file():
        raise SystemExit(f"not a file: {path}")
    options: dict[str, object] = {}
    if args.document_id:
        options["document_id"] = args.document_id
    tags = split_tags(args.tag)
    if tags:
        options["tags"] = tags
    fields = {"request": json.dumps({"files": [options]}, ensure_ascii=False)}
    data = api.request_multipart(
        api.bank_path(args.bank, "/files/ingest"),
        path.name,
        path.read_bytes(),
        fields=fields,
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


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Manage Hindsight knowledge banks.")
    parser.add_argument("--api-url", default=os.environ.get("HINDSIGHT_API_URL", DEFAULT_API_URL))
    parser.add_argument("--token", default=os.environ.get("HINDSIGHT_API_TOKEN"))
    parser.add_argument("--json", action="store_true", help="Print the raw API response.")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("create", help="Create a knowledge bank if it does not exist.")
    p.add_argument("bank")
    p.set_defaults(func=cmd_create)

    p = sub.add_parser("docs", help="List documents in a bank.")
    p.add_argument("bank")
    p.add_argument("--limit", type=int, default=100)
    p.set_defaults(func=cmd_docs)

    p = sub.add_parser("get-doc", help="Show one document and its full passage text.")
    p.add_argument("bank")
    p.add_argument("document_id")
    p.set_defaults(func=cmd_get_doc)

    p = sub.add_parser("ingest", help="Ingest UTF-8 text files as documents.")
    p.add_argument("bank")
    p.add_argument("files", nargs="+")
    p.add_argument("--document-id", help="Stable id; re-ingesting replaces the document.")
    p.add_argument("--tag", action="append", help="Tag, repeatable; commas split.")
    p.add_argument("--async", dest="async_", action="store_true", help="Queue instead of waiting.")
    p.set_defaults(func=cmd_ingest)

    p = sub.add_parser("ingest-file", help="Upload a PDF, image, audio, video, Office or text file.")
    p.add_argument("bank")
    p.add_argument("file")
    p.add_argument("--document-id", help="Stable id; re-ingesting replaces the document.")
    p.add_argument("--tag", action="append", help="Tag, repeatable; commas split.")
    p.set_defaults(func=cmd_ingest_file)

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
