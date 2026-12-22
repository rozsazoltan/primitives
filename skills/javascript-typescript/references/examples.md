# Worked TypeScript example: reading-list package and CLI

A complete Node ESM package with strict TypeScript, runtime response validation, an injectable `fetch` boundary, composed cancellation/timeout and Vitest tests. Adapt paths and scripts to the existing repository; do not add a second package manager or test runner just to match this layout.

## Starting point and file plan

The upstream TypeScript release cited here is 7.1.2; this repository has no TypeScript manifest, so do not treat it as a repository baseline. This example uses TypeScript 6.0.3 because typescript-eslint 8.77.0 declares `typescript: >=4.8.4 <6.1.0`. Its dependency set was tested only on Node 26.15.0; the `engines` range below does not mean every listed Node version was tested. Create all files from the labeled blocks first, then run `npm install` from the package root at the verification step.

```text
reading-list/
  package.json
  tsconfig.json
  tsconfig.build.json
  eslint.config.js
  vitest.config.ts
  src/
    domain.ts
    parse.ts
    client.ts
    index.ts
    cli.ts
  test/
    parse.test.ts
    client.test.ts
```

## Package and compiler configuration

### `package.json`

```json
{
  "name": "reading-list",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "engines": {
    "node": "^22.13.0 || ^24.0.0 || >=26.0.0"
  },
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "bin": {
    "reading-list": "./dist/cli.js"
  },
  "scripts": {
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "format:check": "prettier --check package.json \"*config*.json\" eslint.config.js vitest.config.ts src test",
    "test": "vitest run",
    "build": "tsc -p tsconfig.build.json"
  },
  "devDependencies": {
    "@eslint/js": "10.0.1",
    "@types/node": "22.12.0",
    "eslint": "10.17.0",
    "prettier": "3.10.3",
    "typescript": "6.0.3",
    "typescript-eslint": "8.77.0",
    "vitest": "5.1.2"
  }
}
```

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["src", "test", "vitest.config.ts"]
}
```

### `tsconfig.build.json`

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "noEmit": false,
    "rootDir": "src",
    "outDir": "dist",
    "declaration": true,
    "sourceMap": true
  },
  "include": ["src"]
}
```

### `eslint.config.js`

```js
import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default defineConfig([
  { ignores: ["dist/**", "coverage/**"] },
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [js.configs.recommended],
  },
  {
    files: ["**/*.ts"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

### `vitest.config.ts`

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["test/**/*.test.ts"],
  },
});
```

## Domain and runtime parsing

### `src/domain.ts`

```ts
export type BookStatus = "queued" | "reading" | "finished";

export interface Book {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly status: BookStatus;
}

export type SyncState<T> =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly data: T }
  | { readonly status: "error"; readonly message: string };
```

### `src/parse.ts`

```ts
import type { Book, BookStatus } from "./domain.js";

export function isBookStatus(value: unknown): value is BookStatus {
  return value === "queued" || value === "reading" || value === "finished";
}

export function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    isBookStatus(item.status)
  );
}

export function parseBooks(payload: unknown): Book[] {
  if (!Array.isArray(payload)) {
    throw new Error("Expected an array of books");
  }
  const books: Book[] = [];
  for (const [index, item] of payload.entries()) {
    if (!isBook(item)) {
      throw new Error(`Invalid book at index ${index}`);
    }
    books.push(item);
  }
  return books;
}
```

## Client boundary and cancellation

### `src/client.ts`

```ts
import type { Book } from "./domain.js";
import { parseBooks } from "./parse.js";

export type FetchLike = (
  input: string,
  init?: RequestInit,
) => Promise<Response>;

export interface ReadingListClientOptions {
  readonly baseUrl: string;
  readonly fetch?: FetchLike;
  readonly timeoutMs?: number;
}

export interface ReadingListClient {
  listBooks(signal?: AbortSignal): Promise<Book[]>;
}

export function createReadingListClient(
  options: ReadingListClientOptions,
): ReadingListClient {
  const fetcher: FetchLike = options.fetch ?? globalThis.fetch.bind(globalThis);
  const baseUrl = options.baseUrl.replace(/\/$/, "");
  const timeoutMs = options.timeoutMs ?? 5_000;

  return {
    async listBooks(signal?: AbortSignal): Promise<Book[]> {
      const timeout = AbortSignal.timeout(timeoutMs);
      const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
      const response = await fetcher(`${baseUrl}/books`, {
        headers: { Accept: "application/json" },
        signal: combined,
      });
      if (!response.ok) {
        throw new Error(
          `Reading list request failed with HTTP ${response.status}`,
        );
      }
      return parseBooks(await response.json());
    },
  };
}
```

### `src/index.ts`

```ts
export type { Book, BookStatus, SyncState } from "./domain.js";
export { isBook, isBookStatus, parseBooks } from "./parse.js";
export { createReadingListClient } from "./client.js";
export type {
  FetchLike,
  ReadingListClient,
  ReadingListClientOptions,
} from "./client.js";
```

### `src/cli.ts`

```ts
#!/usr/bin/env node
import { createReadingListClient } from "./client.js";

const baseUrl = process.argv[2] ?? process.env.READING_LIST_URL;

if (!baseUrl) {
  console.error("Usage: reading-list <base-url>");
  process.exitCode = 1;
} else {
  const client = createReadingListClient({ baseUrl, timeoutMs: 10_000 });
  try {
    const books = await client.listBooks();
    for (const book of books) {
      console.log(`${book.status.padEnd(8)} ${book.title} — ${book.author}`);
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
```

