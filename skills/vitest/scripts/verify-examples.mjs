#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  statSync,
  symlinkSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const args = process.argv.slice(2)
if (args.includes('--help') || args.includes('-h')) {
  console.log(
    'Usage: node scripts/verify-examples.mjs [--node-modules <path>] [--keep]',
  )
  process.exit(0)
}

let keep = false
let nodeModulesArg
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index]
  if (arg === '--keep') {
    keep = true
  } else if (arg === '--node-modules') {
    nodeModulesArg = args[index + 1]
    if (!nodeModulesArg) {
      console.error('--node-modules requires a path')
      process.exit(2)
    }
    index += 1
  } else if (arg?.startsWith('--node-modules=')) {
    nodeModulesArg = arg.slice('--node-modules='.length)
  } else {
    console.error(`Unknown argument: ${arg}`)
    process.exit(2)
  }
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const skillDir = path.resolve(scriptDir, '..')
const examplesDir = path.join(skillDir, 'examples')

const requested = nodeModulesArg ?? process.env.VITEST_EXAMPLES_NODE_MODULES
const candidate = requested
  ? path.resolve(requested)
  : path.join(examplesDir, 'node_modules')
if (!existsSync(candidate)) {
  console.error(
    `Dependencies not found: ${candidate}\nPass --node-modules <path> with an existing node_modules directory. This script never installs packages.`,
  )
  process.exit(2)
}

const sourceNodeModules = existsSync(path.join(candidate, 'node_modules'))
  ? path.join(candidate, 'node_modules')
  : candidate
const vitestEntry = path.join(sourceNodeModules, 'vitest', 'vitest.mjs')
if (!existsSync(vitestEntry)) {
  console.error(
    `Vitest entry not found: ${vitestEntry}\nProvide a node_modules directory containing vitest 5.1.2 and its peers. This script never installs packages.`,
  )
  process.exit(2)
}

const scratchParent = path.resolve(process.env.TMPDIR || tmpdir())
mkdirSync(scratchParent, { recursive: true })
const scratchDir = mkdtempSync(path.join(scratchParent, 'vitest-skill-'))
const packageDir = path.join(scratchDir, 'examples')

function linkEntry(source, target) {
  const stats = statSync(source)
  if (process.platform === 'win32') {
    if (stats.isDirectory()) {
      symlinkSync(source, target, 'junction')
    } else {
      linkSync(source, target)
    }
    return
  }
  symlinkSync(source, target)
}

function linkNodeModules(source, target) {
  mkdirSync(target, { recursive: true })
  for (const entry of readdirSync(source)) {
    if (entry === '.cache' || entry === '.vite') continue
    linkEntry(path.join(source, entry), path.join(target, entry))
  }
}

function run(command, commandArgs, cwd) {
  console.log(`$ ${[command, ...commandArgs].join(' ')}`)
  const result = spawnSync(command, commandArgs, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (result.error) throw result.error
  if (result.status !== 0) {
    throw new Error(`${command} exited with status ${result.status}`)
  }
}

let succeeded = false
try {
  cpSync(examplesDir, packageDir, {
    recursive: true,
    filter(source) {
      const relative = path.relative(examplesDir, source)
      return !relative
        .split(path.sep)
        .some(
          (part) =>
            part === 'node_modules' ||
            part === 'dist' ||
            part === 'coverage' ||
            part === '.vitest',
        )
    },
  })
  linkNodeModules(sourceNodeModules, path.join(packageDir, 'node_modules'))

  console.log(`Scratch copy: ${packageDir}`)
  run(
    process.execPath,
    [
      path.join(packageDir, 'node_modules', 'vitest', 'vitest.mjs'),
      'run',
      '--reporter=verbose',
    ],
    packageDir,
  )

  succeeded = true
  console.log('PASS: Vitest example tests passed in the scratch copy.')
} finally {
  if (succeeded && !keep) {
    rmSync(scratchDir, { recursive: true, force: true })
    console.log(`Scratch removed: ${scratchDir}`)
  } else {
    console.log(`Scratch retained: ${scratchDir}`)
  }
}
