#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadFindings, loadProfiles, validateFinding } from './lib.mjs';

function printHelp() {
  console.log(`Usage: node report.mjs <run-directory> [--out <directory>] [--json]

Generate report.md, issues.md and issues.json from scope.json and findings/.
`);
}

function parseArgs(argv) {
  const options = { runDir: undefined, out: undefined, json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg === '--out') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('--out requires a value.');
      }
      options.out = value;
      i += 1;
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!options.runDir) {
      options.runDir = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  return options;
}

function location(finding) {
  return finding.line ? `${finding.file}:${finding.line}` : finding.file;
}

function scopeSection(scope) {
  if (!scope || typeof scope !== 'object') {
    return 'No `scope.json` found in the run directory.';
  }
  const lines = [
    `- Files: ${Array.isArray(scope.changedFiles) ? scope.changedFiles.length : 0}`,
    `- Base: \`${scope.base ?? 'none'}\` (merge-base: \`${scope.mergeBase ?? 'none'}\`)`,
    `- Profiles: ${
      Array.isArray(scope.profiles) && scope.profiles.length
        ? scope.profiles.map((profile) => `\`${profile}\``).join(', ')
        : 'none'
    }`,
    `- Slices: ${Array.isArray(scope.slices) ? scope.slices.length : 0}`,
  ];
  if (Array.isArray(scope.unprofiled) && scope.unprofiled.length > 0) {
    lines.push(`- Unprofiled files: ${scope.unprofiled.length}`);
  }
  if (Array.isArray(scope.excluded) && scope.excluded.length > 0) {
    lines.push(`- Excluded files: ${scope.excluded.length}`);
  }
  return lines.join('\n');
}

function findingBullet(finding) {
  const lines = [
    `- **${finding.id}** — ${finding.summary} (\`${location(finding)}\`, \`${finding.profile}/${finding.category}\`, risk \`${finding.risk}\`)`,
    `  - Rationale: ${finding.rationale}`,
    `  - Evidence: ${finding.evidence.join('; ')}`,
  ];
  return lines.join('\n');
}

function issueBullet(finding) {
  return [
    `- **${finding.id}** — ${finding.issue.title} (\`${location(finding)}\`, \`${finding.profile}/${finding.category}\`, risk \`${finding.risk}\`)`,
    `  - Evidence: ${finding.evidence.join('; ')}`,
    `  - Why not applied: ${finding.rationale}`,
    `  - Suggested action: ${finding.issue.suggestedAction}`,
    `  - Required verification: ${finding.issue.verification}`,
  ].join('\n');
}

