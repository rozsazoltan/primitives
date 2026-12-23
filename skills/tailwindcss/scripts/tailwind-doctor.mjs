#!/usr/bin/env node
/**
 * Read-only Tailwind CSS project inventory and conservative static diagnostics.
 *
 * Usage: node scripts/tailwind-doctor.mjs [project-root] [--json]
 * Exit codes: 0 report produced, 2 invalid arguments or project path.
 */

import { readFile, readdir, stat } from "node:fs/promises"
import path from "node:path"
import process from "node:process"

const TOOL = { name: "tailwind-doctor", version: "1.0.0" }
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
const USAGE = `Usage: node scripts/tailwind-doctor.mjs [project-root] [--json]

Read-only Tailwind CSS project inventory. Scans package manifests, lockfiles,
config filenames and .css files, then prints a deterministic report.
No files are written and no build or package-manager command is run.

Options:
  --json      Print the structured report as JSON.
  -h, --help  Show this help.

Exit codes:
  0  Report produced (findings are reported in the output).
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
          name.endsWith(".css")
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
  )
  const lineFor = extractLineNumbers(stripped)
  const all = (regex) => Array.from(stripped.matchAll(regex))

  const imports = all(/@import\b[^;{}]*tailwindcss[^;{}]*;?/g).map((match) => {
    const raw = collapseWhitespace(match[0])
    return {
      line: lineFor(match.index),
      raw,
      sourceNone: /source\s*\(\s*none\s*\)/.test(raw),
      urlSyntax: /url\s*\(/.test(raw),
    }
  })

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
    return {
      line: lineFor(match.index),
      raw,
      path: extractQuoted(raw),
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

  const plugins = all(/@plugin\b\s*([^;{}\n]*);?/g).map((match) => ({
    line: lineFor(match.index),
    raw: collapseWhitespace(match[0]),
  }))

  const configs = all(/@config\b\s*([^;{}\n]*);?/g).map((match) => {
    const raw = collapseWhitespace(match[0])
    return {
      line: lineFor(match.index),
      raw,
      path: extractQuoted(raw) ?? raw.replace(/^@config\s+/, "").trim(),
    }
  })

  const variants = all(/@variant\s+([^\s{;]+)/g).map((match) => ({
    line: lineFor(match.index),
    name: match[1],
  }))

  return {
    file: rel,
    isEntry: imports.length > 0 || tailwindDirectives.length > 0,
    imports,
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
  const withTailwind = candidates.filter((pkg) => pkg.effectiveMajor !== null)
  const pool = withTailwind.length ? withTailwind : candidates
  return pool.sort((a, b) => b.dir.length - a.dir.length || byCodePoint(a.dir, b.dir))[0]
}

function isValidRelativePath(value) {
  return /^\.\.?\//.test(value)
}

async function scanProject(root) {
  let rootStat
  try {
    rootStat = await stat(root)
  } catch {
    throw new CliError(`Project path does not exist: ${root}`)
  }
  if (!rootStat.isDirectory()) throw new CliError(`Project path is not a directory: ${root}`)

  const findings = []
  const addFinding = (code, message, file = null, line = null, severity = "warning") => {
    findings.push({ code, severity, file, line, message })
  }

  const { files, truncated } = await walkFiles(root)
  if (truncated) {
    addFinding(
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
      addFinding(
        "invalid-package-json",
        `Could not parse package.json: ${error instanceof Error ? error.message : String(error)}`,
        file.rel,
      )
      continue
    }
    if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
      addFinding("invalid-package-json", "package.json must contain a JSON object.", file.rel)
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
      addFinding(
        "installed-declared-major-mismatch",
        `Declared tailwindcss range "${direct?.range}" implies major ${declaredMajor}, but installed version ${installedVersion} is major ${installedMajor} (${installedLocation} node_modules). Re-check the resolved version for this app.`,
        file.rel,
      )
    }
  }

  packages.sort((a, b) => byCodePoint(a.dir, b.dir))

  const majors = [...new Set(packages.map((pkg) => pkg.effectiveMajor).filter((major) => major !== null))].sort(
    (a, b) => a - b,
  )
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
    addFinding(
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
      addFinding(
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

  const hasAtConfig = css.some((record) => record.configs.length > 0)
  const tailwindConfigFiles = configFiles.filter((file) => /^tailwind\.config\./.test(file.name))
  const hasV4Evidence =
    packages.some((pkg) => pkg.effectiveMajor === 4) ||
    css.some((record) => record.effectiveMajor === 4)

  if (hasV4Evidence && !hasAtConfig) {
    for (const configFile of tailwindConfigFiles) {
      addFinding(
        "legacy-config-not-loaded",
        "Tailwind v4 uses CSS-first configuration; a tailwind.config.* file is not auto-detected. Load it explicitly with @config or migrate its settings into CSS.",
        configFile.rel,
      )
    }
  }

  for (const record of css) {
    for (const importRecord of record.imports) {
      if (importRecord.urlSyntax) {
        addFinding(
          "tailwind-import-url-syntax",
          'Use @import "tailwindcss"; — Tailwind v4 expects the string form, not url("tailwindcss").',
          record.file,
          importRecord.line,
        )
      }
    }

    if (record.imports.length > 0 && record.tailwindDirectives.length > 0) {
      addFinding(
        "mixed-tailwind-directives",
        'This file mixes @import "tailwindcss" with v3 @tailwind directives. Use one entry style matching the app compiler.',
        record.file,
        Math.min(
          record.imports[0].line,
          ...record.tailwindDirectives.map((directive) => directive.line),
        ),
      )
    }

    for (const importRecord of record.imports) {
      if (importRecord.sourceNone && record.sources.length === 0) {
        addFinding(
          "source-none-without-source",
          "source(none) disables automatic source detection, and this file has no @source directive. Register sources in this entry or an imported stylesheet.",
          record.file,
          importRecord.line,
        )
      }
    }

    for (const source of record.sources) {
      if (
        source.path &&
        !source.negated &&
        !source.inline &&
        !path.isAbsolute(source.path) &&
        !/[*?[\]{}()]/.test(source.path) &&
        isValidRelativePath(source.path)
      ) {
        const resolved = path.resolve(path.dirname(path.join(root, record.file)), source.path)
        if (!(await pathExists(resolved))) {
          addFinding(
            "source-path-missing",
            `@source path "${source.path}" was not found relative to ${record.file}. Paths resolve relative to the CSS file.`,
            record.file,
            source.line,
          )
        }
      }
    }

    for (const reference of record.references) {
      if (!reference.path || !isValidRelativePath(reference.path)) continue
      const cssDir = path.dirname(path.join(root, record.file))
      const candidates = [path.resolve(cssDir, reference.path)]
      if (!path.extname(reference.path)) {
        candidates.push(path.resolve(cssDir, `${reference.path}.css`))
      }
      let exists = false
      for (const candidate of candidates) {
        if (await pathExists(candidate)) {
          exists = true
          break
        }
      }
      if (!exists) {
        addFinding(
          "reference-target-missing",
          `@reference target "${reference.path}" was not found relative to ${record.file}. Verify the path or package resolution.`,
          record.file,
          reference.line,
        )
      }
    }

    if (/\.module\.css$/i.test(record.file) && record.applies.length > 0 && record.references.length === 0) {
      addFinding(
        "module-apply-without-reference",
        "CSS module uses @apply without @reference. If this file is a separate compilation unit, add @reference to the Tailwind entry that defines the utilities; @reference is compile-time context, not a second CSS import.",
        record.file,
        record.applies[0].line,
      )
    }

    if (record.effectiveMajor === 4 && record.tailwindDirectives.length > 0) {
      addFinding(
        "v3-directives-with-v4",
        "Found v3 @tailwind directives in a Tailwind v4 project. Use @import \"tailwindcss\"; and migrate the entry.",
        record.file,
        record.tailwindDirectives[0].line,
      )
    }

    if (record.effectiveMajor === 3) {
      const v4Features = [
        ...record.imports.map((item) => ({ line: item.line, label: '@import "tailwindcss"' })),
        ...record.themes.map((item) => ({ line: item.line, label: "@theme" })),
        ...record.utilities.map((item) => ({ line: item.line, label: "@utility" })),
        ...record.customVariants.map((item) => ({ line: item.line, label: "@custom-variant" })),
        ...record.sources.map((item) => ({ line: item.line, label: "@source" })),
        ...record.references.map((item) => ({ line: item.line, label: "@reference" })),
      ].sort((a, b) => a.line - b.line)
      if (v4Features.length > 0) {
        addFinding(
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
    addFinding(
      "no-tailwind-detected",
      "No Tailwind dependency, CSS entry, or tailwind.config file was found. Run the tool on the app directory or verify this is a Tailwind project.",
    )
  } else if (!hasEntrySignal) {
    addFinding(
      "no-tailwind-entry",
      'No CSS entry containing @import "tailwindcss" or @tailwind directives was found. Check the app that emits CSS or create its entry.',
    )
  }

  findings.sort(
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
  const lockDetected = rootLockfiles.map((name) => LOCKFILE_MANAGERS.get(name)).find(Boolean) ?? null
  const detectedPackageManager = declaredPackageManager
    ? declaredPackageManager.split("@")[0]
    : lockDetected

  const workspaceSignals = []
  if (rootManifest && rootManifest.workspaces) workspaceSignals.push("package.json#workspaces")
  if (workspaceFilePresent) workspaceSignals.push("pnpm-workspace.yaml")

  const entries = css.filter((record) => record.isEntry).map((record) => record.file)
  const warnings = findings.filter((finding) => finding.severity === "warning").length

  return {
    schemaVersion: 1,
    tool: TOOL,
    root,
    scanned: {
      targetedFiles: files.length,
      packageManifests: packageFiles.length,
      cssFiles: cssFiles.length,
      configFiles: configFiles.length,
      lockfiles: lockFiles.length,
      truncated,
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
      declared: packages.flatMap((pkg) =>
        pkg.declared.map((dependency) => ({
          package: pkg.dir,
          name: dependency.name,
          range: dependency.range,
          scope: dependency.scope,
        })),
      ),
      installed: packages
        .filter((pkg) => pkg.installedVersion !== null)
        .map((pkg) => ({
          package: pkg.dir,
          version: pkg.installedVersion,
          location: pkg.installedLocation,
        })),
      majors: { distinct: majors, project: projectMajor },
    },
    packages,
    entries,
    css,
    configFiles: configFiles.map((file) => file.rel),
    findings,
    summary: {
      packages: packages.length,
      cssFiles: css.length,
      entries: entries.length,
      warnings,
    },
  }
}

function renderMarkdown(report) {
  const lines = [
    "# Tailwind project report",
    "",
    `- Root: \`${report.root}\``,
    `- Tool: ${report.tool.name} ${report.tool.version}`,
    `- Packages: ${report.summary.packages}; CSS files: ${report.summary.cssFiles}; entries: ${report.summary.entries}`,
    `- Tailwind majors: ${report.tailwind.majors.distinct.length ? report.tailwind.majors.distinct.join(", ") : "not detected"}`,
    `- Findings: ${report.summary.warnings} warning(s)`,
  ]
  if (report.scanned.truncated) {
    lines.push("- Scan hit the file-entry limit; some files were not inspected.")
  }

  lines.push("", "## Packages", "")
  if (report.packages.length === 0) {
    lines.push("- None found.")
  } else {
    for (const pkg of report.packages) {
      const declared = pkg.declared.length
        ? pkg.declared.map((dependency) => `${dependency.name} ${dependency.range} (${dependency.scope})`).join(", ")
        : "no Tailwind packages declared"
      const installed = pkg.installedVersion
        ? `installed ${pkg.installedVersion} (${pkg.installedLocation} node_modules)`
        : "not installed locally"
      lines.push(
        `- \`${pkg.manifest}\`: ${declared}; ${installed}; major ${pkg.effectiveMajor ?? "unknown"}`,
      )
    }
  }

  lines.push("", "## CSS files", "")
  if (report.css.length === 0) {
    lines.push("- None found.")
  } else {
    for (const record of report.css) {
      lines.push(`- \`${record.file}\` (${record.isEntry ? "entry" : "stylesheet"})`)
      if (record.imports.length) {
        lines.push(
          `  - imports: ${record.imports
            .map(
              (item) =>
                `line ${item.line} ${item.raw}${item.sourceNone ? " [source(none)]" : ""}${item.urlSyntax ? " [url syntax]" : ""}`,
            )
            .join("; ")}`,
        )
      }
      if (record.tailwindDirectives.length) {
        lines.push(
          `  - v3 directives: ${record.tailwindDirectives
            .map((item) => `line ${item.line} @tailwind ${item.layer}`)
            .join("; ")}`,
        )
      }
      if (record.sources.length) {
        lines.push(
          `  - @source: ${record.sources
            .map((item) => `line ${item.line} ${item.raw}`)
            .join("; ")}`,
        )
      }
      if (record.references.length) {
        lines.push(
          `  - @reference: ${record.references
            .map((item) => `line ${item.line} ${item.raw}`)
            .join("; ")}`,
        )
      }
      if (record.applies.length) {
        lines.push(
          `  - @apply: ${record.applies.length} (line ${record.applies.map((item) => item.line).join(", ")})`,
        )
      }
      if (record.themes.length) {
        lines.push(
          `  - @theme: ${record.themes
            .map((item) => `line ${item.line} ${item.variant}`)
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
      if (record.customVariants.length) {
        lines.push(
          `  - @custom-variant: ${record.customVariants
            .map((item) => `line ${item.line} ${item.name}`)
            .join("; ")}`,
        )
      }
      if (record.plugins.length) {
        lines.push(
          `  - @plugin: ${record.plugins
            .map((item) => `line ${item.line} ${item.raw}`)
            .join("; ")}`,
        )
      }
      if (record.configs.length) {
        lines.push(
          `  - @config: ${record.configs
            .map((item) => `line ${item.line} ${item.path}`)
            .join("; ")}`,
        )
      }
      if (record.variants.length) {
        lines.push(
          `  - @variant: ${record.variants
            .map((item) => `line ${item.line} ${item.name}`)
            .join("; ")}`,
        )
      }
    }
  }

  lines.push("", "## Findings", "")
  if (report.findings.length === 0) {
    lines.push("- No static findings. This does not prove the build or page works.")
  } else {
    for (const finding of report.findings) {
      const location = finding.file
        ? `\`${finding.file}${finding.line ? `:${finding.line}` : ""}\``
        : "project"
      lines.push(
        `- **${finding.severity}** \`${finding.code}\` (${location}): ${finding.message}`,
      )
    }
  }

  lines.push(
    "",
    "## Limits",
    "",
    "- Static filename and at-rule scan. It does not compile Tailwind, resolve package imports, scan SFC style blocks, or run builds.",
    "- Findings are conservative leads. Confirm the generated selector and computed style in the project build.",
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
    process.stderr.write(`tailwind-doctor: ${error instanceof Error ? error.message : String(error)}\n`)
    process.exitCode = error instanceof CliError ? error.exitCode : 2
  }
}

await main()
