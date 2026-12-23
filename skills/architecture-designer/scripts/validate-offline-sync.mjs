#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const defaultFixture = resolve(scriptDir, "../examples/offline-sync-cases.json");
const fixturePath = resolve(process.argv[2] ?? defaultFixture);
const modes = new Set(["automatic", "review-only"]);

function stableStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(",")}]`;
  }
  if (value !== null && typeof value === "object") {
    const keys = Object.keys(value).sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

function loadFixture(path) {
  let fixture;
  try {
    fixture = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`cannot read fixture ${path}: ${error.message}`);
  }
  if (fixture?.schemaVersion !== 1) {
    throw new Error("fixture schemaVersion must be 1");
  }
  if (!Array.isArray(fixture.cases) || fixture.cases.length === 0) {
    throw new Error("fixture cases must be a non-empty array");
  }
  const ids = new Set();
  for (const testCase of fixture.cases) {
    if (!testCase || typeof testCase.id !== "string" || ids.has(testCase.id)) {
      throw new Error("every case needs a unique string id");
    }
    ids.add(testCase.id);
    if (!modes.has(testCase.mode)) {
      throw new Error(`${testCase.id}: mode must be automatic or review-only`);
    }
    const auth = testCase.authorization;
    if (
      !auth ||
      !Array.isArray(auth.allowedTenants) ||
      !Array.isArray(auth.allowedPrincipals) ||
      !Array.isArray(auth.reviewers)
    ) {
      throw new Error(`${testCase.id}: authorization needs allowedTenants, allowedPrincipals and reviewers`);
    }
    if (
      !Array.isArray(testCase.operations) ||
      !Array.isArray(testCase.expected?.outcomes) ||
      !Array.isArray(testCase.expected?.events)
    ) {
      throw new Error(`${testCase.id}: operations and expected outcomes/events must be arrays`);
    }
    if (testCase.operations.length !== testCase.expected.outcomes.length) {
      throw new Error(`${testCase.id}: operations and expected.outcomes length differ`);
    }
  }
  return fixture;
}

function isAuthorized(testCase, actor, permission) {
  const auth = testCase.authorization;
  if (
    !actor ||
    typeof actor.principalId !== "string" ||
    typeof actor.tenantId !== "string" ||
    !auth.allowedTenants.includes(actor.tenantId) ||
    !auth.allowedPrincipals.includes(actor.principalId)
  ) {
    return false;
  }
  return permission !== "review" || auth.reviewers.includes(actor.principalId);
}

function reportProvenance(operation) {
  return {
    operationId: operation.operationId,
    principalId: operation.actor.principalId,
    tenantId: operation.actor.tenantId,
    author: operation.report.author,
    source: operation.report.source,
    count: operation.report.count,
    observationTime: operation.report.observationTime,
    syncTime: operation.syncTime
  };
}

function decisionProvenance(operation) {
  return {
    actor: operation.actor.principalId,
    tenantId: operation.actor.tenantId,
    decision: operation.decision,
    targetOperationId: operation.targetOperationId,
    reason: operation.reason,
    decidedAt: operation.decidedAt
  };
}

function eventProvenance(event) {
  return {
    reports: event.reports.map((report) => ({ ...report })),
    decisions: event.decisions.map((decision) => ({ ...decision }))
  };
}

function makeOutcome(operation, event, fields) {
  return {
    operationId: operation.operationId,
    httpStatus: fields.httpStatus,
    outcome: fields.outcome,
    disposition: fields.disposition,
    eventId: event ? event.eventId : null,
    officialTotal: event ? event.officialTotal : null,
    eventState: event ? event.eventState : null,
    reviewRevision: event ? event.reviewRevision : null,
    reportStored: fields.reportStored ?? false,
    provenance: event ? eventProvenance(event) : null
  };
}

function applySubmit(testCase, state, operation) {
  if (!isAuthorized(testCase, operation.actor, "write")) {
    return makeOutcome(operation, null, {
      httpStatus: 403,
      outcome: "rejected",
      disposition: "unauthorized"
    });
  }

  const receiptKey = `${operation.actor.tenantId}\u0000${operation.actor.principalId}\u0000${operation.operationId}`;
  const payloadKey = stableStringify({
    baseVersion: operation.baseVersion,
    report: operation.report
  });
  const priorReceipt = state.receipts.get(receiptKey);

  if (priorReceipt) {
    const event = state.events.get(priorReceipt.eventId) ?? null;
    if (priorReceipt.payloadKey === payloadKey) {
      return makeOutcome(operation, event, {
        httpStatus: 200,
        outcome: "replayed",
        disposition: "retry"
      });
    }
    return makeOutcome(operation, event, {
      httpStatus: 409,
      outcome: "rejected",
      disposition: "changed_payload"
    });
  }

  const { report } = operation;
  let event = state.events.get(report.eventId);
  if (!event) {
    event = {
      eventId: report.eventId,
      animalId: report.animalId,
      cycle: report.cycle,
      observationWindow: report.observationWindow,
      officialTotal: null,
      eventState: "pending",
      reviewRevision: 0,
      reports: [],
      decisions: []
    };
    state.events.set(report.eventId, event);
  }

  const retained = reportProvenance(operation);
  state.receipts.set(receiptKey, { payloadKey, eventId: report.eventId });

  if (testCase.mode === "review-only") {
    event.reports.push(retained);
    event.reviewRevision += 1;
    event.eventState = "pending";
    return makeOutcome(operation, event, {
      httpStatus: 202,
      outcome: "pending_review",
      disposition: "pending",
      reportStored: true
    });
  }

  if (event.officialTotal === null) {
    event.reports.push(retained);
    event.reviewRevision += 1;
    event.officialTotal = report.count;
    event.eventState = "accepted";
    return makeOutcome(operation, event, {
      httpStatus: 200,
      outcome: "accepted",
      disposition: "new_report",
      reportStored: true
    });
  }

  if (event.eventState === "accepted" && report.count === event.officialTotal) {
    event.reports.push(retained);
    event.reviewRevision += 1;
    return makeOutcome(operation, event, {
      httpStatus: 200,
      outcome: "accepted",
      disposition: "confirmation",
      reportStored: true
    });
  }

  event.reports.push(retained);
  event.reviewRevision += 1;
  event.eventState = "disputed";
  return makeOutcome(operation, event, {
    httpStatus: 200,
    outcome: "disputed",
    disposition: "discrepancy",
    reportStored: true
  });
}

function applyReview(testCase, state, operation) {
  if (!isAuthorized(testCase, operation.actor, "review")) {
    return makeOutcome(operation, null, {
      httpStatus: 403,
      outcome: "rejected",
      disposition: "unauthorized"
    });
  }

  const event = state.events.get(operation.eventId) ?? null;
  if (!event) {
    return makeOutcome(operation, null, {
      httpStatus: 404,
      outcome: "rejected",
      disposition: "unknown_event"
    });
  }

  if (operation.decision !== "confirm") {
    return makeOutcome(operation, event, {
      httpStatus: 422,
      outcome: "rejected",
      disposition: "unsupported_decision"
    });
  }

  if (operation.ifMatch !== `review-${event.reviewRevision}`) {
    return makeOutcome(operation, event, {
      httpStatus: 412,
      outcome: "rejected",
      disposition: "stale_review"
    });
  }

  const target = event.reports.find(
    (report) => report.operationId === operation.targetOperationId
  );
  if (!target) {
    return makeOutcome(operation, event, {
      httpStatus: 409,
      outcome: "rejected",
      disposition: "missing_target"
    });
  }

  event.officialTotal = target.count;
  event.eventState = "accepted";
  event.reviewRevision += 1;
  event.decisions.push(decisionProvenance(operation));
  return makeOutcome(operation, event, {
    httpStatus: 200,
    outcome: "accepted",
    disposition: "approved"
  });
}

function summarizeEvents(state) {
  return [...state.events.values()]
    .sort((left, right) => left.eventId.localeCompare(right.eventId))
    .map((event) => ({
      eventId: event.eventId,
      animalId: event.animalId,
      cycle: event.cycle,
      observationWindow: event.observationWindow,
      officialTotal: event.officialTotal,
      eventState: event.eventState,
      reviewRevision: event.reviewRevision,
      provenance: eventProvenance(event)
    }));
}

function runCase(testCase) {
  const state = { events: new Map(), receipts: new Map() };
  const outcomes = testCase.operations.map((operation) => {
    if (operation.action === "submit") {
      return applySubmit(testCase, state, operation);
    }
    if (operation.action === "review") {
      return applyReview(testCase, state, operation);
    }
    throw new Error(`${testCase.id}: unknown action ${operation.action}`);
  });
  return { outcomes, events: summarizeEvents(state) };
}

function findFirstDiff(expected, actual, path = "$") {
  if (stableStringify(expected) === stableStringify(actual)) {
    return null;
  }
  if (Array.isArray(expected) && Array.isArray(actual)) {
    const length = Math.max(expected.length, actual.length);
    for (let index = 0; index < length; index += 1) {
      const diff = findFirstDiff(expected[index], actual[index], `${path}[${index}]`);
      if (diff) return diff;
    }
  }
  if (
    expected !== null &&
    actual !== null &&
    typeof expected === "object" &&
    typeof actual === "object" &&
    !Array.isArray(expected) &&
    !Array.isArray(actual)
  ) {
    const keys = [...new Set([...Object.keys(expected), ...Object.keys(actual)])].sort();
    for (const key of keys) {
      if (
        !(key in expected) ||
        !(key in actual) ||
        stableStringify(expected[key]) !== stableStringify(actual[key])
      ) {
        const diff = findFirstDiff(expected[key], actual[key], `${path}.${key}`);
        if (diff) return diff;
      }
    }
  }
  return { path, expected, actual };
}

function main() {
  const fixture = loadFixture(fixturePath);
  let failures = 0;
  for (const testCase of fixture.cases) {
    const actual = runCase(testCase);
    const expected = {
      outcomes: testCase.expected.outcomes,
      events: testCase.expected.events
    };
    const diff = findFirstDiff(expected, actual);
    if (diff) {
      failures += 1;
      console.error(`FAIL ${testCase.id}`);
      console.error(
        `  ${diff.path}: expected ${JSON.stringify(diff.expected)}, got ${JSON.stringify(diff.actual)}`
      );
    } else {
      console.log(`PASS ${testCase.id}`);
    }
  }
  if (failures > 0) {
    console.error(`FAILED ${failures} of ${fixture.cases.length} cases`);
    process.exitCode = 1;
    return;
  }
  console.log(`Validated ${fixture.cases.length} offline-sync cases: ${fixturePath}`);
}

try {
  main();
} catch (error) {
  console.error(`ERROR ${error.message}`);
  process.exitCode = 1;
}
