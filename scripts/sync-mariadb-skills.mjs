#!/usr/bin/env node
/**
 * Regenerates the MariaDB skill package from mariadb-corporation/ai-plugins.
 *
 * Upstream skill folders under opencode/dev-plugin/skills/ are copied verbatim
 * into skills/mariadb/reference/<skill>/. Only skills/mariadb is written;
 * every other package is left alone. Upstream attribution is kept in the
 * generated router and NOTICE.md.
 *
 * Usage: node scripts/sync-mariadb-skills.mjs [--check]
 *   --check  exit 1 when the committed package differs from upstream
 */

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const UPSTREAM = "mariadb-corporation/ai-plugins"
const REF = process.env.UPSTREAM_REF ?? "main"
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const PACKAGE = "skills/mariadb"
const SOURCE = "opencode/dev-plugin/skills"
const CHECK = process.argv.includes("--check")

const headers = { accept: "application/vnd.github+json", "user-agent": "rozsazoltan-skills-sync" }
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const MAX_ATTEMPTS = 4
const BASE_RETRY_DELAY_MS = 1000
const MAX_RETRY_DELAY_MS = 10_000

export function isTransientStatus(status) {
  return status === 408 || status === 425 || status === 429 || status >= 500
}

function parseRetryAfter(value) {
  if (!value) return null
  const seconds = Number(value)
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000
  const timestamp = Date.parse(value)
  return Number.isNaN(timestamp) ? null : Math.max(0, timestamp - Date.now())
}

function retryDelayMs(attempt, response, random) {
  const retryAfter = parseRetryAfter(response?.headers?.get("retry-after"))
  if (retryAfter !== null) return Math.min(retryAfter, MAX_RETRY_DELAY_MS)
  const ceiling = Math.min(MAX_RETRY_DELAY_MS, BASE_RETRY_DELAY_MS * 2 ** (attempt - 1))
  return Math.round(ceiling * (0.5 + random() * 0.5))
}

export async function fetchWithRetry(url, read, {
  fetchImpl = fetch,
  sleep = (ms) => new Promise((resolveDelay) => setTimeout(resolveDelay, ms)),
  random = Math.random,
  warn = console.warn,
  attempts = MAX_ATTEMPTS,
} = {}) {
  for (let attempt = 1; ; attempt += 1) {
    let response
    let error
    try {
      response = await fetchImpl(url, { headers })
    } catch (caught) {
      error = caught
    }
    if (response?.ok) {
      try {
        return await read(response)
      } catch (caught) {
        error = caught
      }
    } else if (response) {
      error = new Error(`${response.status} ${response.statusText}: ${url}`)
      if (!isTransientStatus(response.status)) throw error
      await response.body?.cancel().catch(() => {})
    }
    if (attempt >= attempts) throw error
    const delay = retryDelayMs(attempt, response?.ok ? null : response, random)
    warn(`Retrying ${url} in ${delay}ms (attempt ${attempt + 1}/${attempts}): ${error.message}`)
    await sleep(delay)
  }
}

async function fetchJson(url) {
  return fetchWithRetry(url, (response) => response.json())
}

async function fetchBuffer(url) {
  return fetchWithRetry(url, async (response) => Buffer.from(await response.arrayBuffer()))
}

function parseFrontmatter(text) {
  if (!text.startsWith("---\n")) return {}
  const end = text.indexOf("\n---", 4)
  if (end === -1) return {}
  const values = {}
  for (const line of text.slice(4, end).split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!match) continue
    let value = match[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    values[match[1]] = value
  }
  return values
}

function oneLine(value) {
  return value.replace(/\s+/g, " ").replace(/\|/g, "\\|").trim()
}

