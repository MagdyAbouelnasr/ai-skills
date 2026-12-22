import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(__dirname, '../..');

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuminance([r, g, b]) {
  const s = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

function contrastRatio(hex1, hex2) {
  const l1 = relLuminance(hexToRgb(hex1));
  const l2 = relLuminance(hexToRgb(hex2));
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

const tokens = JSON.parse(
  fs.readFileSync(path.join(skillRoot, 'templates/design-tokens.json'), 'utf8'),
);

const lightBg = tokens.color.neutral.canvas.$value;
const surface = tokens.color.neutral.surface.$value;

const textPairs = [
  ['inkPrimary on canvas', tokens.color.neutral.inkPrimary.$value, lightBg, 4.5],
  ['inkSecondary on canvas', tokens.color.neutral.inkSecondary.$value, lightBg, 4.5],
  ['inkMuted on canvas', tokens.color.neutral.inkMuted.$value, lightBg, 4.5],
  ['inkMuted on surface', tokens.color.neutral.inkMuted.$value, surface, 4.5],
  ['accent on canvas', tokens.color.semantic.accent.$value, lightBg, 4.5],
  ['accent on surface', tokens.color.semantic.accent.$value, surface, 4.5],
  ['success on surface', tokens.color.semantic.success.$value, surface, 4.5],
  ['warning on surface', tokens.color.semantic.warning.$value, surface, 4.5],
  ['danger on surface', tokens.color.semantic.danger.$value, surface, 4.5],
  ['info on surface', tokens.color.semantic.info.$value, surface, 4.5],
];

for (const [label, fg, bg, minRatio] of textPairs) {
  const ratio = contrastRatio(fg, bg);
  assert.ok(
    ratio >= minRatio,
    `WCAG AA contrast failed for ${label}: ${ratio.toFixed(2)}:1 (expected >= ${minRatio}:1)`,
  );
}

assert.equal(tokens.spacing['11'].$value, '44px', 'Minimum touch target token must be 44px');
assert.equal(tokens.motion.duration.instant.$value, '0ms', 'Reduced-motion instant token must be 0ms');

const matrix = JSON.parse(
  fs.readFileSync(path.join(skillRoot, 'tests/visual-regression/viewport-matrix.json'), 'utf8'),
);
const requiredWidths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920];
const presentWidths = new Set(matrix.viewports.map((v) => v.width));
for (const w of requiredWidths) {
  assert.ok(presentWidths.has(w), `Viewport matrix missing required width ${w}px`);
}

console.log(`PASS: ${textPairs.length} WCAG AA token contrast pairs + touch/motion/viewport contracts verified.`);