`AbortSignal.any` and `AbortSignal.timeout` are available in the Node 22+ baseline; if the package also targets older browsers, add a small compatibility helper or document the browser baseline. The injected fetch keeps tests deterministic and prevents global mocking.

## Tests

### `test/parse.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { parseBooks } from "../src/parse.js";

describe("parseBooks", () => {
  it("rejects a non-array payload", () => {
    expect(() => parseBooks({})).toThrow("Expected an array of books");
  });

  it("rejects an invalid status with the item index", () => {
    expect(() =>
      parseBooks([
        { id: "1", title: "Valid", author: "A", status: "queued" },
        { id: "2", title: "Invalid", author: "B", status: "archived" },
      ]),
    ).toThrow("Invalid book at index 1");
  });
});
```

### `test/client.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { createReadingListClient } from "../src/client.js";
import type { Book } from "../src/domain.js";

const books: Book[] = [
  {
    id: "1",
    title: "The Rust Programming Language",
    author: "Steve Klabnik and Carol Nichols",
    status: "reading",
  },
];

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("createReadingListClient", () => {
  it("requests /books, parses the response and strips a trailing slash", async () => {
    const calls: Array<{ url: string; init: RequestInit | undefined }> = [];
    const fetchMock = (url: string, init?: RequestInit): Promise<Response> => {
      calls.push({ url, init });
      return Promise.resolve(jsonResponse(books));
    };
    const client = createReadingListClient({
      baseUrl: "https://example.test/",
      fetch: fetchMock,
    });

    await expect(client.listBooks()).resolves.toEqual(books);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.url).toBe("https://example.test/books");
    expect(calls[0]?.init?.headers).toEqual({ Accept: "application/json" });
    expect(calls[0]?.init?.signal).toBeInstanceOf(AbortSignal);
  });

  it("throws with HTTP status context for non-OK responses", async () => {
    const fetchMock = (): Promise<Response> =>
      Promise.resolve(jsonResponse({ error: "nope" }, 503));
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: fetchMock,
    });

    await expect(client.listBooks()).rejects.toThrow("HTTP 503");
  });

  it("rejects malformed payloads instead of trusting the type", async () => {
    const fetchMock = (): Promise<Response> =>
      Promise.resolve(jsonResponse([{ id: 1, title: "Bad" }]));
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: fetchMock,
    });

    await expect(client.listBooks()).rejects.toThrow("Invalid book at index 0");
  });

  it("honors an already aborted caller signal", async () => {
    const controller = new AbortController();
    controller.abort();
    const fetchMock = (_url: string, init?: RequestInit): Promise<Response> => {
      expect(init?.signal?.aborted).toBe(true);
      return Promise.reject(
        new DOMException("The operation was aborted.", "AbortError"),
      );
    };
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: fetchMock,
    });

    await expect(client.listBooks(controller.signal)).rejects.toThrow(
      "aborted",
    );
  });
});
```

## Plain JavaScript variant

For a JavaScript-only package, use this `jsconfig.json` to typecheck JavaScript with JSDoc. Keep the same module boundary and runtime checks, document the object shape with JSDoc, and run `tsc -p jsconfig.json`:

### `jsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "allowJs": true,
    "checkJs": true,
    "noEmit": true
  },
  "include": ["src/**/*.js"]
}
```

### `src/parse.js`

```js
// @ts-check
/** @typedef {'queued' | 'reading' | 'finished'} BookStatus */
/** @typedef {{ readonly id: string; readonly title: string; readonly author: string; readonly status: BookStatus }} Book */

/** @param {unknown} value @returns {value is BookStatus} */
export function isBookStatus(value) {
  return value === "queued" || value === "reading" || value === "finished";
}

/** @param {unknown} payload @returns {Book[]} */
export function parseBooks(payload) {
  if (!Array.isArray(payload)) throw new Error("Expected an array of books");
  return payload.map((item, index) => {
    if (typeof item !== "object" || item === null)
      throw new Error(`Invalid book at index ${index}`);
    const book = /** @type {Record<string, unknown>} */ (item);
    if (
      typeof book.id !== "string" ||
      typeof book.title !== "string" ||
      typeof book.author !== "string" ||
      !isBookStatus(book.status)
    ) {
      throw new Error(`Invalid book at index ${index}`);
    }
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      status: book.status,
    };
  });
}
```

## Verification

```bash
npm install
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
node --input-type=module -e "import('./dist/index.js').then(m => console.log(Object.keys(m).sort()))"
```

The CLI expects an HTTP service exposing `GET /books`; run `node dist/cli.js http://localhost:3000` against a local API when one is available. The test suite does not require network access.

## Extension exercises

- Add pagination with `URL`/`URLSearchParams`, validate the response envelope and reject non-integer page values before making the request.
- Add a retry policy only for idempotent reads and network/5xx failures; cap attempts, respect `Retry-After`, and test that caller cancellation stops backoff.
- Add a workspace package that consumes `reading-list` via its `exports` map and run the same tests against the built `dist/`, catching package-boundary drift.
- Upgrade TypeScript, Vitest, ESLint or Node following [upgrading.md](upgrading.md), then update this baseline and re-run all checks.
