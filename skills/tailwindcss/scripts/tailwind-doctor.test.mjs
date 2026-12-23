import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import test from "node:test"

const cliPath = fileURLToPath(new URL("./tailwind-doctor.mjs", import.meta.url))

async function makeFixture(t, files) {
  const root = await mkdtemp(join(tmpdir(), "tailwind-doctor-"))
  t.after(async () => rm(root, { recursive: true, force: true }))
  for (const [relativeFile, content] of Object.entries(files)) {
    const absoluteFile = join(root, relativeFile)
    await mkdir(dirname(absoluteFile), { recursive: true })
    const value = typeof content === "string" ? content : JSON.stringify(content, null, 2)
    await writeFile(absoluteFile, value)
  }
  return root
}

function runCli(args) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  })
}

function parseReport(root) {
  const result = runCli([root, "--json"])
  assert.equal(result.status, 0, result.stderr)
  return JSON.parse(result.stdout)
}

async function snapshot(dir) {
  const entries = []
  async function walk(current, rel = "") {
    const children = await readdir(current, { withFileTypes: true })
    children.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    for (const child of children) {
      const childRel = rel ? `${rel}/${child.name}` : child.name
      const childAbs = join(current, child.name)
      if (child.isDirectory()) await walk(childAbs, childRel)
      else if (child.isFile()) entries.push({ path: childRel, content: await readFile(childAbs, "utf8") })
    }
  }
  await walk(dir)
  return entries
}

test("reports v4 monorepo source ownership without false warnings", async (t) => {
  const root = await makeFixture(t, {
    "package.json": {
      private: true,
      workspaces: ["apps/*", "packages/*"],
      devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/vite": "^4.1.0" },
    },
    "package-lock.json": "{}",
    "apps/shop/src/app.css": '@import "tailwindcss" source(none);\n@source "../../../packages/ui/src";\n',
    "packages/ui/src/Badge.tsx": 'export const Badge = () => <span className="p-7" />\n',
  })

  const report = parseReport(root)
  assert.deepEqual(report.findings, [])
  assert.deepEqual(report.entries, ["apps/shop/src/app.css"])
  assert.equal(report.workspace.detected, true)
  assert.equal(report.packageManager.detected, "npm")
  assert.equal(report.packages[0].declaredMajor, 4)
  assert.equal(report.packages[0].effectiveMajor, 4)
  assert.equal(report.css[0].imports[0].sourceNone, true)
  assert.equal(report.css[0].sources[0].path, "../../../packages/ui/src")
})

test("flags source(none) without @source and url import syntax", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "src/app.css": '@import "tailwindcss" source(none);\n',
    "src/other.css": '@import url("tailwindcss");\n',
  })

  const report = parseReport(root)
  assert.deepEqual(
    report.findings.map((finding) => [finding.code, finding.file, finding.line]),
    [
      ["source-none-without-source", "src/app.css", 1],
      ["tailwind-import-url-syntax", "src/other.css", 1],
    ],
  )
})

test("flags CSS module @apply without @reference and missing reference targets", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "app.css": '@import "tailwindcss";\n@utility chip {\n  border: 1px solid;\n}\n',
    "src/Bad.module.css": "@apply chip;\n",
    "src/Good.module.css": '@reference "../app.css";\n.box { @apply chip; }\n',
    "src/Broken.module.css": '@reference "./missing.css";\n.box { @apply chip; }\n',
  })

  const report = parseReport(root)
  assert.deepEqual(
    report.findings.map((finding) => [finding.code, finding.file, finding.line]),
    [
      ["module-apply-without-reference", "src/Bad.module.css", 1],
      ["reference-target-missing", "src/Broken.module.css", 1],
    ],
  )
})

test("detects v4 legacy config and suppresses it when @config is present", async (t) => {
  const rootWithLegacyConfig = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.0.0" } },
    "tailwind.config.cjs": "module.exports = {}\n",
    "src/app.css": '@import "tailwindcss";\n',
  })
  const legacyReport = parseReport(rootWithLegacyConfig)
  assert.deepEqual(
    legacyReport.findings.map((finding) => [finding.code, finding.file]),
    [["legacy-config-not-loaded", "tailwind.config.cjs"]],
  )

  const rootWithAtConfig = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.0.0" } },
    "tailwind.config.cjs": "module.exports = {}\n",
    "src/app.css": '@import "tailwindcss";\n@config "../tailwind.config.cjs";\n',
  })
  const atConfigReport = parseReport(rootWithAtConfig)
  assert.deepEqual(atConfigReport.findings, [])
  assert.equal(atConfigReport.css[0].configs[0].path, "../tailwind.config.cjs")
})

