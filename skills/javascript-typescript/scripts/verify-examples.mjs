#!/usr/bin/env node
import { spawnSync } from "node:child_process";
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
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(
    "Usage: node scripts/verify-examples.mjs [--node-modules <path>] [--keep]",
  );
  process.exit(0);
}

let keep = false;
let nodeModulesArg;
for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === "--keep") {
    keep = true;
  } else if (arg === "--node-modules") {
    nodeModulesArg = args[index + 1];
    if (!nodeModulesArg) {
      console.error("--node-modules requires a path");
      process.exit(2);
    }
    index += 1;
  } else if (arg?.startsWith("--node-modules=")) {
    nodeModulesArg = arg.slice("--node-modules=".length);
  } else {
    console.error(`Unknown argument: ${arg}`);
    process.exit(2);
  }
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(scriptDir, "..");
const examplesDir = path.join(skillDir, "examples");

const requested = nodeModulesArg ?? process.env.JS_TS_EXAMPLES_NODE_MODULES;
const candidate = requested
  ? path.resolve(requested)
  : path.join(examplesDir, "node_modules");
if (!existsSync(candidate)) {
  console.error(
    `Dependencies not found: ${candidate}\nPass --node-modules <path> with an existing node_modules directory. This script never installs packages.`,
  );
  process.exit(2);
}
const sourceNodeModules = existsSync(path.join(candidate, "node_modules"))
  ? path.join(candidate, "node_modules")
  : candidate;

const scratchDir = mkdtempSync(path.join(tmpdir(), "js-ts-examples-"));
const packageDir = path.join(scratchDir, "package");

function linkEntry(source, target) {
  const stats = statSync(source);
  if (process.platform === "win32") {
    if (stats.isDirectory()) {
      symlinkSync(source, target, "junction");
    } else {
      linkSync(source, target);
    }
    return;
  }
  symlinkSync(source, target);
}

function linkNodeModules(source, target) {
  mkdirSync(target, { recursive: true });
  for (const entry of readdirSync(source)) {
    if (entry === ".cache" || entry === ".vite") continue;
    linkEntry(path.join(source, entry), path.join(target, entry));
  }
}

function run(command, commandArgs, cwd) {
  console.log(`$ ${[command, ...commandArgs].join(" ")}`);
  const result = spawnSync(command, commandArgs, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      npm_config_audit: "false",
      npm_config_fund: "false",
      npm_config_offline: "true",
      npm_config_update_notifier: "false",
    },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} exited with status ${result.status}`);
  }
}

let succeeded = false;
try {
  cpSync(examplesDir, packageDir, {
    recursive: true,
    filter(source) {
      const relative = path.relative(examplesDir, source);
      return !relative
        .split(path.sep)
        .some((part) => part === "node_modules" || part === "dist");
    },
  });
  linkNodeModules(sourceNodeModules, path.join(packageDir, "node_modules"));

  const npm = process.platform === "win32" ? "npm.cmd" : "npm";
  for (const script of [
    "typecheck",
    "typecheck:js",
    "lint",
    "format:check",
    "test",
    "build",
  ]) {
    run(npm, ["run", "--silent", script], packageDir);
  }

  const consumerDir = path.join(scratchDir, "consumer");
  const consumerNodeModules = path.join(consumerDir, "node_modules");
  mkdirSync(consumerNodeModules, { recursive: true });
  linkEntry(packageDir, path.join(consumerNodeModules, "reading-list"));
  linkEntry(
    path.join(sourceNodeModules, "@types"),
    path.join(consumerNodeModules, "@types"),
  );
  writeFileSync(
    path.join(consumerDir, "package.json"),
    `${JSON.stringify({ private: true, type: "module" }, null, 2)}\n`,
  );
  writeFileSync(
    path.join(consumerDir, "consumer.mjs"),
    `import assert from "node:assert/strict";
import * as api from "reading-list";

assert.deepEqual(Object.keys(api).sort(), [
  "SyncLedger",
  "createReadingListClient",
  "createSyncClient",
  "isBook",
  "isBookStatus",
  "parseBooks",
  "parseSyncReceipt",
]);
const books = api.parseBooks([
  { id: "1", title: "Book", author: "Author", status: "reading" },
]);
assert.equal(books.length, 1);
`,
  );
  writeFileSync(
    path.join(consumerDir, "consumer.ts"),
    `import {
  createReadingListClient,
  createSyncClient,
  parseBooks,
  SyncLedger,
} from "reading-list";
import type { Book, SyncReceipt, SyncReport } from "reading-list";

const books: readonly Book[] = parseBooks([]);
const client = createReadingListClient({ baseUrl: "https://example.test" });
const syncClient = createSyncClient({ baseUrl: "https://example.test" });
const ledger = new SyncLedger();
const report: SyncReport = {
  operationId: "op-consumer",
  sourceId: "consumer",
  eventId: "event-consumer",
  reportedTotal: 1,
  observedAt: "2026-12-23T00:00:00Z",
};
const receipt: SyncReceipt = ledger.receive(report);
void books;
void client;
void syncClient;
void receipt;
`,
  );
  writeFileSync(
    path.join(consumerDir, "tsconfig.json"),
    `${JSON.stringify(
      {
        compilerOptions: {
          target: "ES2023",
          lib: ["ES2023"],
          module: "NodeNext",
          moduleResolution: "NodeNext",
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          types: ["node"],
        },
        include: ["consumer.ts"],
      },
      null,
      2,
    )}\n`,
  );

  run(process.execPath, ["consumer.mjs"], consumerDir);
  const tsc = path.join(
    packageDir,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "tsc.cmd" : "tsc",
  );
  run(tsc, ["-p", path.join(consumerDir, "tsconfig.json")], consumerDir);

  const cliResult = spawnSync(
    process.execPath,
    [path.join(packageDir, "dist", "cli.js")],
    { cwd: scratchDir, encoding: "utf8" },
  );
  if (
    cliResult.status !== 1 ||
    !cliResult.stderr.includes("Usage: reading-list <base-url>")
  ) {
    throw new Error("CLI usage smoke check failed");
  }
  console.log("CLI usage smoke passed");

  succeeded = true;
  console.log("PASS");
} finally {
  if (succeeded && !keep) {
    rmSync(scratchDir, { recursive: true, force: true });
  } else {
    console.log(`Scratch retained: ${scratchDir}`);
  }
}
