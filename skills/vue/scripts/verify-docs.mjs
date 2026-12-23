#!/usr/bin/env node
import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name.startsWith('.')) continue
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await markdownFiles(fullPath))
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(fullPath)
  }
  return files
}

function localLinks(source) {
  const withoutFences = source.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
  const links = []
  const pattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
  for (const match of withoutFences.matchAll(pattern)) {
    const target = match[1]
    if (/^(?:[a-z]+:|\/\/|#)/i.test(target)) continue
    const pathname = target.split('#')[0]
    if (pathname) links.push(pathname)
  }
  return links
}

const files = await markdownFiles(root)
const errors = []
let linkCount = 0

for (const file of files) {
  const source = await readFile(file, 'utf8')
  for (const target of localLinks(source)) {
    linkCount += 1
    let decoded
    try {
      decoded = decodeURIComponent(target)
    } catch {
      errors.push(`${path.relative(root, file)}: invalid encoding in ${target}`)
      continue
    }
    const resolved = path.resolve(path.dirname(file), decoded)
    try {
      await access(resolved)
    } catch {
      errors.push(`${path.relative(root, file)}: missing ${target}`)
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(`Checked ${files.length} Markdown files and ${linkCount} local links.`)
