#!/usr/bin/env node
/**
 * Read-only Tailwind CSS project, plugin, utility and loading-relationship map.
 *
 * Usage: node scripts/tailwind-map.mjs [project-root] [--json]
 * Exit codes: 0 report produced, 2 invalid arguments or project path.
 */

import { readFile, readdir, stat } from "node:fs/promises"
import path from "node:path"
import process from "node:process"

const TOOL = { name: "tailwind-map", version: "2.0.0" }
const MAX_DEPTH = 12
const MAX_ENTRIES = 50000
const MAX_CSS_BYTES = 1_000_000
const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "out",
  "coverage",
  ".next",
  ".nuxt",
  ".output",
  ".svelte-kit",
  ".astro",
  ".turbo",
  ".cache",
  ".parcel-cache",
  "vendor",
])
const LOCKFILE_MANAGERS = new Map([
  ["package-lock.json", "npm"],
  ["npm-shrinkwrap.json", "npm"],
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
])
const CONFIG_PATTERN = /^(?:vite|postcss|tailwind|astro|nuxt|svelte|webpack|rsbuild|nitro|angular|react-router|remix)\.config\.[cm]?[jt]s$/
const TAILWIND_DEPENDENCY = /^(?:tailwindcss|@tailwindcss\/.+)$/
const DEPENDENCY_FIELDS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
]
const USAGE = `Usage: node scripts/tailwind-map.mjs [project-root] [--json]

Read-only Tailwind CSS project map. Scans package manifests, lockfiles, CSS entries,
JavaScript/TypeScript plugin modules and adapter config files, then prints a
deterministic map of final apps, plugins, utilities and loading relationships.
No files are written and no build or package-manager command is run.

Options:
  --json      Print the structured map as JSON.
  -h, --help  Show this help.

Exit codes:
  0  Map produced (warnings are reported in the output).
  2  Invalid arguments or project path.
`

class CliError extends Error {
  constructor(message) {
    super(message)
    this.exitCode = 2
  }
}

function byCodePoint(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

function toPosix(value) {
  return value.split(path.sep).join("/")
}

function relativePath(root, absolutePath) {
  const relative = path.relative(root, absolutePath)
  return relative ? toPosix(relative) : "."
}

function collapseWhitespace(value) {
  return value.replace(/\s+/g, " ").trim()
}

function parseArgs(argv) {
  let json = false
  let help = false
  let rootArg = null
  for (const arg of argv) {
    if (arg === "--json") json = true
    else if (arg === "--help" || arg === "-h") help = true
    else if (arg.startsWith("-")) throw new CliError(`Unknown option: ${arg}`)
    else if (rootArg !== null) throw new CliError(`Unexpected extra argument: ${arg}`)
    else rootArg = arg
  }
  return { json, help, root: path.resolve(rootArg ?? ".") }
}

async function walkFiles(root) {
  const files = []
  let visited = 0
  let truncated = false
  const stack = [{ dir: root, rel: "", depth: 0 }]
  while (stack.length && !truncated) {
    const { dir, rel, depth } = stack.pop()
    let entries
    try {
      entries = await readdir(dir, { withFileTypes: true })
    } catch {
      continue
    }
    entries.sort((a, b) => byCodePoint(a.name, b.name))
    for (const entry of entries) {
      visited += 1
      if (visited > MAX_ENTRIES) {
        truncated = true
        break
      }
      if (entry.isSymbolicLink()) continue
      const childAbs = path.join(dir, entry.name)
      const childRel = rel ? `${rel}/${entry.name}` : entry.name
      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name) || depth + 1 > MAX_DEPTH) continue
        stack.push({ dir: childAbs, rel: childRel, depth: depth + 1 })
      } else if (entry.isFile()) {
        const name = entry.name
        if (
          name === "package.json" ||
          name === "pnpm-workspace.yaml" ||
          LOCKFILE_MANAGERS.has(name) ||
          CONFIG_PATTERN.test(name) ||
          name.endsWith(".css") ||
          CODE_EXTENSIONS.has(path.extname(name))
        ) {
          files.push({ abs: childAbs, rel: childRel, name })
        }
      }
    }
  }
  return { files, truncated }
}

async function pathExists(absolutePath) {
  try {
    await stat(absolutePath)
    return true
  } catch {
    return false
  }
}

async function readInstalledTailwind(baseDir) {
  try {
    const file = path.join(baseDir, "node_modules", "tailwindcss", "package.json")
    const pkg = JSON.parse(await readFile(file, "utf8"))
    return typeof pkg.version === "string" && pkg.version ? pkg.version : null
  } catch {
    return null
  }
}

function majorOf(version) {
  if (typeof version !== "string") return null
  const match = version.match(/(?:^|[^\d])(\d+)/)
  return match ? Number(match[1]) : null
}

function extractQuoted(value) {
  const match = value.match(/["']([^"']+)["']/)
  return match ? match[1] : null
}

function parsePackageManifest(rel, manifest) {
  const declared = []
  for (const scope of DEPENDENCY_FIELDS) {
    const dependencies = manifest?.[scope]
    if (!dependencies || typeof dependencies !== "object" || Array.isArray(dependencies)) continue
    for (const name of Object.keys(dependencies).sort(byCodePoint)) {
      const range = dependencies[name]
      if (!TAILWIND_DEPENDENCY.test(name) || typeof range !== "string") continue
      declared.push({ name, range, scope })
    }
  }
  const direct = declared.find((dependency) => dependency.name === "tailwindcss") ?? null
  return { declared, declaredMajor: direct ? majorOf(direct.range) : null, direct }
}

function extractLineNumbers(text) {
  const starts = [0]
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) starts.push(i + 1)
  }
  return (index) => {
    let lo = 0
    let hi = starts.length
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1
      if (starts[mid] <= index) lo = mid
      else hi = mid
    }
    return lo + 1
  }
}