function group(list, formatter, emptyText) {
  if (list.length === 0) return emptyText;
  return list.map(formatter).join('\n\n');
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`report: ${error.message}`);
    process.exit(2);
  }
  if (options.help) {
    printHelp();
    return;
  }
  if (!options.runDir) {
    console.error('report: run directory is required.');
    process.exit(2);
  }

  const runDir = path.resolve(options.runDir);
  if (!fs.existsSync(runDir) || !fs.statSync(runDir).isDirectory()) {
    console.error(`report: run directory does not exist: ${runDir}`);
    process.exit(2);
  }

  const scopePath = path.join(runDir, 'scope.json');
  let scope = null;
  if (fs.existsSync(scopePath)) {
    try {
      scope = JSON.parse(fs.readFileSync(scopePath, 'utf8'));
    } catch (error) {
      console.error(`report: invalid scope.json: ${error.message}`);
      process.exit(1);
    }
  }

  const findingsDir = path.join(runDir, 'findings');
  let entries = [];
  let profiles;
  try {
    profiles = loadProfiles();
    if (fs.existsSync(findingsDir)) {
      entries = loadFindings(findingsDir);
    }
  } catch (error) {
    console.error(`report: ${error.message}`);
    process.exit(1);
  }

  const ids = new Set();
  for (const { source, finding } of entries) {
    const errors = validateFinding(finding, profiles);
    if (ids.has(finding?.id)) errors.push(`Duplicate id "${finding.id}".`);
    ids.add(finding?.id);
    if (!Array.isArray(scope?.changedFiles) || !scope.changedFiles.includes(finding?.file)) {
      errors.push('Finding outside scope.changedFiles.');
    }
    if (errors.length > 0) {
      const relative = path.relative(process.cwd(), source) || source;
      console.error(`report: invalid finding in ${relative}: ${errors.join(' ')}`);
      process.exit(1);
    }
  }

  const findings = entries
    .map(({ finding }) => finding)
    .sort((a, b) => a.id.localeCompare(b.id) || a.file.localeCompare(b.file));
  const counts = { apply: 0, confirm: 0, keep: 0, issue: 0 };
  for (const finding of findings) counts[finding.decision] += 1;

  const applied = findings.filter((finding) => finding.decision === 'apply');
  const confirm = findings.filter((finding) => finding.decision === 'confirm');
  const kept = findings.filter((finding) => finding.decision === 'keep');
  const issues = findings.filter((finding) => finding.decision === 'issue');
  const generatedAt = new Date().toISOString();

  const reportLines = [
    '# Elegance swarm report',
    '',
    `Generated: ${generatedAt}`,
    '',
    '## Scope',
    '',
    scopeSection(scope),
    '',
    '### Check hints',
    '',
    Array.isArray(scope?.checkHints) && scope.checkHints.length > 0
      ? scope.checkHints.map((hint) => `- \`${hint}\``).join('\n')
      : '- None recorded.',
    '',
    '## Findings',
    '',
    `- Total: ${findings.length} — apply: ${counts.apply}, confirm: ${counts.confirm}, keep: ${counts.keep}, issue: ${counts.issue}`,
    '',
    `### Proposed automatic edits (${counts.apply})`,
    'Decisions only. This report does not verify edits or check results.',
    '',
    group(applied, findingBullet, '_None._'),
    '',
    `### Needs confirmation (${counts.confirm})`,
    '',
    group(confirm, findingBullet, '_None._'),
    '',
    `### Kept (${counts.keep})`,
    '',
    group(kept, findingBullet, '_None._'),
    '',
    `### Follow-up issues (${counts.issue})`,
    '',
    group(issues, issueBullet, '_None._'),
    '',
    'Issue drafts: [issues.md](issues.md), [issues.json](issues.json).',
    '',
  ];

  const issueDrafts = issues.map((finding) => ({
    findingId: finding.id,
    title: finding.issue.title,
    type: finding.category,
    profile: finding.profile,
    risk: finding.risk,
    file: finding.file,
    line: finding.line ?? null,
    evidence: finding.evidence,
    whyNotApplied: finding.rationale,
    reason: finding.issue.reason,
    suggestedAction: finding.issue.suggestedAction,
    verification: finding.issue.verification,
  }));

  const issuesMdLines = [
    '# Follow-up issue drafts',
    '',
    `Generated: ${generatedAt}`,
    '',
    'These are drafts for review. Do not create tracker issues without explicit approval and a duplicate search.',
    '',
  ];
  if (issues.length === 0) {
    issuesMdLines.push('_No issue drafts._', '');
  } else {
    issues.forEach((finding, index) => {
      const issue = finding.issue;
      issuesMdLines.push(
        `## ${index + 1}. ${issue.title}`,
        '',
        `- Finding: \`${finding.id}\``,
        `- Location: \`${location(finding)}\``,
        `- Profile: \`${finding.profile}\``,
        `- Category: \`${finding.category}\``,
        `- Risk: \`${finding.risk}\``,
        '- Evidence:',
        ...finding.evidence.map((item) => `  - ${item}`),
        `- Why not applied: ${finding.rationale}`,
        `- Suggested action: ${issue.suggestedAction}`,
        `- Required verification: ${issue.verification}`,
        '',
      );
    });
  }

  const outDir = options.out ? path.resolve(options.out) : runDir;
  fs.mkdirSync(outDir, { recursive: true });
  const reportPath = path.join(outDir, 'report.md');
  const issuesMdPath = path.join(outDir, 'issues.md');
  const issuesJsonPath = path.join(outDir, 'issues.json');
  fs.writeFileSync(reportPath, reportLines.join('\n'));
  fs.writeFileSync(issuesMdPath, issuesMdLines.join('\n'));
  fs.writeFileSync(issuesJsonPath, `${JSON.stringify(issueDrafts, null, 2)}\n`);

  const summary = {
    ok: true,
    findings: findings.length,
    decisions: counts,
    files: [reportPath, issuesMdPath, issuesJsonPath],
  };
  if (options.json) {
    process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
  } else {
    console.log(`report: ${findings.length} finding(s) (apply ${counts.apply}, confirm ${counts.confirm}, keep ${counts.keep}, issue ${counts.issue})`);
    console.log(`- ${reportPath}`);
    console.log(`- ${issuesMdPath}`);
    console.log(`- ${issuesJsonPath}`);
  }
}

try {
  main();
} catch (error) {
  console.error(`report: ${error.message}`);
  process.exit(1);
}
