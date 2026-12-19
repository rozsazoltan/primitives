#!/usr/bin/env node
import path from 'node:path';
import { loadFindings, loadProfiles, validateFinding } from './lib.mjs';

function printHelp() {
  console.log(`Usage: node validate-findings.mjs <file-or-directory> [--json]

Validate finding JSON files against references/report-schema.md.
`);
}

function parseArgs(argv) {
  const options = { input: undefined, json: false, help: false };
  for (const arg of argv) {
    if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!options.input) {
      options.input = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  return options;
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`validate-findings: ${error.message}`);
    process.exit(2);
  }
  if (options.help) {
    printHelp();
    return;
  }
  if (!options.input) {
    console.error('validate-findings: input file or directory is required.');
    process.exit(2);
  }

  let entries;
  let profiles;
  try {
    entries = loadFindings(options.input);
    profiles = loadProfiles();
  } catch (error) {
    console.error(`validate-findings: ${error.message}`);
    process.exit(1);
  }

  const seen = new Map();
  const errorEntries = [];
  for (const { source, finding } of entries) {
    const errors = validateFinding(finding, profiles);
    const id = typeof finding?.id === 'string' ? finding.id.trim() : '';
    if (id) {
      if (seen.has(id)) {
        errors.push(`Duplicate id "${id}" (also in ${seen.get(id)}).`);
      } else {
        seen.set(id, path.relative(process.cwd(), source) || source);
      }
    }
    if (errors.length > 0) {
      errorEntries.push({
        source: path.relative(process.cwd(), source) || source,
        id: id || null,
        errors,
      });
    }
  }

  const valid = entries.length - errorEntries.length;
  const summary = {
    ok: errorEntries.length === 0,
    findings: entries.length,
    valid,
    invalid: errorEntries.length,
    errors: errorEntries,
  };

  if (options.json) {
    process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
  } else {
    console.log(`validate-findings: ${entries.length} finding(s), ${valid} valid, ${errorEntries.length} invalid`);
    for (const entry of errorEntries) {
      const label = entry.id ? `${entry.source} (${entry.id})` : entry.source;
      for (const error of entry.errors) {
        console.error(`- ${label}: ${error}`);
      }
    }
  }
  if (!summary.ok) process.exit(1);
}

try {
  main();
} catch (error) {
  console.error(`validate-findings: ${error.message}`);
  process.exit(1);
}
