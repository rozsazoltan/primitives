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

// Match this cap to the endpoint's documented maximum payload.
const MAX_RESPONSE_BYTES = 1_048_576;

export async function readJsonBody(response: Response): Promise<unknown> {
  const contentLength = response.headers.get("content-length");
  if (contentLength !== null) {
    const declaredBytes = Number(contentLength);
    if (!/^\d+$/.test(contentLength) || !Number.isSafeInteger(declaredBytes)) {
      void response.body?.cancel().catch(() => undefined);
      throw new Error("Invalid Content-Length");
    }
    if (declaredBytes > MAX_RESPONSE_BYTES) {
      void response.body?.cancel().catch(() => undefined);
      throw new Error(`Response body exceeds ${MAX_RESPONSE_BYTES} bytes`);
    }
  }

  // Node's fetch stream types erase the byte chunk type.
  const reader = response.body?.getReader() as
    ReadableStreamDefaultReader<Uint8Array> | undefined;
  if (!reader) throw new Error("Response body is empty");

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_RESPONSE_BYTES) {
        throw new Error(`Response body exceeds ${MAX_RESPONSE_BYTES} bytes`);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } catch (error) {
    void reader.cancel().catch(() => undefined);
    throw error;
  } finally {
    reader.releaseLock();
  }

  return JSON.parse(text);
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
      return parseBooks(await readJsonBody(response));
    },
  };
}
