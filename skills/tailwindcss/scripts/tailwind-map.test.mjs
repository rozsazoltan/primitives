import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import test from "node:test"

const cliPath = fileURLToPath(new URL("./tailwind-map.mjs", import.meta.url))

async function makeFixture(t, files) {
  const root = await mkdtemp(join(tmpdir(), "tailwind-map-"))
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

function relationshipsOf(report, type) {
  return report.relationships.filter((relationship) => relationship.type === type)
}

test("maps v4 monorepo final apps, adapters, CSS closure and utilities", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { private: true, workspaces: ["apps/*", "packages/*"] },
    "package-lock.json": {},
    "apps/shop/package.json": {
      name: "shop",
      devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/vite": "^4.1.0" },
    },
    "apps/shop/vite.config.ts": "export default {}\n",
    "apps/shop/src/app.css": [
      '@import "tailwindcss" source(none);',
      '@import "./theme.css";',
      '@source "../../../packages/ui/src";',
      "",
    ].join("\n"),
    "apps/shop/src/theme.css": "@utility tabular {\n  font-variant-numeric: tabular-nums;\n}\n",
    "apps/admin/package.json": {
      name: "admin",
      devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/postcss": "^4.1.0" },
    },
    "apps/admin/postcss.config.mjs": 'export default { plugins: { "@tailwindcss/postcss": {} } }\n',
    "apps/admin/src/app.css": '@import "tailwindcss" source(none);\n@source "./";\n',
    "packages/ui/package.json": { name: "@acme/ui", main: "src/index.ts" },
    "packages/ui/src/Badge.tsx": 'export const Badge = () => <span className="p-7" />\n',
  })

  const report = parseReport(root)
  assert.equal(report.schemaVersion, 2)
  assert.equal(report.tool.name, "tailwind-map")
  assert.equal(report.summary.finalApps, 2)
  assert.deepEqual(report.warnings, [])

  const apps = new Map(report.finalApps.map((app) => [app.project, app]))
  assert.deepEqual(apps.get("apps/shop").tools, ["vite"])
  assert.deepEqual(apps.get("apps/shop").entries[0].loadedCss, [
    "apps/shop/src/app.css",
    "apps/shop/src/theme.css",
  ])
  assert.deepEqual(apps.get("apps/shop").entries[0].utilities.map((item) => item.name), ["tabular"])
  assert.deepEqual(apps.get("apps/admin").tools, ["postcss"])
  assert.deepEqual(apps.get("apps/admin").entries[0].utilities, [])

  assert.equal(relationshipsOf(report, "tailwind-import").length, 2)
  assert.deepEqual(
    relationshipsOf(report, "css-import").map((item) => [item.from, item.to]),
    [["apps/shop/src/app.css", "apps/shop/src/theme.css"]],
  )
  assert.ok(
    relationshipsOf(report, "css-source").some(
      (item) => item.from === "apps/shop/src/app.css" && item.to === "packages/ui/src" && item.scope === "local",
    ),
  )
})

test("maps local JS plugins, literal options, plugin utilities and relationships", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/vite": "^4.1.0" } },
    "vite.config.mjs": "export default {}\n",
    "src/app.css": [
      '@import "tailwindcss";',
      '@plugin "../plugins/acme.js" {',
      "  density: compact;",
      "  enabled: true;",
      "  scale: 1.5;",
      "  layers: [base, utilities];",
      "}",
      "",
    ].join("\n"),
    "plugins/acme.js": [
      'import plugin from "tailwindcss/plugin"',
      "export default plugin.withOptions(",
      "  (options = {}) => ({",
      "    addBase({ body: { backgroundColor: 'white' } }),",
      "    addUtilities({ '.content-auto': { contentVisibility: 'auto' } }),",
      "    matchUtilities({ 'tab-size': (value) => ({ tabSize: value }) }, { values: {} }),",
      "    addVariant('optional', '&:optional'),",
      "  }),",
      "  (options = {}) => ({ theme: { extend: { colors: {} } } }),",
      ")",
      "",
    ].join("\n"),
  })

  const report = parseReport(root)
  assert.deepEqual(report.warnings, [])
  assert.equal(report.plugins.length, 1)
  assert.equal(report.plugins[0].file, "plugins/acme.js")
  assert.equal(report.plugins[0].configurable, true)
  assert.equal(report.plugins[0].referencedBy.includes("src/app.css"), true)

  assert.equal(report.pluginReferences.length, 1)
  assert.deepEqual(report.pluginReferences[0].options, {
    density: "compact",
    enabled: true,
    scale: 1.5,
    layers: ["base", "utilities"],
  })
  assert.equal(report.pluginReferences[0].resolution.kind, "local")
  assert.equal(report.pluginReferences[0].resolution.target, "plugins/acme.js")
  assert.deepEqual(report.pluginReferences[0].definitions, ["plugins/acme.js"])

  assert.deepEqual(
    report.utilities.map((item) => [item.name, item.kind, item.syntax]),
    [
      ["content-auto", "plugin-static", "addUtilities"],
      ["tab-size", "plugin-functional", "matchUtilities"],
    ],
  )
  assert.deepEqual(
    report.finalApps[0].entries[0].utilities.map((item) => item.name),
    ["content-auto", "tab-size"],
  )
  assert.deepEqual(
    relationshipsOf(report, "css-plugin").map((item) => [item.from, item.to]),
    [["src/app.css", "plugins/acme.js"]],
  )
})

