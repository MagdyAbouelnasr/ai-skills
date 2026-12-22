#!/usr/bin/env node
/**
 * Objective static evaluation helper for generated frontend projects.
 * Scans HTML/CSS/TSX/Angular files for verifiable accessibility, responsive, and motion signals.
 * Usage: node run-eval-check.mjs <target-directory>
 */
import fs from 'node:fs';
import path from 'node:path';

const targetDir = process.argv[2];
if (!targetDir || !fs.existsSync(targetDir)) {
  console.error('Usage: node run-eval-check.mjs <target-directory>');
  process.exit(2);
}

const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.angular', 'coverage']);
const EXTENSIONS = new Set(['.html', '.css', '.scss', '.tsx', '.jsx', '.vue', '.svelte', '.ts']);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (EXTENSIONS.has(path.extname(entry.name))) files.push(full);
  }
  return files;
}

const files = walk(targetDir);
const combined = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');

const checks = [
  { id: 'viewport-fit-cover', pass: /viewport-fit=cover/i.test(combined), note: 'Supports notched safe areas' },
  { id: 'no-user-scalable-no', pass: !/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/i.test(combined), note: 'Preserves WCAG 1.4.4 pinch-zoom' },
  { id: 'dvh-viewport', pass: /100dvh|min-h-dvh/.test(combined), note: 'Uses dynamic viewport height' },
  { id: 'safe-area-insets', pass: /safe-area-inset-/.test(combined), note: 'Uses safe-area inset padding' },
  { id: 'focus-visible', pass: /focus-visible/.test(combined), note: 'Explicit keyboard focus styling' },
  { id: 'reduced-motion', pass: /prefers-reduced-motion/.test(combined), note: 'Respects user reduced-motion preference' },
  { id: 'semantic-landmarks', pass: /<main\b/.test(combined) && /<header\b/.test(combined) && /<footer\b/.test(combined), note: 'Semantic header/main/footer landmarks' },
  { id: 'skip-link', pass: /Skip to main content|#main-content/i.test(combined), note: 'WCAG 2.4.1 bypass block skip link' },
  { id: 'touch-target-44', pass: /min-h-11|44px|48px/.test(combined), note: 'Thumb-friendly >=44px touch targets' },
  { id: 'tabular-nums', pass: /tabular-nums/.test(combined), note: 'Stable numeric alignment' },
];

const passed = checks.filter((c) => c.pass).length;
console.log(JSON.stringify({ targetDir, filesScanned: files.length, score: `${passed}/${checks.length}`, checks }, null, 2));
process.exit(passed === checks.length ? 0 : 1);