function router(commit, skills) {
  const rows = skills.map((skill) => {
    const description = oneLine(skill.description || "Upstream skill.")
    return `| \`${skill.name}\` | ${description} | [SKILL.md](reference/${skill.name}/SKILL.md) |`
  })
  return `---
name: mariadb
description: MariaDB agent skills for SQL statements, functions, client tools, connectors, migrations, schema management, vector search and Laravel. ${skills.length} upstream skills. Read the matching reference before starting.
---

# MariaDB

Upstream: https://github.com/${UPSTREAM}/tree/${REF}/${SOURCE}
Synced from: \`${commit}\`

Read only the skill that matches the task. Do not load every reference.

The skills assume MariaDB 11.8 LTS unless a skill states another baseline.
See NOTICE.md in this repository for upstream sources and licensing.

| Skill | Use for | Read |
| --- | --- | --- |
${rows.join("\n")}
`
}

async function snapshot(base) {
  const files = new Map()
  const walk = async (relative) => {
    const root = join(base, relative)
    for (const item of await readdir(root, { withFileTypes: true })) {
      const path = `${relative}/${item.name}`
      if (item.isDirectory()) await walk(path)
      else files.set(path, await readFile(join(base, path)))
    }
  }
  try {
    await walk(PACKAGE)
  } catch (error) {
    if (error.code !== "ENOENT") throw error
  }
  return files
}

async function main() {
  const [tree, commit] = await Promise.all([
    fetchJson(`https://api.github.com/repos/${UPSTREAM}/git/trees/${REF}?recursive=1`),
    fetchJson(`https://api.github.com/repos/${UPSTREAM}/commits/${REF}`),
  ])
  if (tree.truncated) throw new Error("Upstream tree is truncated")

  const blobs = tree.tree.filter((entry) => entry.type === "blob")
  const prefix = `${SOURCE}/`
  const skills = []
  for (const entry of blobs) {
    const match = entry.path.match(/^opencode\/dev-plugin\/skills\/([^/]+)\/SKILL\.md$/)
    if (match) skills.push({ name: match[1], description: "" })
  }
  if (!skills.length) throw new Error(`No skills found under ${SOURCE}`)
  skills.sort((a, b) => a.name.localeCompare(b.name))

  const files = new Map()
  const jobs = []
  for (const skill of skills) {
    const skillPrefix = `${prefix}${skill.name}/`
    for (const entry of blobs) {
      if (!entry.path.startsWith(skillPrefix)) continue
      const relative = entry.path.slice(skillPrefix.length)
      jobs.push({
        skill,
        path: entry.path,
        destination: `${PACKAGE}/reference/${skill.name}/${relative}`,
      })
    }
  }

  for (let index = 0; index < jobs.length; index += 8) {
    const batch = jobs.slice(index, index + 8)
    const contents = await Promise.all(
      batch.map((job) => fetchBuffer(`https://raw.githubusercontent.com/${UPSTREAM}/${commit.sha}/${entryUrl(job.path)}`)),
    )
    for (let offset = 0; offset < batch.length; offset += 1) {
      const job = batch[offset]
      const content = contents[offset]
      files.set(job.destination, content)
      if (job.path.endsWith("/SKILL.md")) {
        job.skill.description = parseFrontmatter(content.toString("utf8")).description || ""
      }
    }
  }
  files.set(`${PACKAGE}/SKILL.md`, Buffer.from(router(commit.sha, skills)))

  const committed = await snapshot(ROOT)
  if (CHECK) {
    const drift = []
    for (const [path, content] of files) {
      const current = committed.get(path)
      if (!current) drift.push(`missing ${path}`)
      else if (!current.equals(content)) drift.push(`changed ${path}`)
    }
    for (const path of committed.keys()) if (!files.has(path)) drift.push(`extra ${path}`)
    if (drift.length) {
      for (const line of drift) console.error(line)
      throw new Error(`${drift.length} MariaDB files differ from upstream`)
    }
    console.log(`MariaDB skills are current: ${files.size} files`)
    return
  }

  await rm(join(ROOT, PACKAGE), { recursive: true, force: true })
  for (const [path, content] of files) {
    await mkdir(dirname(join(ROOT, path)), { recursive: true })
    await writeFile(join(ROOT, path), content)
  }
  console.log(`Synced ${files.size} files from ${UPSTREAM}@${commit.sha}`)
}

function entryUrl(path) {
  return path.split("/").map(encodeURIComponent).join("/")
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await main()
}
