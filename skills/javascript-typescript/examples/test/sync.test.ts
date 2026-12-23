import { describe, expect, it } from "vitest";
import type { FetchLike } from "../src/client.js";
import { createSyncClient, parseSyncReceipt, SyncLedger } from "../src/sync.js";
import type { SyncReceiptStatus, SyncReport } from "../src/sync.js";

const report: SyncReport = {
  operationId: "op-1",
  sourceId: "device-a",
  eventId: "event-7",
  reportedTotal: 10,
  observedAt: "2026-12-23T08:00:00Z",
};

function receiptResponse(
  status: SyncReceiptStatus,
  operationId = "op-1",
): Response {
  return new Response(JSON.stringify({ operationId, status }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("SyncLedger", () => {
  it("returns the prior receipt for the same operation ID and payload", () => {
    const ledger = new SyncLedger();

    expect(ledger.receive(report)).toEqual({
      operationId: "op-1",
      status: "accepted",
    });
    expect(ledger.receive({ ...report })).toEqual({
      operationId: "op-1",
      status: "duplicate",
    });
    expect(ledger.reportsFor("event-7")).toHaveLength(1);
    expect(ledger.eventState("event-7")).toMatchObject({
      decision: "matching",
      officialTotal: 10,
    });
  });

  it("rejects a changed payload under the same operation ID", () => {
    const ledger = new SyncLedger();
    ledger.receive(report);

    expect(() => ledger.receive({ ...report, reportedTotal: 11 })).toThrow(
      "operationId reused with a different payload",
    );
    expect(ledger.reportsFor("event-7")).toHaveLength(1);
  });

  it("keeps independent matching reports without summing them", () => {
    const ledger = new SyncLedger();
    ledger.receive(report);
    expect(
      ledger.receive({
        ...report,
        operationId: "op-2",
        sourceId: "device-b",
      }).status,
    ).toBe("accepted");

    const state = ledger.eventState("event-7");
    expect(state.decision).toBe("matching");
    expect(state.officialTotal).toBe(10);
    expect(state.reports).toHaveLength(2);
  });

  it("marks conflicting independent reports disputed without choosing a total", () => {
    const ledger = new SyncLedger();
    ledger.receive(report);
    ledger.receive({
      ...report,
      operationId: "op-2",
      sourceId: "device-b",
      reportedTotal: 11,
    });

    const state = ledger.eventState("event-7");
    expect(state.decision).toBe("disputed");
    expect(state.officialTotal).toBeNull();
    expect(state.reports.map((item) => item.reportedTotal).sort()).toEqual([
      10, 11,
    ]);
  });
});

describe("parseSyncReceipt", () => {
  it("rejects mismatched identities and unknown statuses", () => {
    expect(() =>
      parseSyncReceipt({ operationId: "op-2", status: "accepted" }, "op-1"),
    ).toThrow("Sync receipt operationId mismatch");
    expect(() =>
      parseSyncReceipt({ operationId: "op-1", status: "pending" }, "op-1"),
    ).toThrow("Invalid sync receipt status");
  });
});

describe("createSyncClient", () => {
  it("retries retryable failures with the same operation identity", async () => {
    const calls: Array<{ url: string; init: RequestInit | undefined }> = [];
    const sleeps: number[] = [];
    const client = createSyncClient({
      baseUrl: "https://example.test/",
      maxAttempts: 3,
      retryDelayMs: 25,
      sleep: (delayMs) => {
        sleeps.push(delayMs);
        return Promise.resolve();
      },
      fetch: (url, init) => {
        calls.push({ url, init });
        if (calls.length === 1) {
          return Promise.resolve(new Response("busy", { status: 503 }));
        }
        return Promise.resolve(receiptResponse("accepted"));
      },
    });

    await expect(client.sendReport(report)).resolves.toEqual({
      operationId: "op-1",
      status: "accepted",
    });

    expect(calls).toHaveLength(2);
    expect(sleeps).toEqual([25]);
    expect(calls[0]?.url).toBe("https://example.test/reports");
    expect(calls[1]?.url).toBe("https://example.test/reports");
    expect(calls[0]?.init?.method).toBe("POST");
    expect(calls[0]?.init?.body).toBe(JSON.stringify(report));
    expect(calls[1]?.init?.body).toBe(JSON.stringify(report));
    expect(
      new Headers(calls[0]?.init?.headers ?? {}).get("idempotency-key"),
    ).toBe("op-1");
    expect(
      new Headers(calls[1]?.init?.headers ?? {}).get("idempotency-key"),
    ).toBe("op-1");
  });

  it("does not retry non-retryable responses", async () => {
    let calls = 0;
    let sleeps = 0;
    const client = createSyncClient({
      baseUrl: "https://example.test",
      fetch: () => {
        calls += 1;
        return Promise.resolve(new Response("conflict", { status: 409 }));
      },
      sleep: () => {
        sleeps += 1;
        return Promise.resolve();
      },
    });

    await expect(client.sendReport(report)).rejects.toThrow("HTTP 409");
    expect(calls).toBe(1);
    expect(sleeps).toBe(0);
  });

  it("stops after the configured attempt budget", async () => {
    let calls = 0;
    let sleeps = 0;
    const client = createSyncClient({
      baseUrl: "https://example.test",
      maxAttempts: 2,
      fetch: () => {
        calls += 1;
        return Promise.resolve(new Response("unavailable", { status: 500 }));
      },
      sleep: () => {
        sleeps += 1;
        return Promise.resolve();
      },
    });

    await expect(client.sendReport(report)).rejects.toThrow("HTTP 500");
    expect(calls).toBe(2);
    expect(sleeps).toBe(1);
  });

  it("propagates caller cancellation during retry backoff", async () => {
    const controller = new AbortController();
    let calls = 0;
    let sawSignal: AbortSignal | undefined;
    const client = createSyncClient({
      baseUrl: "https://example.test",
      fetch: () => {
        calls += 1;
        return Promise.reject(new TypeError("network down"));
      },
      sleep: (_delayMs, signal) => {
        sawSignal = signal;
        controller.abort();
        return Promise.reject(
          new DOMException("The operation was aborted.", "AbortError"),
        );
      },
    });

    await expect(client.sendReport(report, controller.signal)).rejects.toThrow(
      "aborted",
    );
    expect(calls).toBe(1);
    expect(sawSignal).toBe(controller.signal);
  });

  it("deduplicates a lost acknowledgement without merging independent reports", async () => {
    const ledger = new SyncLedger();
    const independent: SyncReport = {
      ...report,
      operationId: "op-2",
      sourceId: "device-b",
    };
    let deliveries = 0;
    const fetcher: FetchLike = (_url, init) => {
      if (typeof init?.body !== "string") {
        throw new Error("Expected a JSON string body");
      }
      const payload = JSON.parse(init.body) as SyncReport;
      const receipt = ledger.receive(payload);
      deliveries += 1;
      if (deliveries === 1) {
        return Promise.reject(new TypeError("socket reset after write"));
      }
      return Promise.resolve(
        receiptResponse(receipt.status, receipt.operationId),
      );
    };
    const client = createSyncClient({
      baseUrl: "https://example.test",
      fetch: fetcher,
      sleep: () => Promise.resolve(),
    });

    await expect(client.sendReport(report)).resolves.toEqual({
      operationId: "op-1",
      status: "duplicate",
    });
    await expect(client.sendReport(independent)).resolves.toEqual({
      operationId: "op-2",
      status: "accepted",
    });

    const state = ledger.eventState("event-7");
    expect(state.decision).toBe("matching");
    expect(state.officialTotal).toBe(10);
    expect(state.reports).toHaveLength(2);
  });
});
