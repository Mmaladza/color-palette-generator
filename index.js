#!/usr/bin/env node
import { complementary, triadic, analogous, shades, splitComplementary } from './palette.js';

const SCHEMES = { complementary, triadic, analogous, shades, 'split-complementary': splitComplementary };

function usage() {
  console.log('Usage: node index.js <hex> [--scheme <name>] [--count <n>]');
  console.log('Schemes: ' + Object.keys(SCHEMES).join(', '));
  process.exit(1);
}

const args = process.argv.slice(2);
if (args.length === 0) usage();

const hex = args[0];
let scheme = 'analogous';
let count = 5;

for (let i = 1; i < args.length; i++) {
  if (args[i] === '--scheme' && args[i+1]) scheme = args[++i];
  if (args[i] === '--count' && args[i+1]) count = parseInt(args[++i]);
}

if (!SCHEMES[scheme]) {
  console.error('Unknown scheme: ' + scheme);
  usage();
}

const fn = SCHEMES[scheme];
const palette = fn.length === 1 ? fn(hex) : fn(hex, count);

console.log(\`\n  Palette (\${scheme}) for \${hex}:\n\`);
palette.forEach((color, i) => {
  console.log(\`  \${i + 1}. \${color}\`);
});
console.log();
