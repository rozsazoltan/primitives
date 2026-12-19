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
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const UPSTREAM = "mariadb-corporation/ai-plugins"
const REF = process.env.UPSTREAM_REF ?? "main"
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const PACKAGE = "skills/mariadb"
const SOURCE = "opencode/dev-plugin/skills"
const CHECK = process.argv.includes("--check")

const headers = { accept: "application/vnd.github+json", "user-agent": "rozsazoltan-skills-sync" }
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function fetchJson(url) {
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`)
  return response.json()
}

async function fetchBuffer(url) {
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`)
  return Buffer.from(await response.arrayBuffer())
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

await main()