test("maps v3 directives, config plugin imports and workspace plugin packages", async (t) => {
  const v3Root = await makeFixture(t, {
    "package.json": {
      devDependencies: { tailwindcss: "^3.4.0" },
      scripts: { build: "tailwindcss -i src/app.css -o dist/app.css" },
    },
    "tailwind.config.js": 'const buttons = require("./plugins/buttons")\nmodule.exports = { plugins: [buttons] }\n',
    "plugins/buttons.js": [
      'const plugin = require("tailwindcss/plugin")',
      "module.exports = plugin(function ({ addUtilities }) {",
      "  addUtilities({ '.btn': { borderRadius: '0.25rem' } })",
      "})",
      "",
    ].join("\n"),
    "src/app.css": "@tailwind base;\n@tailwind utilities;\n",
  })

  const v3 = parseReport(v3Root)
  assert.deepEqual(v3.warnings, [])
  assert.equal(v3.finalApps.length, 1)
  assert.deepEqual(v3.finalApps[0].tools, ["cli"])
  assert.equal(v3.finalApps[0].entries[0].style, "v3-directives")
  assert.equal(v3.plugins[0].file, "plugins/buttons.js")
  assert.equal(v3.plugins[0].referencedBy.includes("tailwind.config.js"), true)
  assert.deepEqual(
    relationshipsOf(v3, "config-plugin").map((item) => [item.from, item.to]),
    [["tailwind.config.js", "plugins/buttons.js"]],
  )

  const workspaceRoot = await makeFixture(t, {
    "package.json": { private: true, workspaces: ["apps/*", "packages/*"] },
    "apps/web/package.json": {
      name: "web",
      dependencies: { "@acme/tw-plugin": "workspace:*" },
      devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/vite": "^4.1.0" },
    },
    "apps/web/vite.config.js": "export default {}\n",
    "apps/web/app.css": '@import "tailwindcss";\n@plugin "@acme/tw-plugin";\n',
    "packages/tw-plugin/package.json": { name: "@acme/tw-plugin", exports: "./index.js" },
    "packages/tw-plugin/index.js": [
      'import plugin from "tailwindcss/plugin"',
      "export default plugin(({ addUtilities }) => {",
      "  addUtilities({ '.flow-root': { display: 'flow-root' } })",
      "})",
      "",
    ].join("\n"),
  })

  const workspace = parseReport(workspaceRoot)
  assert.equal(workspace.pluginReferences[0].resolution.kind, "workspace")
  assert.equal(workspace.pluginReferences[0].resolution.target, "packages/tw-plugin/index.js")
  assert.deepEqual(workspace.pluginReferences[0].definitions, ["packages/tw-plugin/index.js"])
  assert.ok(
    relationshipsOf(workspace, "workspace-dependency").some(
      (item) =>
        item.from === "apps/web/package.json" &&
        item.to === "packages/tw-plugin/package.json" &&
        item.name === "@acme/tw-plugin",
    ),
  )
  assert.equal(workspace.utilities[0].file, "packages/tw-plugin/index.js")
  assert.equal(workspace.plugins[0].project, "packages/tw-plugin")
})

