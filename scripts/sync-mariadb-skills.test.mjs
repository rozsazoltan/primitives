import assert from "node:assert/strict"
import test from "node:test"
import { fetchWithRetry } from "./sync-mariadb-skills.mjs"

const url = "https://example.test/skill.md"
const readText = (response) => response.text()

test("retries transient HTTP responses until a request succeeds", async () => {
  let calls = 0
  const waits = []
  const warnings = []
  const result = await fetchWithRetry(url, readText, {
    fetchImpl: async () => {
      calls += 1
      if (calls === 1) return new Response("busy", { status: 503 })
      if (calls === 2) return new Response("limited", { status: 429 })
      return new Response("ok", { status: 200 })
    },
    sleep: async (ms) => waits.push(ms),
    random: () => 0,
    warn: (message) => warnings.push(message),
  })

  assert.equal(result, "ok")
  assert.equal(calls, 3)
  assert.deepEqual(waits, [500, 1000])
  assert.equal(warnings.length, 2)
})

test("honors Retry-After without exceeding the delay cap", async () => {
  let calls = 0
  const waits = []
  const result = await fetchWithRetry(url, readText, {
    fetchImpl: async () => {
      calls += 1
      return calls === 1
        ? new Response("limited", { status: 429, headers: { "retry-after": "60" } })
        : new Response("ok", { status: 200 })
    },
    sleep: async (ms) => waits.push(ms),
    random: () => 0,
    warn: () => {},
  })

  assert.equal(result, "ok")
  assert.deepEqual(waits, [10_000])
})

test("retries network errors", async () => {
  let calls = 0
  const waits = []
  const result = await fetchWithRetry(url, readText, {
    fetchImpl: async () => {
      calls += 1
      if (calls === 1) throw new TypeError("fetch failed")
      return new Response("ok", { status: 200 })
    },
    sleep: async (ms) => waits.push(ms),
    random: () => 0,
    warn: () => {},
  })

  assert.equal(result, "ok")
  assert.equal(calls, 2)
  assert.deepEqual(waits, [500])
})

test("retries response body read failures", async () => {
  let reads = 0
  const waits = []
  const result = await fetchWithRetry(url, async (response) => {
    reads += 1
    if (reads === 1) throw new TypeError("terminated")
    return response.text()
  }, {
    fetchImpl: async () => new Response("ok", { status: 200 }),
    sleep: async (ms) => waits.push(ms),
    random: () => 0,
    warn: () => {},
  })

  assert.equal(result, "ok")
  assert.equal(reads, 2)
  assert.deepEqual(waits, [500])
})

test("stops after the attempt budget and keeps the last error", async () => {
  let calls = 0
  const waits = []
  await assert.rejects(
    fetchWithRetry(url, readText, {
      fetchImpl: async () => {
        calls += 1
        return new Response("unavailable", { status: 503, statusText: "Service Unavailable" })
      },
      sleep: async (ms) => waits.push(ms),
      random: () => 0,
      warn: () => {},
    }),
    /503 Service Unavailable: https:\/\/example\.test\/skill\.md/,
  )

  assert.equal(calls, 4)
  assert.deepEqual(waits, [500, 1000, 2000])
})

test("does not retry non-transient HTTP errors", async () => {
  let calls = 0
  const waits = []
  await assert.rejects(
    fetchWithRetry(url, readText, {
      fetchImpl: async () => {
        calls += 1
        return new Response("missing", { status: 404, statusText: "Not Found" })
      },
      sleep: async (ms) => waits.push(ms),
      warn: () => {},
    }),
    /404 Not Found: https:\/\/example\.test\/skill\.md/,
  )

  assert.equal(calls, 1)
  assert.deepEqual(waits, [])
})
