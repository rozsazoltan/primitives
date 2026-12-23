import { readJsonBody } from "./client.js";
import type { FetchLike } from "./client.js";

export interface SyncReport {
  readonly operationId: string;
  readonly sourceId: string;
  readonly eventId: string;
  readonly reportedTotal: number;
  readonly observedAt: string;
}

export type SyncReceiptStatus = "accepted" | "duplicate";

export interface SyncReceipt {
  readonly operationId: string;
  readonly status: SyncReceiptStatus;
}

export type EventSyncState =
  | {
      readonly eventId: string;
      readonly decision: "empty";
      readonly officialTotal: null;
      readonly reports: readonly SyncReport[];
    }
  | {
      readonly eventId: string;
      readonly decision: "matching";
      readonly officialTotal: number;
      readonly reports: readonly SyncReport[];
    }
  | {
      readonly eventId: string;
      readonly decision: "disputed";
      readonly officialTotal: null;
      readonly reports: readonly SyncReport[];
    };

function sameReport(left: SyncReport, right: SyncReport): boolean {
  return (
    left.sourceId === right.sourceId &&
    left.eventId === right.eventId &&
    left.reportedTotal === right.reportedTotal &&
    left.observedAt === right.observedAt
  );
}

export class SyncLedger {
  readonly #reports = new Map<string, SyncReport>();

  receive(report: SyncReport): SyncReceipt {
    if (
      !Number.isSafeInteger(report.reportedTotal) ||
      report.reportedTotal < 0
    ) {
      throw new Error("reportedTotal must be a non-negative safe integer");
    }
    const existing = this.#reports.get(report.operationId);
    if (existing !== undefined) {
      if (!sameReport(existing, report)) {
        throw new Error("operationId reused with a different payload");
      }
      return { operationId: report.operationId, status: "duplicate" };
    }
    this.#reports.set(report.operationId, { ...report });
    return { operationId: report.operationId, status: "accepted" };
  }

  reportsFor(eventId: string): readonly SyncReport[] {
    return [...this.#reports.values()].filter(
      (report) => report.eventId === eventId,
    );
  }

  eventState(eventId: string): EventSyncState {
    const reports = this.reportsFor(eventId);
    const first = reports[0];
    if (first === undefined) {
      return { eventId, decision: "empty", officialTotal: null, reports };
    }
    const matching = reports.every(
      (report) => report.reportedTotal === first.reportedTotal,
    );
    if (matching) {
      return {
        eventId,
        decision: "matching",
        officialTotal: first.reportedTotal,
        reports,
      };
    }
    return { eventId, decision: "disputed", officialTotal: null, reports };
  }
}

export function parseSyncReceipt(
  payload: unknown,
  expectedOperationId: string,
): SyncReceipt {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("Invalid sync receipt");
  }
  const item = payload as Record<string, unknown>;
  if (item.operationId !== expectedOperationId) {
    throw new Error("Sync receipt operationId mismatch");
  }
  if (item.status !== "accepted" && item.status !== "duplicate") {
    throw new Error("Invalid sync receipt status");
  }
  return { operationId: expectedOperationId, status: item.status };
}

export interface SyncClientOptions {
  readonly baseUrl: string;
  readonly fetch?: FetchLike;
  readonly timeoutMs?: number;
  readonly maxAttempts?: number;
  readonly retryDelayMs?: number;
  readonly sleep?: (delayMs: number, signal?: AbortSignal) => Promise<void>;
}

export interface SyncClient {
  sendReport(report: SyncReport, signal?: AbortSignal): Promise<SyncReceipt>;
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

function abortError(reason: unknown): Error {
  if (reason instanceof Error) return reason;
  const error = new Error(
    typeof reason === "string" ? reason : "The operation was aborted.",
  );
  error.name = "AbortError";
  return error;
}

function sleepWithSignal(delayMs: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(abortError(signal.reason));
  }
  return new Promise<void>((resolve, reject) => {
    function onAbort(): void {
      clearTimeout(timer);
      reject(abortError(signal?.reason));
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, delayMs);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export function createSyncClient(options: SyncClientOptions): SyncClient {
  const fetcher: FetchLike = options.fetch ?? globalThis.fetch.bind(globalThis);
  const baseUrl = options.baseUrl.replace(/\/$/, "");
  const timeoutMs = options.timeoutMs ?? 5_000;
  const maxAttempts = options.maxAttempts ?? 3;
  const retryDelayMs = options.retryDelayMs ?? 250;
  const sleep = options.sleep ?? sleepWithSignal;

  if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
    throw new Error("maxAttempts must be a positive integer");
  }
  if (!Number.isInteger(retryDelayMs) || retryDelayMs < 0) {
    throw new Error("retryDelayMs must be a non-negative integer");
  }

  return {
    async sendReport(report, signal) {
      const body = JSON.stringify(report);
      const headers = {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Idempotency-Key": report.operationId,
      };
      let lastError: Error | undefined;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        const timeout = AbortSignal.timeout(timeoutMs);
        const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
        let response: Response;
        try {
          response = await fetcher(`${baseUrl}/reports`, {
            method: "POST",
            headers,
            body,
            signal: combined,
          });
        } catch (error) {
          if (signal?.aborted) throw error;
          lastError = error instanceof Error ? error : new Error(String(error));
          if (attempt < maxAttempts) {
            await sleep(retryDelayMs, signal);
          }
          continue;
        }

        if (response.ok) {
          return parseSyncReceipt(
            await readJsonBody(response),
            report.operationId,
          );
        }

        void response.body?.cancel().catch(() => undefined);
        const httpError = new Error(
          `Sync request failed with HTTP ${response.status}`,
        );
        if (!isRetryableStatus(response.status)) throw httpError;
        lastError = httpError;
        if (attempt < maxAttempts) {
          await sleep(retryDelayMs, signal);
        }
      }

      throw lastError ?? new Error("Sync request failed");
    },
  };
}