test("reports conservative warnings for source, reference, plugin, config and syntax regressions", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/cli": "^4.1.0" } },
    "tailwind.config.js": "export default {}\n",
    "src/app.css": '@import "tailwindcss" source(none);\n@tailwind utilities;\n',
    "src/url.css": '@import url("tailwindcss");\n',
    "src/Bad.module.css": "@apply chip;\n",
    "src/Broken.module.css": '@reference "./missing.css";\n.x { @apply chip; }\n',
    "src/plugin.css": '@plugin "./missing-plugin.js";\n',
  })

  const report = parseReport(root)
  const codes = report.warnings.map((item) => item.code)
  for (const expected of [
    "source-none-without-source",
    "tailwind-import-url-syntax",
    "v3-directives-with-v4",
    "module-apply-without-reference",
    "reference-target-missing",
    "plugin-reference-missing",
    "legacy-config-not-loaded",
  ]) {
    assert.ok(codes.includes(expected), `missing warning ${expected}: ${codes.join(", ")}`)
  }
  assert.equal(report.warnings.some((item) => item.severity === "error"), false)
})

test("reports v4 syntax in a v3 project and mixed major workspaces", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { private: true, workspaces: ["apps/*"] },
    "apps/legacy/package.json": { devDependencies: { tailwindcss: "^3.4.0" } },
    "apps/legacy/app.css": '@import "tailwindcss";\n@theme { --color-brand: red; }\n',
    "apps/modern/package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "apps/modern/app.css": '@import "tailwindcss";\n',
  })

  const report = parseReport(root)
  const codes = report.warnings.map((item) => item.code)
  assert.ok(codes.includes("v4-syntax-with-v3"))
  assert.ok(codes.includes("mixed-tailwind-majors"))
})

test("resolves CSS references and reports missing CSS imports", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0" } },
    "src/app.css": '@import "tailwindcss";\n@import "./tokens.css";\n@import "./missing.css";\n',
    "src/tokens.css": "@theme { --color-brand: #123456; }\n",
    "src/Button.module.css": '@reference "./app.css";\n.button { @apply chip; }\n',
  })

  const report = parseReport(root)
  assert.equal(relationshipsOf(report, "css-import").find((item) => item.to === "src/tokens.css").exists, true)
  assert.equal(relationshipsOf(report, "css-import").find((item) => item.to === "src/missing.css").exists, false)
  assert.equal(relationshipsOf(report, "css-reference")[0].to, "src/app.css")
  assert.ok(report.warnings.some((item) => item.code === "css-import-missing"))
  assert.equal(report.warnings.some((item) => item.code === "reference-target-missing"), false)
})

test("is deterministic, read-only and renders Markdown with help and exit-code contracts", async (t) => {
  const root = await makeFixture(t, {
    "package.json": { devDependencies: { tailwindcss: "^4.1.0", "@tailwindcss/vite": "^4.1.0" } },
    "vite.config.ts": "export default {}\n",
    "src/app.css": '@import "tailwindcss";\n@utility tabular { font-variant-numeric: tabular-nums; }\n',
  })
  const before = await snapshot(root)
  const first = runCli([root, "--json"])
  const second = runCli([root, "--json"])
  assert.equal(first.status, 0, first.stderr)
  assert.equal(first.stdout, second.stdout)
  assert.deepEqual(await snapshot(root), before)
  const parsed = JSON.parse(first.stdout)
  assert.equal(parsed.finalApps[0].tools[0], "vite")

  const markdown = runCli([root])
  assert.equal(markdown.status, 0, markdown.stderr)
  for (const heading of [
    "# Tailwind project map",
    "## Final apps",
    "## Projects",
    "## Plugins",
    "## Utilities",
    "## Relationships",
    "## Warnings",
    "## Limits",
  ]) {
    assert.ok(markdown.stdout.includes(heading), `missing Markdown heading ${heading}`)
  }

  const help = runCli(["--help"])
  assert.equal(help.status, 0, help.stderr)
  assert.match(help.stdout, /tailwind-map\.mjs \[project-root\] \[--json\]/)

  const missing = runCli([join(root, "does-not-exist")])
  assert.equal(missing.status, 2)
  assert.match(missing.stderr, /^tailwind-map:/)

  const unknown = runCli([root, "--unknown"])
  assert.equal(unknown.status, 2)
})

test("reports non-Tailwind directories without failing", async (t) => {
  const root = await makeFixture(t, { "package.json": { name: "plain" } })
  const report = parseReport(root)
  assert.equal(report.summary.finalApps, 0)
  assert.ok(report.warnings.some((item) => item.code === "no-tailwind-detected"))
})