function parseCss(rel, text) {
  const stripped = text.replace(/\/\*[\s\S]*?\*\//g, (block) =>
    block.replace(/[^\n]/g, " "),
  );
  const lineFor = extractLineNumbers(stripped)
  const all = (regex) => Array.from(stripped.matchAll(regex))

  const imports = all(/@import\b[^;{}]*;?/g).map((match) => {
    const raw = collapseWhitespace(match[0])
    const specifier = extractCssImportSpecifier(raw)
    const tailwind =
      typeof specifier === "string" &&
      (specifier === "tailwindcss" || specifier.startsWith("tailwindcss/"))
    return {
      line: lineFor(match.index),
      raw,
      specifier,
      tailwind,
      sourceNone: /source\s*\(\s*none\s*\)/.test(raw),
      urlSyntax: /url\s*\(/.test(raw),
    }
  })

  const tailwindImports = imports.filter((item) => item.tailwind)

  const tailwindDirectives = all(/@tailwind\s+(base|components|utilities)\b/g).map(
    (match) => ({
      line: lineFor(match.index),
      layer: match[1],
      raw: collapseWhitespace(match[0]),
    }),
  )

  const sources = all(/@source\b[^;]*;?/g).map((match) => {
    const raw = collapseWhitespace(match[0])
    const inline = /\binline\s*\(/.test(raw)
    return {
      line: lineFor(match.index),
      raw,
      path: inline ? null : extractQuoted(raw),
      negated: /^@source\s+not\b/.test(raw),
      inline,
    }
  })

  const references = all(/@reference\b\s*([^;{}]*);?/g).map((match) => {
    const raw = collapseWhitespace(match[0])
    const path = extractQuoted(raw)
    return {
      line: lineFor(match.index),
      raw,
      path,
      specifier: path,
    }
  })

  const applies = all(/@apply\b\s*([^;{}]*);?/g).map((match) => ({
    line: lineFor(match.index),
    raw: collapseWhitespace(match[0]),
  }))

  const themes = all(/@theme\b\s*([^{;]*)\{/g).map((match) => {
    const args = match[1].trim()
    return {
      line: lineFor(match.index),
      variant: /\binline\b/.test(args)
        ? "inline"
        : /\bstatic\b/.test(args)
          ? "static"
          : "default",
    }
  })

  const utilities = all(/@utility\s+([^\s{;]+)\s*\{/g).map((match) => ({
    line: lineFor(match.index),
    name: match[1],
  }))

  const customVariants = all(/@custom-variant\s+([^\s{;(]+)/g).map((match) => ({
    line: lineFor(match.index),
    name: match[1],
  }))

  const plugins = all(
    /@plugin\b\s*(?:"([^"]+)"|'([^']+)'|([^\s;{}]+))\s*(?:(?:\{([^}]*)\})\s*;?|;)?/g,
  ).map((match) => {
    const optionsBlock = match[4] ?? null
    return {
      line: lineFor(match.index),
      raw: collapseWhitespace(match[0]),
      specifier: match[1] ?? match[2] ?? match[3],
      options: optionsBlock ? parsePluginOptions(optionsBlock) : {},
      optionsRaw: optionsBlock ? collapseWhitespace(optionsBlock) : null,
    }
  })

  const configs = all(/@config\b\s*([^;{}\n]*);?/g).map((match) => {
    const raw = collapseWhitespace(match[0])
    const specifier = extractQuoted(raw) ?? raw.replace(/^@config\s+/, "").trim()
    return {
      line: lineFor(match.index),
      raw,
      path: specifier,
      specifier,
    }
  })

  const variants = all(/@variant\s+([^\s{;]+)/g).map((match) => ({
    line: lineFor(match.index),
    name: match[1],
  }))

  const entryStyle =
    tailwindImports.length > 0 && tailwindDirectives.length > 0
      ? "mixed"
      : tailwindImports.length > 0
        ? "v4-import"
        : tailwindDirectives.length > 0
          ? "v3-directives"
          : null

  return {
    file: rel,
    isEntry: entryStyle !== null,
    entryStyle,
    imports,
    tailwindImports,
    tailwindDirectives,
    sources,
    references,
    applies,
    themes,
    utilities,
    customVariants,
    plugins,
    configs,
    variants,
  }
}


function owningPackage(fileRel, packages) {
  const candidates = packages.filter(
    (pkg) => pkg.dir === "." || fileRel.startsWith(`${pkg.dir}/`),
  )
  if (!candidates.length) return null
  return candidates.sort((a, b) => b.dir.length - a.dir.length || byCodePoint(a.dir, b.dir))[0]
}

function isValidRelativePath(value) {
  return /^\.\.?\//.test(value)
}

const CODE_EXTENSIONS = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".ts",
  ".mts",
  ".cts",
  ".tsx",
])
const MAX_CODE_BYTES = 500_000
const MAX_CODE_FILES = 5000
const ADAPTER_DEPENDENCIES = new Map([
  ["@tailwindcss/vite", "vite"],
  ["@tailwindcss/postcss", "postcss"],
  ["@tailwindcss/webpack", "webpack"],
  ["@tailwindcss/cli", "cli"],
])
const CODE_EXTENSION_LIST = [...CODE_EXTENSIONS]
const CSS_EXTENSION_LIST = [".css"]

function extractCssImportSpecifier(raw) {
  const after = raw.replace(/^@import\s+/, "").trim()
  const quoted = after.match(/^(?:url\(\s*)?["']([^"']+)["']/i)
  if (quoted) return quoted[1]
  const bareUrl = after.match(/^url\(\s*([^)\s]+)\s*\)/i)
  if (bareUrl) return bareUrl[1]
  const plain = after.match(/^([^\s;]+)/)
  return plain ? plain[1] : null
}

function splitTopLevel(value, delimiter) {
  const parts = []
  let start = 0
  let quote = null
  let depth = 0
  for (let i = 0; i < value.length; i += 1) {
    const ch = value[i]
    if (quote) {
      if (ch === "\\") i += 1
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch
      continue
    }
    if (ch === "(" || ch === "[" || ch === "{") depth += 1
    else if (ch === ")" || ch === "]" || ch === "}") depth = Math.max(0, depth - 1)
    else if (ch === delimiter && depth === 0) {
      parts.push(value.slice(start, i))
      start = i + 1
    }
  }
  parts.push(value.slice(start))
  return parts
}

function parsePluginLiteral(value) {
  const trimmed = value.trim()
  if (/^"(?:[^"\\]|\\.)*"$/.test(trimmed) || /^'(?:[^'\\]|\\.)*'$/.test(trimmed)) {
    return trimmed.slice(1, -1).replace(/\\(["'\\])/g, "$1")
  }
  if (trimmed === "true") return true
  if (trimmed === "false") return false
  if (trimmed === "null") return null
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed)
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    const inner = trimmed.slice(1, -1).trim()
    return inner ? splitTopLevel(inner, ",").map(parsePluginLiteral) : []
  }
  return trimmed
}

function parsePluginOptions(block) {
  const options = {}
  for (const entry of splitTopLevel(block, ";")) {
    const trimmed = entry.trim()
    if (!trimmed) continue
    const colon = trimmed.indexOf(":")
    if (colon < 1) continue
    const key = trimmed.slice(0, colon).trim().replace(/^["']|["']$/g, "")
    if (!key) continue
    options[key] = parsePluginLiteral(trimmed.slice(colon + 1))
  }
  return options
}

function stripJsComments(text) {
  let out = ""
  let quote = null
  let i = 0
  while (i < text.length) {
    const ch = text[i]
    if (quote) {
      out += ch
      if (ch === "\\" && i + 1 < text.length) {
        out += text[i + 1]
        i += 2
        continue
      }
      if (ch === quote) quote = null
      i += 1
      continue
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch
      out += ch
      i += 1
      continue
    }
    if (ch === "/" && text[i + 1] === "/") {
      while (i < text.length && text[i] !== "\n") {
        out += " "
        i += 1
      }
      continue
    }
    if (ch === "/" && text[i + 1] === "*") {
      out += "  "
      i += 2
      while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) {
        out += text[i] === "\n" ? "\n" : " "
        i += 1
      }
      if (i < text.length) {
        out += "  "
        i += 2
      }
      continue
    }
    out += ch
    i += 1
  }
  return out
}

function maskJsStrings(text) {
  let out = ""
  let quote = null
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (quote) {
      if (ch === "\\" && i + 1 < text.length) {
        out += text[i + 1] === "\n" ? "\n " : "  "
        i += 1
        continue
      }
      if (ch === quote) {
        quote = null
        out += " "
      } else {
        out += ch === "\n" ? "\n" : " "
      }
      continue
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch
      out += " "
      continue
    }
    out += ch
  }
  return out
}

function findMatching(text, openIndex, openChar, closeChar) {
  let depth = 0
  let quote = null
  for (let i = openIndex; i < text.length; i += 1) {
    const ch = text[i]
    if (quote) {
      if (ch === "\\") i += 1
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch
      continue
    }
    if (ch === openChar) depth += 1
    else if (ch === closeChar) {
      depth -= 1
      if (depth === 0) return i
    }
  }
  return -1
}

function extractObjectKeys(text, openBraceIndex) {
  const closeIndex = findMatching(text, openBraceIndex, "{", "}")
  if (closeIndex < 0) return []
  const block = text.slice(openBraceIndex + 1, closeIndex)
  const keys = []
  for (const part of splitTopLevel(block, ",")) {
    const trimmed = part.trim()
    if (!trimmed || trimmed.startsWith("...")) continue
    const match = trimmed.match(/^(?:"([^"]+)"|'([^']+)'|([A-Za-z_$][\w$-]*))\s*(?::|\()/)
    if (match) keys.push(match[1] ?? match[2] ?? match[3])
  }
  return [...new Set(keys)]
}

function firstStringArgument(text, openParenIndex) {
  let i = openParenIndex + 1
  while (i < text.length && /\s/.test(text[i])) i += 1
  const quote = text[i]
  if (quote !== '"' && quote !== "'" && quote !== "`") return null
  let value = ""
  for (i += 1; i < text.length; i += 1) {
    const ch = text[i]
    if (ch === "\\" && i + 1 < text.length) {
      value += text[i + 1]
      i += 1
      continue
    }
    if (ch === quote) return value
    value += ch
  }
  return null
}

function extractCodeImports(text) {
  const found = []
  const seen = new Set()
  const add = (specifier, index) => {
    if (!specifier) return
    const key = `${index}:${specifier}`
    if (seen.has(key)) return
    seen.add(key)
    found.push({ specifier, index })
  }
  for (const match of text.matchAll(
    /\bimport\s+(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g,
  )) {
    add(match[1], match.index)
  }
  for (const match of text.matchAll(/\bexport\s+[\s\S]*?\s+from\s+["']([^"']+)["']/g)) {
    add(match[1], match.index)
  }
  for (const match of text.matchAll(/\brequire\s*\(\s*["']([^"']+)["']\s*\)/g)) {
    add(match[1], match.index)
  }
  for (const match of text.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) {
    add(match[1], match.index)
  }
  return found.sort((a, b) => a.index - b.index)
}

function parseNamedAliases(clause) {
  const aliases = []
  for (const part of clause.split(",")) {
    const trimmed = part.trim()
    if (!trimmed) continue
    if (trimmed.startsWith("default")) {
      const alias = trimmed.match(/^default\s+as\s+([A-Za-z_$][\w$]*)$/)
      if (alias) aliases.push(alias[1])
      continue
    }
    const colon = trimmed.split(":")
    if (colon.length === 2) {
      aliases.push(colon[1].trim())
      continue
    }
    const asMatch = trimmed.match(/\bas\s+([A-Za-z_$][\w$]*)$/)
    aliases.push(asMatch ? asMatch[1] : trimmed)
  }
  return aliases.filter((name) => /^[A-Za-z_$][\w$]*$/.test(name))
}

function findPluginAliases(text) {
  const aliases = new Set()
  const add = (values) => values.forEach((value) => value && aliases.add(value))
  for (const match of text.matchAll(
    /\bimport\s+([A-Za-z_$][\w$]*)\s*(?:,\s*\{([^}]*)\})?\s+from\s+["']tailwindcss\/plugin["']/g,
  )) {
    add([match[1]])
    if (match[2]) add(parseNamedAliases(match[2]))
  }
  for (const match of text.matchAll(
    /\bimport\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s+["']tailwindcss\/plugin["']/g,
  )) {
    add([match[1]])
  }
  for (const match of text.matchAll(
    /\bimport\s*\{([^}]*)\}\s*from\s+["']tailwindcss\/plugin["']/g,
  )) {
    add(parseNamedAliases(match[1]))
  }
  for (const match of text.matchAll(
    /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*require\s*\(\s*["']tailwindcss\/plugin["']\s*\)/g,
  )) {
    add([match[1]])
  }
  for (const match of text.matchAll(
    /\b(?:const|let|var)\s*\{([^}]*)\}\s*=\s*require\s*\(\s*["']tailwindcss\/plugin["']\s*\)/g,
  )) {
    add(parseNamedAliases(match[1]))
  }
  return [...aliases]
}

function scanPluginCode(text) {
  const stripped = stripJsComments(text)
  const masked = maskJsStrings(stripped)
  const lineFor = extractLineNumbers(stripped)
  const aliases = findPluginAliases(stripped)
  if (!aliases.length) return null
  let definitionIndex = -1
  let configurable = false
  for (const alias of aliases) {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const withOptions = masked.match(
      new RegExp(`\\b${escaped}\\s*\\.\\s*withOptions\\s*(?:<[^;{}()]*>)?\\s*\\(`),
    )
    const direct = masked.match(new RegExp(`\\b${escaped}\\s*\\(`))
    if (withOptions && (definitionIndex < 0 || withOptions.index < definitionIndex)) {
      definitionIndex = withOptions.index
      configurable = true
    } else if (direct && (definitionIndex < 0 || direct.index < definitionIndex)) {
      definitionIndex = direct.index
      configurable = false
    }
  }
  if (definitionIndex < 0) return null

  const registrations = []
  const apis = new Set()
  const objectApis = new Set([
    "addUtilities",
    "matchUtilities",
    "addComponents",
    "matchComponents",
  ])
  const apiPattern =
    /\b(addUtilities|matchUtilities|addComponents|matchComponents|addVariant|matchVariant|addBase)\s*\(/g
  for (const match of masked.matchAll(apiPattern)) {
    const api = match[1]
    apis.add(api)
    const openParen = match.index + match[0].length - 1
    const line = lineFor(match.index)
    if (objectApis.has(api)) {
      let i = openParen + 1
      while (i < stripped.length && /\s/.test(stripped[i])) i += 1
      const keys = stripped[i] === "{" ? extractObjectKeys(stripped, i) : []
      const kind =
        api === "addUtilities"
          ? "plugin-static"
          : api === "matchUtilities"
            ? "plugin-functional"
            : api === "addComponents"
              ? "component-static"
              : "component-functional"
      if (!keys.length) {
        registrations.push({ api, name: null, kind, line })
      } else {
        for (const key of keys) {
          registrations.push({
            api,
            name: key.startsWith(".") ? key.slice(1) : key,
            kind,
            line,
          })
        }
      }
    } else if (api === "addVariant" || api === "matchVariant") {
      const name = firstStringArgument(stripped, openParen)
      registrations.push({
        api,
        name,
        kind: api === "addVariant" ? "variant" : "variant-functional",
        line,
      })
    } else {
      registrations.push({ api, name: null, kind: "base", line })
    }
  }
  return {
    line: lineFor(definitionIndex),
    configurable,
    apis: [...apis].sort(byCodePoint),
    registrations: registrations.sort(
      (a, b) => a.line - b.line || byCodePoint(a.api, b.api) || byCodePoint(a.name ?? "", b.name ?? ""),
    ),
  }
}

function extractExportStrings(value, mode) {
  const results = []
  const priority =
    mode === "css"
      ? ["style", "import", "default", "require", "module", "node", "browser"]
      : ["import", "default", "node", "require", "module", "browser"]
  const visit = (node) => {
    if (typeof node === "string") {
      results.push(node)
      return
    }
    if (Array.isArray(node)) {
      node.forEach(visit)
      return
    }
    if (!node || typeof node !== "object") return
    const keys = Object.keys(node)
    const subpathKeys = keys.filter((key) => key.startsWith("."))
    if (subpathKeys.length) return
    const ordered = [
      ...priority.filter((key) => key in node),
      ...keys.filter((key) => !priority.includes(key) && key !== "types" && key !== "typings"),
    ]
    for (const key of ordered) visit(node[key])
  }
  visit(value)
  return results
}

function exportTargetFor(exportsField, subpath) {
  if (!exportsField) return []
  if (typeof exportsField === "string" || Array.isArray(exportsField)) {
    return subpath === "." ? [exportsField] : []
  }
  if (typeof exportsField !== "object") return []
  const keys = Object.keys(exportsField)
  const hasSubpaths = keys.some((key) => key.startsWith("."))
  if (!hasSubpaths) return subpath === "." ? [exportsField] : []
  if (Object.prototype.hasOwnProperty.call(exportsField, subpath)) {
    return [exportsField[subpath]]
  }
  const patterns = keys
    .filter((key) => key.includes("*"))
    .sort((a, b) => byCodePoint(a, b))
  for (const key of patterns) {
    const star = key.indexOf("*")
    const prefix = key.slice(0, star)
    const suffix = key.slice(star + 1)
    if (!subpath.startsWith(prefix) || !subpath.endsWith(suffix)) continue
    const captured = subpath.slice(prefix.length, subpath.length - suffix.length)
    const target = exportsField[key]
    const replaceStar = (node) => {
      if (typeof node === "string") return node.split("*").join(captured)
      if (Array.isArray(node)) return node.map(replaceStar)
      if (node && typeof node === "object") {
        return Object.fromEntries(Object.entries(node).map(([name, item]) => [name, replaceStar(item)]))
      }
      return node
    }
    return [replaceStar(target)]
  }
  return []
}

async function resolveFileCandidate(absPath, extensions) {
  if (await pathExists(absPath)) {
    try {
      const info = await stat(absPath)
      if (info.isFile()) return absPath
    } catch {
      // keep probing
    }
  }
  if (!path.extname(absPath)) {
    for (const extension of extensions) {
      const candidate = `${absPath}${extension}`
      if (await pathExists(candidate)) return candidate
    }
  }
  for (const extension of extensions) {
    const candidate = path.join(absPath, `index${extension}`)
    if (await pathExists(candidate)) return candidate
  }
  return null
}

function targetRelative(root, absPath) {
  const rel = path.relative(root, absPath)
  return rel ? toPosix(rel) : "."
}

async function resolveSpecifier(root, fromRel, specifier, mode, context) {
  const { workspacePackages, workspaceByDir, packageManifests } = context
  const extensions =
    mode === "css"
      ? CSS_EXTENSION_LIST
      : mode === "code"
        ? CODE_EXTENSION_LIST
        : [...CODE_EXTENSION_LIST, ".css"]
  if (specifier === "tailwindcss" || specifier.startsWith("tailwindcss/")) {
    return { kind: "tailwind", target: specifier, exists: null }
  }
  if (!specifier) return { kind: "missing", target: "", exists: false }
  const fromDirAbs = path.dirname(path.join(root, fromRel))
  if (isValidRelativePath(specifier)) {
    const absCandidate = path.resolve(fromDirAbs, specifier)
    const resolved = await resolveFileCandidate(absCandidate, extensions)
    if (resolved) {
      const target = targetRelative(root, resolved)
      const owner = workspaceByDir?.has(target) ? "workspace" : "local"
      return { kind: owner, target, exists: true }
    }
    return {
      kind: "missing",
      target: targetRelative(root, absCandidate),
      exists: false,
    }
  }
  if (path.isAbsolute(specifier)) {
    const resolved = await resolveFileCandidate(specifier, extensions)
    if (resolved) return { kind: "local", target: toPosix(resolved), exists: true }
    return { kind: "missing", target: toPosix(specifier), exists: false }
  }
  const workspaceMatch = workspacePackages
    .filter(
      (pkg) =>
        pkg.name &&
        (specifier === pkg.name || specifier.startsWith(`${pkg.name}/`)),
    )
    .sort((a, b) => b.name.length - a.name.length || byCodePoint(a.name, b.name))[0]
  if (workspaceMatch) {
    const pkg = workspaceMatch
    const subpath =
      specifier === pkg.name ? "." : `./${specifier.slice(pkg.name.length + 1)}`
    const manifest = packageManifests.get(pkg.dir) ?? {}
    const rawTargets = exportTargetFor(manifest.exports, subpath)
    const manifestStrings = rawTargets.flatMap((value) => extractExportStrings(value, mode))
    const fallback = []
    if (subpath === ".") {
      if (typeof manifest.module === "string") fallback.push(manifest.module)
      if (typeof manifest.main === "string") fallback.push(manifest.main)
    } else {
      fallback.push(subpath.slice(2))
    }
    fallback.push(subpath === "." ? "index" : subpath.slice(2))
    const candidates = [...manifestStrings, ...fallback]
    for (const candidate of candidates) {
      if (typeof candidate !== "string" || candidate.startsWith("#")) continue
      const absCandidate = candidate.startsWith(".")
        ? path.resolve(path.join(root, pkg.dir), candidate)
        : path.resolve(path.join(root, pkg.dir), candidate)
      const resolved = await resolveFileCandidate(absCandidate, extensions)
      if (resolved) {
        return { kind: "workspace", target: targetRelative(root, resolved), exists: true }
      }
    }
    const fallbackRel = path.posix.join(pkg.dir, subpath === "." ? "index" : subpath.slice(2))
    return { kind: "missing", target: fallbackRel, exists: false }
  }
  if (specifier.startsWith("node:")) {
    return { kind: "external", target: `npm:${specifier}`, exists: null }
  }
  return { kind: "external", target: `npm:${specifier}`, exists: null }
}

async function scanProject(root) {
  let rootStat
  try {
    rootStat = await stat(root)
  } catch {
    throw new CliError(`Project path does not exist: ${root}`)
  }
  if (!rootStat.isDirectory()) throw new CliError(`Project path is not a directory: ${root}`)

  const warnings = []
  const addWarning = (code, message, file = null, line = null, severity = "warning") => {
    warnings.push({ code, severity, file, line, message })
  }

  const { files, truncated } = await walkFiles(root)
  if (truncated) {
    addWarning(
      "scan-truncated",
      `Directory walk reached the ${MAX_ENTRIES}-entry limit; some files were not inspected. Run the tool on the affected app directory.`,
    )
  }

  const packageFiles = files
    .filter((file) => file.name === "package.json")
    .sort((a, b) => byCodePoint(a.rel, b.rel))
  const cssFiles = files
    .filter((file) => file.name.endsWith(".css"))
    .sort((a, b) => byCodePoint(a.rel, b.rel))
  const codeFiles = files
    .filter((file) => CODE_EXTENSIONS.has(path.extname(file.name)))
    .sort((a, b) => byCodePoint(a.rel, b.rel))
  const configFiles = files
    .filter((file) => CONFIG_PATTERN.test(file.name))
    .sort((a, b) => byCodePoint(a.rel, b.rel))
  const lockFiles = files
    .filter((file) => LOCKFILE_MANAGERS.has(file.name))
    .sort((a, b) => byCodePoint(a.rel, b.rel))
  const workspaceFilePresent = files.some(
    (file) => file.name === "pnpm-workspace.yaml" && file.rel === "pnpm-workspace.yaml",
  )

  const rootInstalledVersion = await readInstalledTailwind(root)
  const packages = []
  const packageManifests = new Map()

  for (const file of packageFiles) {
    const dirAbs = path.dirname(file.abs)
    const dirRel = relativePath(root, dirAbs)
    let manifest
    try {
      manifest = JSON.parse(await readFile(file.abs, "utf8"))
    } catch (error) {
      addWarning(
        "invalid-package-json",
        `Could not parse package.json: ${error instanceof Error ? error.message : String(error)}`,
        file.rel,
      )
      continue
    }
    if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
      addWarning("invalid-package-json", "package.json must contain a JSON object.", file.rel)
      continue
    }
    packageManifests.set(dirRel, manifest)
    const { declared, declaredMajor } = parsePackageManifest(file.rel, manifest)

    let installedVersion = null
    let installedLocation = null
    if (dirRel === ".") {
      if (rootInstalledVersion) {
        installedVersion = rootInstalledVersion
        installedLocation = "root"
      }
    } else {
      const localVersion = await readInstalledTailwind(dirAbs)
      if (localVersion) {
        installedVersion = localVersion
        installedLocation = "local"
      } else if (rootInstalledVersion) {
        installedVersion = rootInstalledVersion
        installedLocation = "root"
      }
    }
    const installedMajor = majorOf(installedVersion)
    const effectiveMajor = installedMajor ?? declaredMajor
    const pkg = {
      dir: dirRel,
      name: typeof manifest.name === "string" ? manifest.name : null,
      manifest: file.rel,
      declared,
      declaredMajor,
      installedVersion,
      installedLocation,
      installedMajor,
      effectiveMajor,
    }
    packages.push(pkg)

    if (
      declaredMajor !== null &&
      installedMajor !== null &&
      declaredMajor !== installedMajor
    ) {
      const direct = declared.find((dependency) => dependency.name === "tailwindcss")
      addWarning(
        "installed-declared-major-mismatch",
        `Declared tailwindcss range "${direct?.range}" implies major ${declaredMajor}, but installed version ${installedVersion} is major ${installedMajor} (${installedLocation} node_modules). Re-check the resolved version for this app.`,
        file.rel,
      )
    }
  }

  packages.sort((a, b) => byCodePoint(a.dir, b.dir))
  const workspacePackages = packages.filter((pkg) => pkg.name)
  const workspaceByDir = new Set()
  const packageByName = new Map()
  for (const pkg of workspacePackages) {
    if (!packageByName.has(pkg.name)) packageByName.set(pkg.name, pkg)
    workspaceByDir.add(pkg.dir)
  }
  const resolutionContext = { workspacePackages, workspaceByDir, packageManifests }

  const majors = [
    ...new Set(packages.map((pkg) => pkg.effectiveMajor).filter((major) => major !== null)),
  ].sort((a, b) => a - b)
  const projectMajor = majors.length === 1 ? majors[0] : null
  if (majors.length > 1) {
    const detail = majors
      .map((major) => {
        const dirs = packages
          .filter((pkg) => pkg.effectiveMajor === major)
          .map((pkg) => pkg.dir)
          .join(", ")
        return `major ${major}: ${dirs}`
      })
      .join("; ")
    addWarning(
      "mixed-tailwind-majors",
      `Multiple Tailwind major versions are present (${detail}). Use each CSS entry's own compiler version and verify each bundle separately.`,
    )
  }

  const css = []
  for (const file of cssFiles) {
    let info
    try {
      info = await stat(file.abs)
    } catch {
      continue
    }
    if (info.size > MAX_CSS_BYTES) {
      addWarning(
        "css-file-too-large",
        `CSS file exceeds ${MAX_CSS_BYTES} bytes and was skipped.`,
        file.rel,
      )
      continue
    }
    let text
    try {
      text = await readFile(file.abs, "utf8")
    } catch {
      continue
    }
    const record = parseCss(file.rel, text)
    const owner = owningPackage(file.rel, packages)
    record.ownerPackage = owner?.dir ?? null
    record.effectiveMajor = owner?.effectiveMajor ?? projectMajor
    css.push(record)
  }
  css.sort((a, b) => byCodePoint(a.file, b.file))
  const cssByFile = new Map(css.map((record) => [record.file, record]))

  const codeTexts = new Map()
  let codeTruncated = false
  let codeRead = 0
  for (const file of codeFiles) {
    if (codeRead >= MAX_CODE_FILES) {
      codeTruncated = true
      break
    }
    let info
    try {
      info = await stat(file.abs)
    } catch {
      continue
    }
    if (info.size > MAX_CODE_BYTES) {
      codeTruncated = true
      continue
    }
    try {
      codeTexts.set(file.rel, await readFile(file.abs, "utf8"))
      codeRead += 1
    } catch {
      // unreadable source file
    }
  }
  if (codeTruncated) {
    addWarning(
      "code-scan-truncated",
      `JavaScript/TypeScript scan reached its ${MAX_CODE_FILES}-file or ${MAX_CODE_BYTES}-byte-per-file limit; some plugin definitions or imports were not inspected.`,
    )
  }

  const pluginByFile = new Map()
  const pluginRecords = []
  for (const file of codeFiles) {
    const text = codeTexts.get(file.rel)
    if (!text) continue
    const definition = scanPluginCode(text)
    if (!definition) continue
    const owner = owningPackage(file.rel, packages)
    const record = {
      file: file.rel,
      line: definition.line,
      project: owner?.dir ?? null,
      packageName: owner?.name ?? null,
      configurable: definition.configurable,
      apis: definition.apis,
      registrations: definition.registrations,
      referencedBy: [],
    }
    pluginRecords.push(record)
    if (!pluginByFile.has(file.rel)) pluginByFile.set(file.rel, [])
    pluginByFile.get(file.rel).push(record)
  }
  pluginRecords.sort((a, b) => byCodePoint(a.file, b.file) || a.line - b.line)
  for (const list of pluginByFile.values()) {
    list.sort((a, b) => a.line - b.line)
  }

  const jsImportsByFile = new Map()
  for (const file of codeFiles) {
    const text = codeTexts.get(file.rel)
    if (!text) continue
    const stripped = stripJsComments(text)
    const lineFor = extractLineNumbers(stripped)
    const imports = []
    for (const item of extractCodeImports(stripped)) {
      const resolution = await resolveSpecifier(
        root,
        file.rel,
        item.specifier,
        "import",
        resolutionContext,
      )
      imports.push({
        specifier: item.specifier,
        line: lineFor(item.index),
        resolution,
      })
    }
    jsImportsByFile.set(file.rel, imports)
  }

  const configPluginLinks = new Map()
  for (const file of configFiles) {
    const imports = jsImportsByFile.get(file.rel) ?? []
    const linked = new Set()
    if (pluginByFile.has(file.rel)) linked.add(file.rel)
    for (const item of imports) {
      if (
        (item.resolution.kind === "local" || item.resolution.kind === "workspace") &&
        pluginByFile.has(item.resolution.target)
      ) {
        linked.add(item.resolution.target)
      }
    }
    if (linked.size) configPluginLinks.set(file.rel, [...linked].sort(byCodePoint))
  }

  for (const record of css) {
    for (const importRecord of record.imports) {
      importRecord.resolution = await resolveSpecifier(
        root,
        record.file,
        importRecord.specifier,
        "css",
        resolutionContext,
      )
      if (importRecord.tailwind) {
        importRecord.resolution = {
          kind: "tailwind",
          target: importRecord.specifier,
          exists: null,
        }
      }
    }
    for (const source of record.sources) {
      if (source.inline) {
        source.resolution = { kind: "inline", target: null, exists: null }
      } else if (!source.path) {
        source.resolution = { kind: "pattern", target: null, exists: null }
      } else if (/[*?[\]{}()]/.test(source.path)) {
        source.resolution = { kind: "pattern", target: source.path, exists: null }
      } else if (path.isAbsolute(source.path)) {
        source.resolution = {
          kind: "absolute",
          target: toPosix(source.path),
          exists: await pathExists(source.path),
        }
      } else {
        const resolvedAbs = path.resolve(path.dirname(path.join(root, record.file)), source.path)
        const exists = await pathExists(resolvedAbs)
        source.resolution = {
          kind: exists ? "local" : "missing",
          target: targetRelative(root, resolvedAbs),
          exists,
        }
      }
    }
    for (const reference of record.references) {
      reference.resolution = await resolveSpecifier(
        root,
        record.file,
        reference.path,
        "css",
        resolutionContext,
      )
    }
    for (const plugin of record.plugins) {
      plugin.resolution = await resolveSpecifier(
        root,
        record.file,
        plugin.specifier,
        "code",
        resolutionContext,
      )
      plugin.definitions =
        plugin.resolution.kind === "local" || plugin.resolution.kind === "workspace"
          ? (pluginByFile.get(plugin.resolution.target) ?? []).map((item) => item.file)
          : []
    }
    for (const config of record.configs) {
      config.resolution = await resolveSpecifier(
        root,
        record.file,
        config.specifier,
        "code",
        resolutionContext,
      )
      config.plugins =
        config.resolution.kind === "local" || config.resolution.kind === "workspace"
          ? (configPluginLinks.get(config.resolution.target) ?? [])
          : []
    }
  }

  const cssClosureCache = new Map()
  const cssClosure = (entryFile) => {
    if (cssClosureCache.has(entryFile)) return cssClosureCache.get(entryFile)
    const found = new Set()
    const visit = (file) => {
      if (found.has(file)) return
      const record = cssByFile.get(file)
      if (!record) return
      found.add(file)
      const targets = record.imports
        .filter(
          (item) =>
            (item.resolution.kind === "local" || item.resolution.kind === "workspace") &&
            cssByFile.has(item.resolution.target),
        )
        .map((item) => item.resolution.target)
        .sort(byCodePoint)
      for (const target of targets) visit(target)
    }
    visit(entryFile)
    const others = [...found].filter((file) => file !== entryFile).sort(byCodePoint)
    const result = [entryFile, ...others]
    cssClosureCache.set(entryFile, result)
    return result
  }

  const pluginReferences = []
  for (const record of css) {
    for (const plugin of record.plugins) {
      pluginReferences.push({
        file: record.file,
        line: plugin.line,
        specifier: plugin.specifier,
        raw: plugin.raw,
        options: plugin.options,
        optionsRaw: plugin.optionsRaw,
        resolution: plugin.resolution,
        definitions: plugin.definitions,
        ownerPackage: record.ownerPackage,
      })
    }
  }
  pluginReferences.sort(
    (a, b) =>
      byCodePoint(a.file, b.file) ||
      a.line - b.line ||
      byCodePoint(a.specifier, b.specifier),
  )

  for (const pluginRef of pluginReferences) {
    for (const pluginFile of pluginRef.definitions) {
      for (const record of pluginByFile.get(pluginFile) ?? []) {
        if (!record.referencedBy.includes(pluginRef.file)) {
          record.referencedBy.push(pluginRef.file)
        }
      }
    }
  }
  for (const [configFile, pluginFiles] of configPluginLinks) {
    for (const pluginFile of pluginFiles) {
      for (const record of pluginByFile.get(pluginFile) ?? []) {
        if (!record.referencedBy.includes(configFile)) {
          record.referencedBy.push(configFile)
        }
      }
    }
  }
  for (const record of pluginRecords) {
    record.referencedBy = [...new Set(record.referencedBy)].sort(byCodePoint)
  }

  const utilities = []
  for (const record of css) {
    for (const utility of record.utilities) {
      utilities.push({
        name: utility.name,
        kind: "css",
        syntax: "@utility",
        file: record.file,
        line: utility.line,
        project: record.ownerPackage,
        plugin: null,
      })
    }
  }
  for (const plugin of pluginRecords) {
    for (const registration of plugin.registrations) {
      if (
        registration.api !== "addUtilities" &&
        registration.api !== "matchUtilities"
      ) {
        continue
      }
      if (!registration.name) continue
      utilities.push({
        name: registration.name,
        kind:
          registration.api === "matchUtilities"
            ? "plugin-functional"
            : "plugin-static",
        syntax: registration.api,
        file: plugin.file,
        line: registration.line,
        project: plugin.project,
        plugin: plugin.file,
      })
    }
  }
  utilities.sort(
    (a, b) =>
      byCodePoint(a.name, b.name) ||
      byCodePoint(a.file, b.file) ||
      a.line - b.line ||
      byCodePoint(a.kind, b.kind),
  )

  const adaptersFor = (pkg, codeTexts) => {
    const adapters = new Map()
    const add = (kind, evidence) => {
      if (!adapters.has(kind)) adapters.set(kind, new Set())
      adapters.get(kind).add(evidence)
    }
    for (const dependency of pkg.declared) {
      const kind = ADAPTER_DEPENDENCIES.get(dependency.name)
      if (kind) add(kind, `dependency:${dependency.name}`)
    }
    const pkgFiles = files.filter(
      (file) => (owningPackage(file.rel, packages)?.dir ?? null) === pkg.dir,
    )
    for (const file of pkgFiles) {
      const name = path.posix.basename(file.rel)
      if (/^vite\.config\./.test(name)) add("vite", `config:${file.rel}`)
      if (/^postcss\.config\./.test(name)) {
        const text = codeTexts.get(file.rel) ?? ""
        if (/tailwindcss/.test(text)) add("postcss", `config:${file.rel}`)
      }
      if (/^webpack\.config\./.test(name)) {
        const text = codeTexts.get(file.rel) ?? ""
        if (/tailwindcss/.test(text)) add("webpack", `config:${file.rel}`)
      }
    }
    const manifest = packageManifests.get(pkg.dir) ?? {}
    const scripts =
      manifest.scripts && typeof manifest.scripts === "object" && !Array.isArray(manifest.scripts)
        ? manifest.scripts
        : {}
    for (const [name, command] of Object.entries(scripts)) {
      if (
        typeof command === "string" &&
        /(?:^|[\s;&|])tailwindcss(?:\s|$)|@tailwindcss\/cli(?:\s|$)/.test(command)
      ) {
        add("cli", `script:${name}`)
      }
    }
    return [...adapters.entries()]
      .map(([kind, evidence]) => ({ kind, evidence: [...evidence].sort(byCodePoint) }))
      .sort((a, b) => byCodePoint(a.kind, b.kind))
  }

  const projectRecords = new Map()
  for (const pkg of packages) {
    const adapters = adaptersFor(pkg, codeTexts)
    const ownedConfigs = configFiles
      .filter((file) => (owningPackage(file.rel, packages)?.dir ?? null) === pkg.dir)
      .map((file) => file.rel)
      .sort(byCodePoint)
    const pkgPluginFiles = pluginRecords
      .filter((plugin) => plugin.project === pkg.dir)
      .map((plugin) => plugin.file)
    const pkgEntries = css
      .filter((record) => record.isEntry && record.ownerPackage === pkg.dir)
      .map((record) => record.file)
      .sort(byCodePoint)
    projectRecords.set(pkg.dir, {
      pkg,
      adapters,
      tools: adapters.map((adapter) => adapter.kind),
      entries: pkgEntries,
      configs: ownedConfigs,
      pluginDefinitions: [...new Set(pkgPluginFiles)].sort(byCodePoint),
    })
  }

  const finalApps = []
  for (const project of projectRecords.values()) {
    const { pkg, adapters, tools, entries } = project
    if (!entries.length || !tools.length) continue
    const entryDetails = []
    for (const entryFile of entries) {
      const record = cssByFile.get(entryFile)
      if (!record) continue
      const loadedCss = cssClosure(entryFile)
      const loadedPluginSet = new Set()
      const entryPluginRefs = []
      for (const cssFile of loadedCss) {
        const cssRecord = cssByFile.get(cssFile)
        if (!cssRecord) continue
        for (const plugin of cssRecord.plugins) {
          entryPluginRefs.push({
            file: cssRecord.file,
            line: plugin.line,
            specifier: plugin.specifier,
            options: plugin.options,
            resolution: plugin.resolution,
            definitions: plugin.definitions,
          })
          for (const definition of plugin.definitions) loadedPluginSet.add(definition)
        }
        for (const config of cssRecord.configs) {
          for (const pluginFile of config.plugins ?? []) loadedPluginSet.add(pluginFile)
        }
      }
      const loadedPlugins = [...loadedPluginSet].sort(byCodePoint)
      const entryUtilities = utilities.filter((utility) =>
        utility.plugin
          ? loadedPlugins.includes(utility.plugin)
          : loadedCss.includes(utility.file),
      )
      entryDetails.push({
        file: entryFile,
        style: record.entryStyle,
        loadedCss,
        loadedPlugins,
        pluginReferences: entryPluginRefs.sort(
          (a, b) => byCodePoint(a.file, b.file) || a.line - b.line,
        ),
        utilities: entryUtilities,
      })
    }
    finalApps.push({
      project: pkg.dir,
      name: pkg.name,
      dir: pkg.dir,
      major: pkg.effectiveMajor,
      adapters,
      tools,
      entries: entryDetails,
    })
  }
  finalApps.sort((a, b) => byCodePoint(a.project, b.project))

  const finalAppProjects = new Set(finalApps.map((app) => app.project))

  const hasAtConfig = css.some((record) => record.configs.length > 0)
  const tailwindConfigFiles = configFiles.filter((file) => /^tailwind\.config\./.test(file.name))
  const hasV4Evidence =
    packages.some((pkg) => pkg.effectiveMajor === 4) ||
    css.some((record) => record.effectiveMajor === 4)

  if (hasV4Evidence && !hasAtConfig) {
    for (const configFile of tailwindConfigFiles) {
      addWarning(
        "legacy-config-not-loaded",
        "Tailwind v4 uses CSS-first configuration; a tailwind.config.* file is not auto-detected. Load it explicitly with @config or migrate its settings into CSS.",
        configFile.rel,
      )
    }
  }

  for (const record of css) {
    for (const tailwindImport of record.tailwindImports) {
      if (tailwindImport.urlSyntax) {
        addWarning(
          "tailwind-import-url-syntax",
          'Use @import "tailwindcss"; — Tailwind v4 expects the string form, not url("tailwindcss").',
          record.file,
          tailwindImport.line,
        )
      }
      if (tailwindImport.sourceNone) {
        const closure = cssClosure(record.file)
        const hasPositiveSource = closure.some((file) =>
          (cssByFile.get(file)?.sources ?? []).some((source) => !source.negated),
        )
        if (!hasPositiveSource) {
          addWarning(
            "source-none-without-source",
            "source(none) disables automatic source detection, and this entry or its imported stylesheets declare no positive @source. Register sources in the entry or an imported stylesheet.",
            record.file,
            tailwindImport.line,
          )
        }
      }
    }

    if (record.tailwindImports.length > 0 && record.tailwindDirectives.length > 0) {
      addWarning(
        "mixed-tailwind-directives",
        'This file mixes @import "tailwindcss" with v3 @tailwind directives. Use one entry style matching the app compiler.',
        record.file,
        Math.min(
          record.tailwindImports[0].line,
          ...record.tailwindDirectives.map((directive) => directive.line),
        ),
      )
    }

    for (const importRecord of record.imports) {
      if (
        !importRecord.tailwind &&
        importRecord.resolution.kind === "missing"
      ) {
        addWarning(
          "css-import-missing",
          `@import target "${importRecord.specifier}" was not resolved. Check the relative path or workspace package export.`,
          record.file,
          importRecord.line,
        )
      }
    }

    for (const source of record.sources) {
      if (
        source.resolution?.kind === "missing" &&
        source.path &&
        !source.negated &&
        isValidRelativePath(source.path)
      ) {
        addWarning(
          "source-path-missing",
          `@source path "${source.path}" was not found relative to ${record.file}. Paths resolve relative to the CSS file.`,
          record.file,
          source.line,
        )
      }
    }

    for (const reference of record.references) {
      if (reference.resolution?.kind === "missing") {
        addWarning(
          "reference-target-missing",
          `@reference target "${reference.path}" was not found relative to ${record.file}. Verify the path or package resolution.`,
          record.file,
          reference.line,
        )
      }
    }

    for (const plugin of record.plugins) {
      if (plugin.resolution?.kind === "missing") {
        addWarning(
          "plugin-reference-missing",
          `@plugin target "${plugin.specifier}" was not resolved. Check the relative path or workspace plugin package export.`,
          record.file,
          plugin.line,
        )
      }
    }

    if (
      /\.module\.css$/i.test(record.file) &&
      record.applies.length > 0 &&
      record.references.length === 0
    ) {
      addWarning(
        "module-apply-without-reference",
        "CSS module uses @apply without @reference. If this file is a separate compilation unit, add @reference to the Tailwind entry that defines the utilities; @reference is compile-time context, not a second CSS import.",
        record.file,
        record.applies[0].line,
      )
    }

    if (record.effectiveMajor === 4 && record.tailwindDirectives.length > 0) {
      addWarning(
        "v3-directives-with-v4",
        'Found v3 @tailwind directives in a Tailwind v4 project. Use @import "tailwindcss"; and migrate the entry.',
        record.file,
        record.tailwindDirectives[0].line,
      )
    }

    if (record.effectiveMajor === 3) {
      const v4Features = [
        ...record.tailwindImports.map((item) => ({
          line: item.line,
          label: '@import "tailwindcss"',
        })),
        ...record.themes.map((item) => ({ line: item.line, label: "@theme" })),
        ...record.utilities.map((item) => ({ line: item.line, label: "@utility" })),
        ...record.customVariants.map((item) => ({
          line: item.line,
          label: "@custom-variant",
        })),
        ...record.sources.map((item) => ({ line: item.line, label: "@source" })),
        ...record.references.map((item) => ({ line: item.line, label: "@reference" })),
      ].sort((a, b) => a.line - b.line)
      if (v4Features.length > 0) {
        addWarning(
          "v4-syntax-with-v3",
          `Found Tailwind v4-only syntax in a v3 project (${v4Features[0].label}). Keep v3 syntax or migrate deliberately.`,
          record.file,
          v4Features[0].line,
        )
      }
    }
  }

  const hasPackageSignal = packages.some(
    (pkg) => pkg.declared.length > 0 || pkg.installedVersion !== null,
  )
  const hasConfigSignal = tailwindConfigFiles.length > 0
  const hasEntrySignal = css.some((record) => record.isEntry)
  if (!hasPackageSignal && !hasConfigSignal && !hasEntrySignal) {
    addWarning(
      "no-tailwind-detected",
      "No Tailwind dependency, CSS entry, or tailwind.config file was found. Run the tool on the app directory or verify this is a Tailwind project.",
    )
  } else if (!hasEntrySignal) {
    addWarning(
      "no-tailwind-entry",
      'No CSS entry containing @import "tailwindcss" or @tailwind directives was found. Check the app that emits CSS or create its entry.',
    )
  }

  warnings.sort(
    (a, b) =>
      byCodePoint(a.file ?? "", b.file ?? "") ||
      (a.line ?? 0) - (b.line ?? 0) ||
      byCodePoint(a.code, b.code) ||
      byCodePoint(a.message, b.message),
  )

  const rootManifest = packageManifests.get(".") ?? null
  const declaredPackageManager =
    typeof rootManifest?.packageManager === "string" ? rootManifest.packageManager : null
  const rootLockfiles = lockFiles
    .filter((file) => !file.rel.includes("/"))
    .map((file) => file.name)
    .sort(byCodePoint)
  const lockDetected =
    rootLockfiles.map((name) => LOCKFILE_MANAGERS.get(name)).find(Boolean) ?? null
  const detectedPackageManager = declaredPackageManager
    ? declaredPackageManager.split("@")[0]
    : lockDetected

  const workspaceSignals = []
  if (rootManifest && rootManifest.workspaces) workspaceSignals.push("package.json#workspaces")
  if (workspaceFilePresent) workspaceSignals.push("pnpm-workspace.yaml")

  const relationships = []
  for (const record of css) {
    for (const importRecord of record.imports) {
      relationships.push({
        from: record.file,
        to: importRecord.resolution.target,
        type: importRecord.tailwind ? "tailwind-import" : "css-import",
        line: importRecord.line,
        specifier: importRecord.specifier,
        exists: importRecord.resolution.exists,
      })
    }
    for (const source of record.sources) {
      relationships.push({
        from: record.file,
        to: source.resolution?.target ?? null,
        type: "css-source",
        line: source.line,
        negated: source.negated,
        inline: source.inline,
        scope: source.resolution?.kind ?? "inline",
      })
    }
    for (const reference of record.references) {
      relationships.push({
        from: record.file,
        to: reference.resolution.target,
        type: "css-reference",
        line: reference.line,
        specifier: reference.path,
        exists: reference.resolution.exists,
      })
    }
    for (const plugin of record.plugins) {
      relationships.push({
        from: record.file,
        to: plugin.resolution.target,
        type: "css-plugin",
        line: plugin.line,
        specifier: plugin.specifier,
        exists: plugin.resolution.exists,
      })
    }
    for (const config of record.configs) {
      relationships.push({
        from: record.file,
        to: config.resolution.target,
        type: "css-config",
        line: config.line,
        specifier: config.specifier,
        exists: config.resolution.exists,
      })
    }
  }
  for (const [file, imports] of jsImportsByFile) {
    for (const item of imports) {
      if (
        (item.resolution.kind === "local" || item.resolution.kind === "workspace") &&
        item.resolution.target.endsWith(".css")
      ) {
        relationships.push({
          from: file,
          to: item.resolution.target,
          type: "source-imports-css",
          line: item.line,
          specifier: item.specifier,
        })
      }
      if (configFiles.some((config) => config.rel === file)) {
        if (
          (item.resolution.kind === "local" || item.resolution.kind === "workspace") &&
          pluginByFile.has(item.resolution.target)
        ) {
          relationships.push({
            from: file,
            to: item.resolution.target,
            type: "config-plugin",
            line: item.line,
            specifier: item.specifier,
          })
        }
      }
    }
  }
  for (const pkg of packages) {
    const manifest = packageManifests.get(pkg.dir) ?? {}
    for (const scope of DEPENDENCY_FIELDS) {
      const deps = manifest[scope]
      if (!deps || typeof deps !== "object" || Array.isArray(deps)) continue
      for (const dependencyName of Object.keys(deps).sort(byCodePoint)) {
        const target = packageByName.get(dependencyName)
        if (!target || target.dir === pkg.dir) continue
        relationships.push({
          from: pkg.manifest,
          to: target.manifest,
          type: "workspace-dependency",
          name: dependencyName,
        })
      }
    }
  }
  relationships.sort(
    (a, b) =>
      byCodePoint(a.type, b.type) ||
      byCodePoint(a.from, b.from) ||
      byCodePoint(a.to ?? "", b.to ?? "") ||
      (a.line ?? 0) - (b.line ?? 0) ||
      byCodePoint(a.specifier ?? a.name ?? "", b.specifier ?? b.name ?? ""),
  )

  const projects = [...projectRecords.values()].map((project) => {
    const { pkg, adapters, tools, entries, configs, pluginDefinitions } = project
    const roles = []
    if (finalAppProjects.has(pkg.dir)) roles.push("final-app")
    if (pluginDefinitions.length) roles.push("plugin")
    if (
      pkg.declared.length ||
      pkg.installedVersion ||
      entries.length ||
      adapters.length ||
      pkg.effectiveMajor !== null
    ) {
      roles.push("tailwind")
    }
    if (
      pkg.dir === "." &&
      (typeof rootManifest?.workspaces !== "undefined" || workspaceFilePresent)
    ) {
      roles.push("workspace-root")
    }
    if (!roles.length) roles.push("package")
    const orderedRoles = ["final-app", "plugin", "tailwind", "workspace-root", "package"].filter(
      (role) => roles.includes(role),
    )
    return {
      dir: pkg.dir,
      name: pkg.name,
      manifest: pkg.manifest,
      roles: orderedRoles,
      role: orderedRoles[0],
      declaredMajor: pkg.declaredMajor,
      installedMajor: pkg.installedMajor,
      installedVersion: pkg.installedVersion,
      installedLocation: pkg.installedLocation,
      effectiveMajor: pkg.effectiveMajor,
      adapters,
      tools,
      entries,
      configs,
      pluginDefinitions,
    }
  })
  projects.sort((a, b) => byCodePoint(a.dir, b.dir))

  const entries = css
    .filter((record) => record.isEntry)
    .map((record) => record.file)
    .sort(byCodePoint)

  const warningCount = warnings.filter((warning) => warning.severity === "warning").length

  return {
    schemaVersion: 2,
    tool: TOOL,
    root,
    scanned: {
      targetedFiles: files.length,
      packageManifests: packageFiles.length,
      cssFiles: cssFiles.length,
      codeFiles: codeFiles.length,
      codeFilesRead: codeTexts.size,
      configFiles: configFiles.length,
      lockfiles: lockFiles.length,
      truncated,
      codeScanTruncated: codeTruncated,
    },
    packageManager: {
      declared: declaredPackageManager,
      detected: detectedPackageManager,
      lockfiles: rootLockfiles,
    },
    workspace: {
      detected: workspaceSignals.length > 0,
      signals: workspaceSignals,
    },
    tailwind: {
      majors: { distinct: majors, project: projectMajor },
    },
    projects,
    finalApps,
    plugins: pluginRecords,
    pluginReferences,
    utilities,
    entries,
    css,
    configFiles: configFiles.map((file) => file.rel),
    relationships,
    warnings,
    summary: {
      packages: packages.length,
      projects: projects.length,
      finalApps: finalApps.length,
      plugins: pluginRecords.length,
      pluginReferences: pluginReferences.length,
      utilities: utilities.length,
      cssFiles: css.length,
      entries: entries.length,
      relationships: relationships.length,
      warnings: warningCount,
    },
  }
}

function renderMarkdown(report) {
  const lines = [
    "# Tailwind project map",
    "",
    `- Root: \`${report.root}\``,
    `- Tool: ${report.tool.name} ${report.tool.version}`,
    `- Projects: ${report.summary.projects}; final apps: ${report.summary.finalApps}; plugins: ${report.summary.plugins}; utilities: ${report.summary.utilities}`,
    `- CSS entries: ${report.summary.entries}; relationships: ${report.summary.relationships}; warnings: ${report.summary.warnings}`,
    `- Tailwind majors: ${report.tailwind.majors.distinct.length ? report.tailwind.majors.distinct.join(", ") : "not detected"}`,
  ]
  if (report.scanned.truncated || report.scanned.codeScanTruncated) {
    lines.push("- Scan hit a limit; some files or code were not inspected.")
  }

  lines.push("", "## Final apps", "")
  if (!report.finalApps.length) {
    lines.push("- None detected. A final app needs a Tailwind CSS entry plus a Vite, PostCSS, webpack or Tailwind CLI adapter.")
  } else {
    for (const app of report.finalApps) {
      lines.push(
        `- \`${app.project}\`${app.name ? ` (${app.name})` : ""} — tools: ${app.tools.join(", ")}; major: ${app.major ?? "unknown"}`,
      )
      for (const entry of app.entries) {
        lines.push(
          `  - entry \`${entry.file}\` (${entry.style}); loaded CSS: ${entry.loadedCss.map((file) => `\`${file}\``).join(", ")}`,
        )
        lines.push(
          `  - loaded plugins: ${entry.loadedPlugins.length ? entry.loadedPlugins.map((file) => `\`${file}\``).join(", ") : "none"}`,
        )
        lines.push(
          `  - utilities: ${entry.utilities.length ? entry.utilities.map((item) => `\`${item.name}\` (${item.kind})`).join(", ") : "none"}`,
        )
      }
    }
  }

  lines.push("", "## Projects", "")
  if (!report.projects.length) {
    lines.push("- None found.")
  } else {
    for (const project of report.projects) {
      lines.push(
        `- \`${project.dir}\`${project.name ? ` (${project.name})` : ""} — roles: ${project.roles.join(", ")}; major: ${project.effectiveMajor ?? "unknown"}; tools: ${project.tools.length ? project.tools.join(", ") : "none"}; entries: ${project.entries.length}; plugin definitions: ${project.pluginDefinitions.length}`,
      )
    }
  }

  lines.push("", "## Plugins", "")
  if (!report.plugins.length && !report.pluginReferences.length) {
    lines.push("- None found.")
  } else {
    for (const plugin of report.plugins) {
      lines.push(
        `- definition \`${plugin.file}:${plugin.line}\` (${plugin.configurable ? "withOptions" : "fixed"}) — package: ${plugin.packageName ?? plugin.project ?? "unknown"}; APIs: ${plugin.apis.length ? plugin.apis.join(", ") : "none"}; referenced by: ${plugin.referencedBy.length ? plugin.referencedBy.map((file) => `\`${file}\``).join(", ") : "none"}`,
      )
    }
    for (const ref of report.pluginReferences) {
      const options = Object.keys(ref.options ?? {}).length
        ? ` options: ${JSON.stringify(ref.options)}`
        : ""
      const definitions = ref.definitions.length
        ? ` -> ${ref.definitions.map((file) => `\`${file}\``).join(", ")}`
        : ""
      lines.push(
        `- reference \`${ref.file}:${ref.line}\` @plugin "${ref.specifier}"${options}${definitions} (${ref.resolution.kind})`,
      )
    }
  }

  lines.push("", "## Utilities", "")
  if (!report.utilities.length) {
    lines.push("- None found.")
  } else {
    for (const utility of report.utilities) {
      lines.push(
        `- \`${utility.name}\` — ${utility.kind} via ${utility.syntax}; \`${utility.file}:${utility.line}\`${utility.plugin ? `; plugin \`${utility.plugin}\`` : ""}`,
      )
    }
  }

  lines.push("", "## CSS files", "")
  if (!report.css.length) {
    lines.push("- None found.")
  } else {
    for (const record of report.css) {
      lines.push(
        `- \`${record.file}\` (${record.isEntry ? `entry: ${record.entryStyle}` : "stylesheet"}; owner: ${record.ownerPackage ?? "unknown"})`,
      )
      if (record.imports.length) {
        lines.push(
          `  - imports: ${record.imports
            .map(
              (item) =>
                `line ${item.line} ${item.raw} -> ${item.resolution?.target ?? "?"} [${item.resolution?.kind ?? "unknown"}]`,
            )
            .join("; ")}`,
        )
      }
      if (record.plugins.length) {
        lines.push(
          `  - plugins: ${record.plugins
            .map(
              (item) =>
                `line ${item.line} ${item.specifier} -> ${item.resolution?.target ?? "?"} [${item.resolution?.kind ?? "unknown"}]`,
            )
            .join("; ")}`,
        )
      }
      if (record.configs.length) {
        lines.push(
          `  - configs: ${record.configs
            .map(
              (item) =>
                `line ${item.line} ${item.specifier} -> ${item.resolution?.target ?? "?"} [${item.resolution?.kind ?? "unknown"}]`,
            )
            .join("; ")}`,
        )
      }
      if (record.utilities.length) {
        lines.push(
          `  - @utility: ${record.utilities
            .map((item) => `line ${item.line} ${item.name}`)
            .join("; ")}`,
        )
      }
    }
  }

  lines.push("", "## Relationships", "")
  if (!report.relationships.length) {
    lines.push("- None found.")
  } else {
    for (const relationship of report.relationships) {
      const detail =
        relationship.line !== undefined
          ? ` (line ${relationship.line}${relationship.specifier ? `, ${relationship.specifier}` : ""})`
          : relationship.name
            ? ` (${relationship.name})`
            : ""
      lines.push(
        `- \`${relationship.from}\` --${relationship.type}--> \`${relationship.to ?? "inline"}\`${detail}`,
      )
    }
  }

  lines.push("", "## Warnings", "")
  if (!report.warnings.length) {
    lines.push("- No static warnings. This does not prove the build or page works.")
  } else {
    for (const warning of report.warnings) {
      const location = warning.file
        ? `\`${warning.file}${warning.line ? `:${warning.line}` : ""}\``
        : "project"
      lines.push(
        `- **${warning.severity}** \`${warning.code}\` (${location}): ${warning.message}`,
      )
    }
  }

  lines.push(
    "",
    "## Limits",
    "",
    "- Static filename, CSS at-rule and JavaScript/TypeScript import scan. It skips `node_modules` and build/cache directories, does not execute code, resolve package `imports`, compile Tailwind or inspect browser output.",
    "- The map is a lead for the first inspection pass. Confirm generated selectors and computed styles in the project build.",
    "",
  )
  return lines.join("\n")
}

async function main() {
  try {
    const args = parseArgs(process.argv.slice(2))
    if (args.help) {
      process.stdout.write(USAGE)
      return
    }
    const report = await scanProject(args.root)
    process.stdout.write(args.json ? `${JSON.stringify(report, null, 2)}\n` : renderMarkdown(report))
  } catch (error) {
    process.stderr.write(`tailwind-map: ${error instanceof Error ? error.message : String(error)}\n`)
    process.exitCode = error instanceof CliError ? error.exitCode : 2
  }
}

await main()
