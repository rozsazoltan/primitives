import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"

const REPO = "MengTo/Skills"
const BRANCH = "main"
const SKILLS_ROOT = "skills"
const CHECK = process.argv.includes("--check")

const CATEGORIES = {
  "3d": "Three.js scenes, materials, lighting, cameras and procedural environments.",
  codex: "Codex workflows, prompts and agent task patterns.",
  "game-combat": "Combat feel, timing, feedback and encounter design.",
  "game-development": "Game systems, levels, mechanics and production workflows.",
  illustration: "Illustration composition, style and image-making workflows.",
  "mac-development": "Native Mac app development workflows.",
  media: "Media production, audio and asset workflows.",
  "procedural-film": "Procedural film, animation and generated sequences.",
  ui: "Interface layout, components and interaction design.",
  "video-editing": "Video editing, pacing, transitions and post-production.",
  "web-design": "Web layout, styling, responsive behavior and landing pages.",
  workflow: "Reusable agent and project workflows.",
}

const headers = { "User-Agent": "rozsazoltan-primitives-sync" }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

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

function rawUrl(path, ref = BRANCH) {
  return `https://raw.githubusercontent.com/${REPO}/${ref}/${encodeURI(path)}`
}

function parseFrontmatter(text) {
  if (!text.startsWith("---\n")) return {}
  const end = text.indexOf("\n---", 4)
  if (end === -1) return {}
  const lines = text.slice(4, end).split("\n")
  const values = {}
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!match) continue
    let value = match[2].trim()
    if (value === ">" || value === "|") {
      const folded = []
      for (index += 1; index < lines.length && /^\s+/.test(lines[index]); index += 1) {
        folded.push(lines[index].trim())
      }
      index -= 1
      value = folded.join(value === ">" ? " " : "\n")
    }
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

function router(category, commit, skills) {
  const rows = skills.map((skill) => {
    const description = oneLine(skill.description || "Upstream skill.")
    return `| \`${skill.name}\` | ${description} | [SKILL.md](reference/${skill.name}/SKILL.md) |`
  })
  return `---
name: mengto-${category}
description: MengTo ${category} skills. ${CATEGORIES[category]} ${skills.length} upstream skills. Read the matching reference before starting.
---

# MengTo ${category}

Upstream: https://github.com/${REPO}/tree/${BRANCH}/agent-skills/${category}  
Synced from: \`${commit}\`

Read only the skill that matches the task. Do not load every reference.

| Skill | Use for | Read |
| --- | --- | --- |
${rows.join("\n")}

Upstream scripts, demos and assets are omitted. If a skill needs one, open its upstream folder.
`
}

function destination(category, skill, path) {
  const prefix = `agent-skills/${category}/${skill.name}/`
  return `skills/mengto-${category}/reference/${skill.name}/${path.slice(prefix.length)}`
}

async function walk(root) {
  const result = []
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name)
    if (entry.isDirectory()) result.push(...(await walk(path)))
    else if (entry.isFile()) result.push(path)
  }
  return result
}

async function main() {
  const [tree, commit] = await Promise.all([
    fetchJson(`https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`),
    fetchJson(`https://api.github.com/repos/${REPO}/commits/${BRANCH}`),
  ])
  if (tree.truncated) throw new Error("Upstream tree is truncated")

  const blobs = tree.tree.filter((entry) => entry.type === "blob")
  const skills = new Map()
  for (const category of Object.keys(CATEGORIES)) skills.set(category, [])

  for (const entry of blobs) {
    const match = entry.path.match(/^agent-skills\/([^/]+)\/([^/]+)\/SKILL\.md$/)
    if (!match || !skills.has(match[1])) continue
    skills.get(match[1]).push({ name: match[2], path: entry.path, description: "" })
  }

  for (const category of Object.keys(CATEGORIES)) {
    if (!skills.get(category).length) throw new Error(`No skills found for ${category}`)
    skills.get(category).sort((a, b) => a.name.localeCompare(b.name))
  }

  const files = new Map()
  const jobs = []
  for (const [category, categorySkills] of skills) {
    for (const skill of categorySkills) {
      const prefix = `agent-skills/${category}/${skill.name}/`
      for (const entry of blobs) {
        if (!entry.path.startsWith(prefix)) continue
        const relative = entry.path.slice(prefix.length)
        if (relative !== "SKILL.md" && relative !== "REFERENCES.md" && !relative.startsWith("references/")) continue
        jobs.push({ category, skill, path: entry.path, destination: destination(category, skill, entry.path) })
      }
    }
  }

  for (let index = 0; index < jobs.length; index += 8) {
    const batch = jobs.slice(index, index + 8)
    const contents = await Promise.all(batch.map((job) => fetchBuffer(rawUrl(job.path, commit.sha))))
    for (let offset = 0; offset < batch.length; offset += 1) {
      const job = batch[offset]
      const content = contents[offset]
      files.set(job.destination, content)
      if (job.path.endsWith("/SKILL.md")) {
        job.skill.description = parseFrontmatter(content.toString("utf8")).description || ""
      }
    }
  }

  for (const [category, categorySkills] of skills) {
    files.set(`skills/mengto-${category}/SKILL.md`, Buffer.from(router(category, commit.sha, categorySkills)))
  }

  const existing = []
  for (const entry of await readdir(SKILLS_ROOT, { withFileTypes: true })) {
    if (!entry.isDirectory() || !entry.name.startsWith("mengto-")) continue
    existing.push(...(await walk(join(SKILLS_ROOT, entry.name))))
  }

  const drift = []
  for (const [path, content] of files) {
    try {
      const current = await readFile(path)
      if (!current.equals(content)) drift.push(`changed ${path}`)
    } catch {
      drift.push(`missing ${path}`)
    }
  }
  for (const path of existing) {
    if (!files.has(path)) drift.push(`extra ${path}`)
  }

  if (CHECK) {
    if (drift.length) {
      for (const line of drift) console.error(line)
      throw new Error(`${drift.length} MengTo files differ from upstream`)
    }
    console.log(`MengTo skills are current: ${files.size} files`)
    return
  }

  for (const entry of await readdir(SKILLS_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name.startsWith("mengto-")) {
      await rm(join(SKILLS_ROOT, entry.name), { recursive: true, force: true })
    }
  }
  for (const [path, content] of files) {
    await mkdir(dirname(path), { recursive: true })
    await writeFile(path, content)
  }
  console.log(`Synced ${files.size} files from ${REPO}@${commit.sha}`)
}

await main()
