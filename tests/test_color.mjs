import { hexToRgb, rgbToHex, hexToHsl, hslToHex } from '../color.js';
import { contrastRatio, wcagLevel } from '../contrast.js';

let pass = 0, fail = 0;
const ok = (cond, msg) => cond ? (pass++, console.log('PASS', msg)) : (fail++, console.error('FAIL', msg));

const rgb = hexToRgb('#3498db');
ok(rgb.r === 52 && rgb.g === 152 && rgb.b === 219, 'hexToRgb');
ok(rgbToHex(rgb) === '#3498db', 'rgbToHex roundtrip');

const hsl = hexToHsl('#ff0000');
ok(hsl.h === 0 && hsl.s === 100, 'hexToHsl red');
ok(hslToHex({ h: 0, s: 100, l: 50 }) === '#ff0000', 'hslToHex red');

const ratio = contrastRatio('#000000', '#ffffff');
ok(ratio === 21, 'contrast black/white');
ok(wcagLevel(21) === 'AAA', 'wcag AAA');
ok(wcagLevel(2) === 'Fail', 'wcag Fail');

console.log(\`\n\${pass} passed, \${fail} failed\`);
if (fail) process.exit(1);