test("distinguishes v3 and v4 entry syntax by detected major", async (t) => {
  const v3Root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^3.4.17" } },
    "src/app.css": "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n",
  })
  const v3Report = parseReport(v3Root)
  assert.deepEqual(v3Report.findings, [])
  assert.equal(v3Report.css[0].effectiveMajor, 3)
  assert.equal(v3Report.css[0].tailwindDirectives.length, 3)
  assert.deepEqual(v3Report.entries, ["src/app.css"])

  const v4WithV3Syntax = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "src/app.css": "@tailwind base;\n",
  })
  assert.deepEqual(
    parseReport(v4WithV3Syntax).findings.map((finding) => finding.code),
    ["v3-directives-with-v4"],
  )

  const v3WithV4Syntax = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^3.4.17" } },
    "src/app.css": '@import "tailwindcss";\n',
  })
  assert.deepEqual(
    parseReport(v3WithV4Syntax).findings.map((finding) => finding.code),
    ["v4-syntax-with-v3"],
  )
})

test("parses inline @source braces without reporting a missing path", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "src/app.css":
      '@import "tailwindcss" source(none);\n@source inline("bg-red-{50,100}");\n',
  })

  const report = parseReport(root)
  assert.deepEqual(report.findings, [])
  assert.equal(report.css[0].sources.length, 1)
  assert.equal(report.css[0].sources[0].inline, true)
  assert.equal(report.css[0].sources[0].path, null)
  assert.equal(report.css[0].sources[0].raw, '@source inline("bg-red-{50,100}");')
})

test("warns on mixed Tailwind majors across workspace packages", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { private: true, workspaces: ["apps/*"] },
    "apps/a/package.json": { devDependencies: { tailwindcss: "^3.4.17" } },
    "apps/a/src/app.css": "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n",
    "apps/b/package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "apps/b/src/app.css": '@import "tailwindcss";\n',
  })

  const report = parseReport(root)
  assert.deepEqual(report.findings.map((finding) => finding.code), ["mixed-tailwind-majors"])
  assert.deepEqual(report.tailwind.majors.distinct, [3, 4])
  assert.equal(report.tailwind.majors.project, null)
  assert.deepEqual(report.entries, ["apps/a/src/app.css", "apps/b/src/app.css"])
})

test("is deterministic, read-only, and renders Markdown", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "src/app.css": '@import "tailwindcss";\n@utility chip { color: red; }\n',
    "src/Bad.module.css": "@apply chip;\n",
  })
  const before = await snapshot(root)

  const first = runCli([root, "--json"])
  const second = runCli([root, "--json"])
  assert.equal(first.status, 0, first.stderr)
  assert.equal(second.status, 0, second.stderr)
  assert.equal(first.stdout, second.stdout)

  const after = await snapshot(root)
  assert.deepEqual(after, before)

  const markdown = runCli([root])
  assert.equal(markdown.status, 0, markdown.stderr)
  assert.match(markdown.stdout, /# Tailwind project report/)
  assert.match(markdown.stdout, /module-apply-without-reference/)
})

test("handles help, unknown options, invalid paths, and non-Tailwind projects", async (t) => {
  const root = await makeFixture(t, { "package.json": { private: true } })

  const emptyReport = parseReport(root)
  assert.deepEqual(emptyReport.findings.map((finding) => finding.code), ["no-tailwind-detected"])

  const help = runCli(["--help"])
  assert.equal(help.status, 0, help.stderr)
  assert.match(help.stdout, /^Usage: node scripts\/tailwind-doctor\.mjs/)

  const missing = runCli([join(root, "does-not-exist")])
  assert.equal(missing.status, 2)
  assert.match(missing.stderr, /Project path does not exist/)

  const badOption = runCli([root, "--bogus"])
  assert.equal(badOption.status, 2)
  assert.match(badOption.stderr, /Unknown option/)
})
