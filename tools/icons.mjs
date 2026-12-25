// Original SoundNest icon artwork: layered midnight ambient rings (ice blue & amber).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function clamp(v, lo = 0, hi = 1) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function mixRGB(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  ];
}

function blendOver(base, color, alpha) {
  const a = clamp(alpha);
  return mixRGB(base, color, a);
}

mkdirSync('icons', { recursive: true });

const bgDark = [11, 16, 30];       // #0B101E
const bgGlowIce = [28, 56, 98];
const bgGlowAmber = [68, 46, 34];
const ice = [124, 196, 250];       // #7CC4FA
const amber = [245, 185, 113];     // #F5B971
const softWhite = [246, 249, 255];

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const half = n / 2;

  for (let y = 0; y < n; y++) {
    const rowStart = y * (n * 3 + 1);
    data[rowStart] = 0;
    const ny = (y + 0.5 - half) / half;

    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5 - half) / half;
      const dist = Math.hypot(nx, ny);

      // Base midnight gradient with dual radial ambient glows
      const topLeftDist = Math.hypot(nx + 0.55, ny + 0.55);
      const botRightDist = Math.hypot(nx - 0.55, ny - 0.55);
      let c = bgDark.slice();
      c = blendOver(c, bgGlowIce, Math.exp(-topLeftDist * topLeftDist * 1.9) * 0.58);
      c = blendOver(c, bgGlowAmber, Math.exp(-botRightDist * botRightDist * 1.9) * 0.45);

      // Subtle glass circle disc
      const discMask = 1 - smoothstep(0.84, 0.87, dist);
      c = blendOver(c, [24, 34, 62], discMask * 0.35);

      // Outer ambient ring (ice blue)
      const rOuter = 0.61;
      const outerStroke = 1 - smoothstep(0.032, 0.048, Math.abs(dist - rOuter));
      const outerHalo = Math.exp(-Math.pow((dist - rOuter) / 0.11, 2)) * 0.24;
      c = blendOver(c, ice, outerHalo);
      c = blendOver(c, ice, outerStroke * 0.72);

      // Middle flowing wave ring (ice -> amber gradient by angle)
      const angle = Math.atan2(ny, nx);
      const rMid = 0.41 + 0.025 * Math.sin(angle * 3 - 0.6);
      const midStroke = 1 - smoothstep(0.038, 0.056, Math.abs(dist - rMid));
      const midHalo = Math.exp(-Math.pow((dist - rMid) / 0.10, 2)) * 0.30;
      const gradT = 0.5 + 0.5 * Math.sin(angle + 0.9);
      const ringColor = mixRGB(ice, amber, gradT);
      c = blendOver(c, ringColor, midHalo);
      c = blendOver(c, ringColor, midStroke * 0.92);

      // Warm central glowing pearl
      const coreHalo = Math.exp(-dist * dist * 16) * 0.55;
      const coreDisc = 1 - smoothstep(0.155, 0.175, dist);
      const coreSpec = Math.exp(-Math.pow(Math.hypot(nx + 0.045, ny + 0.045) / 0.09, 2)) * coreDisc;
      c = blendOver(c, amber, coreHalo);
      c = blendOver(c, amber, coreDisc);
      c = blendOver(c, softWhite, coreSpec * 0.58);

      // Delicate bottom wave accent inside disc
      const wy = 0.22 + 0.03 * Math.sin(nx * 5.2);
      if (dist < 0.78 && Math.abs(ny - wy) < 0.024 && Math.abs(nx) < 0.66) {
        // Skip hard line so rings stay clean and iconic
      }

      const idx = rowStart + 1 + x * 3;
      data[idx] = Math.round(clamp(c[0] / 255) * 255);
      data[idx + 1] = Math.round(clamp(c[1] / 255) * 255);
      data[idx + 2] = Math.round(clamp(c[2] / 255) * 255);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
console.log('Generated SoundNest icons: 180, 192, 512');
