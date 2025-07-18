import { hexToHsl, hslToHex } from './color.js';

function clamp(n, min = 0, max = 360) {
  return ((n % max) + max) % max;
}

function vary(hsl, deltaH, deltaS = 0, deltaL = 0) {
  return {
    h: clamp(hsl.h + deltaH),
    s: Math.min(100, Math.max(0, hsl.s + deltaS)),
    l: Math.min(95, Math.max(5, hsl.l + deltaL)),
  };
}

export function complementary(hex) {
  const hsl = hexToHsl(hex);
  return [hex, hslToHex(vary(hsl, 180))];
}

export function triadic(hex) {
  const hsl = hexToHsl(hex);
  return [hex, hslToHex(vary(hsl, 120)), hslToHex(vary(hsl, 240))];
}

export function analogous(hex, count = 5) {
  const hsl = hexToHsl(hex);
  const step = 30;
  const half = Math.floor(count / 2);
  return Array.from({ length: count }, (_, i) =>
    hslToHex(vary(hsl, (i - half) * step))
  );
}

export function shades(hex, count = 5) {
  const hsl = hexToHsl(hex);
  return Array.from({ length: count }, (_, i) => {
    const l = 15 + (i / (count - 1)) * 70;
    return hslToHex({ ...hsl, l: Math.round(l) });
  });
}

export function splitComplementary(hex) {
  const hsl = hexToHsl(hex);
  return [hex, hslToHex(vary(hsl, 150)), hslToHex(vary(hsl, 210))];
}
