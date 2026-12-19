#!/usr/bin/env python3
"""Small read-only CLI for Hindsight knowledge banks.

Knowledge banks are the static-document side of Hindsight. They are separate
from the automatic memory banks written by the coding-agent plugin.

This CLI only reads: it lists banks, inspects documents and searches passages.

Examples:
  python scripts/hindsight_kb.py list
  python scripts/hindsight_kb.py get project-notes
  python scripts/hindsight_kb.py docs project-notes
  python scripts/hindsight_kb.py search project-notes "deployment policy"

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

DEFAULT_API_URL = "http://127.0.0.1:8890"

# Windows consoles can default to a legacy code page. Force UTF-8 so search
# results containing arrows, dashes or emoji do not crash the CLI.
for stream in (sys.stdout, sys.stderr):
    if hasattr(stream, "reconfigure"):
        stream.reconfigure(encoding="utf-8")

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


def passage_scores(trace: dict) -> dict[tuple[str | None, int | None], float]:
    scores = {}
    for hit in trace.get("hits") or []:
        score = hit.get("score")
        if hit.get("result_rank") is not None and isinstance(score, (int, float)):
            scores[(hit.get("document_id"), hit.get("index"))] = float(score)
    return scores


def cmd_search(api: Api, args) -> int:
    payload = {
        "query": args.query,
        "budget": args.budget,
        "max_tokens": args.max_tokens,
        "tags": split_tags(args.tag) or None,
        "trace": True,
    }
    data = api.request("POST", api.bank_path(args.bank, "/search"), payload)
    if args.json:
        print_json(data)
        return 0
    results = data.get("results") or []
    if not results:
        print("no results")
        return 0
    scores = passage_scores(data.get("trace") or {})
    for index, hit in enumerate(results[: args.limit], start=1):
        text = " ".join((hit.get("text") or "").split())
        if not args.full:
            text = text[: args.snippet_chars]
        score = scores.get((hit.get("document_id"), hit.get("index")))
        score_text = f" score={score:.3f}" if score is not None else ""
        print(
            f"[{index}] {hit.get('document_id')} ({hit.get('filename')}) "
            f"tags={','.join(hit.get('tags') or [])}{score_text}"
        )
        print(f"    {text}")
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Read Hindsight knowledge banks.")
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

    p = sub.add_parser("docs", help="List documents in a bank.")
    p.add_argument("bank")
    p.add_argument("--limit", type=int, default=100)
    p.set_defaults(func=cmd_docs)

    p = sub.add_parser("get-doc", help="Show one document and its full passage text.")
    p.add_argument("bank")
    p.add_argument("document_id")
    p.set_defaults(func=cmd_get_doc)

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
