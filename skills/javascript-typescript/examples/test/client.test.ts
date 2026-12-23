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

  it.each([
    ["missing", undefined],
    ["underreported", "1"],
  ])(
    "rejects over-limit streamed bodies with %s Content-Length",
    async (_, contentLength) => {
      const response = new Response(
        " ".repeat(1_048_577),
        contentLength === undefined
          ? undefined
          : { headers: { "content-length": contentLength } },
      );
      const client = createReadingListClient({
        baseUrl: "https://example.test",
        fetch: () => Promise.resolve(response),
      });

      await expect(client.listBooks()).rejects.toThrow(
        "Response body exceeds 1048576 bytes",
      );
    },
  );

  it("rejects an oversized declared length before parsing", async () => {
    const response = new Response("[]", {
      headers: { "content-length": "1048577" },
    });
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: () => Promise.resolve(response),
    });

    await expect(client.listBooks()).rejects.toThrow(
      "Response body exceeds 1048576 bytes",
    );
  });

  it("rejects a negative declared length", async () => {
    const response = new Response("[]", {
      headers: { "content-length": "-1" },
    });
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: () => Promise.resolve(response),
    });

    await expect(client.listBooks()).rejects.toThrow("Invalid Content-Length");
  });

  it("decodes a UTF-8 character split across response chunks", async () => {
    const expected: Book[] = [
      { id: "2", title: "Café", author: "A", status: "reading" },
    ];
    const bytes = new TextEncoder().encode(JSON.stringify(expected));
    const splitAt = bytes.indexOf(0xc3) + 1;
    const response = new Response(
      new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(bytes.slice(0, splitAt));
          controller.enqueue(bytes.slice(splitAt));
          controller.close();
        },
      }),
    );
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: () => Promise.resolve(response),
    });

    await expect(client.listBooks()).resolves.toEqual(expected);
  });

  it("rejects incomplete UTF-8 at the end of the response", async () => {
    const response = new Response(
      new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new Uint8Array([0x5b, 0x5d, 0xc3]));
          controller.close();
        },
      }),
    );
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: () => Promise.resolve(response),
    });

    await expect(client.listBooks()).rejects.toThrow();
  });

  it("cancels the response stream when UTF-8 decoding fails", async () => {
    let cancelled = false;
    const response = new Response(
      new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new Uint8Array([0xff]));
        },
        cancel() {
          cancelled = true;
        },
      }),
    );
    const client = createReadingListClient({
      baseUrl: "https://example.test",
      fetch: () => Promise.resolve(response),
    });

    await expect(client.listBooks()).rejects.toThrow();
    expect(cancelled).toBe(true);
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
