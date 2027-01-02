/**
 * Generates the placeholder sprite PNGs for Pikachu's Beach; run it with
 * `node src/pikachus-beach/scripts/generate-sprites.ts` from the package root.
 * Every file written is a placeholder — see `assets/CREDITS.md`.
 */

/* eslint-disable functional/immutable-data, functional/no-let -- Raster loops write the framebuffer in place. */
/* eslint-disable functional/prefer-immutable-types, security/detect-object-injection -- Pixel data is indexed. */
/* eslint-disable no-magic-numbers -- Sprite coordinates are data, not domain logic. */

// eslint-disable-next-line import-x/no-unused-modules -- Dev-time generator, run with node.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const DIRECTORY: string = dirname(fileURLToPath(import.meta.url));
const ASSETS_DIRECTORY: string = join(DIRECTORY, '..', 'assets');

type Rgba = readonly [number, number, number, number];

const TRANSPARENT: Rgba = [0, 0, 0, 0];
const BLACK: Rgba = [24, 24, 24, 255];
const YELLOW: Rgba = [248, 208, 48, 255];
const GOLD: Rgba = [216, 152, 24, 255];
const BLUE: Rgba = [72, 152, 224, 255];
const DARK_BLUE: Rgba = [40, 104, 176, 255];
const WHITE: Rgba = [248, 248, 248, 255];
const GREEN: Rgba = [40, 112, 56, 255];
const BROWN: Rgba = [136, 88, 40, 255];

class Raster {
  public readonly pixels: Rgba[];

  public readonly width: number;

  public readonly height: number;

  public constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.pixels = new Array<Rgba>(width * height).fill(TRANSPARENT);
  }

  public at(x: number, y: number): Rgba {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
      return TRANSPARENT;
    }

    return this.pixels[y * this.width + x] ?? TRANSPARENT;
  }

  public set(x: number, y: number, color: Rgba): void {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
      return;
    }

    this.pixels[y * this.width + x] = color;
  }

  public rect(x: number, y: number, width: number, height: number, color: Rgba): void {
    for (let row = y; row < y + height; row += 1) {
      for (let column = x; column < x + width; column += 1) {
        this.set(column, row, color);
      }
    }
  }

  public ellipse(cx: number, cy: number, rx: number, ry: number, color: Rgba): void {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y += 1) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x += 1) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1) {
          this.set(x, y, color);
        }
      }
    }
  }

  public triangle(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, color: Rgba): void {
    const minX = Math.floor(Math.min(ax, bx, cx));
    const maxX = Math.ceil(Math.max(ax, bx, cx));
    const minY = Math.floor(Math.min(ay, by, cy));
    const maxY = Math.ceil(Math.max(ay, by, cy));

    const sign = (px: number, py: number, x1: number, y1: number, x2: number, y2: number): number =>
      (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);

    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        const d1 = sign(x, y, ax, ay, bx, by);
        const d2 = sign(x, y, bx, by, cx, cy);
        const d3 = sign(x, y, cx, cy, ax, ay);
        const hasNegative = d1 < 0 || d2 < 0 || d3 < 0;
        const hasPositive = d1 > 0 || d2 > 0 || d3 > 0;
        if (!(hasNegative && hasPositive)) {
          this.set(x, y, color);
        }
      }
    }
  }

  /** Draws a one pixel outline around every opaque pixel touching transparency. */
  public outline(color: Rgba): void {
    const additions: Array<[number, number]> = [];
    for (let y = 0; y < this.height; y += 1) {
      for (let x = 0; x < this.width; x += 1) {
        if (this.at(x, y)[3] !== 0) {
          continue;
        }
        const touches =
          this.at(x - 1, y)[3] !== 0 ||
          this.at(x + 1, y)[3] !== 0 ||
          this.at(x, y - 1)[3] !== 0 ||
          this.at(x, y + 1)[3] !== 0;
        if (touches) {
          additions.push([x, y]);
        }
      }
    }
    for (const [x, y] of additions) {
      this.set(x, y, color);
    }
  }
}

const pikachuSurfing = (): Raster => {
  const raster = new Raster(20, 16);

  // Lightning bolt tail on the left, angled up.
  raster.rect(1, 9, 2, 2, YELLOW);
  raster.rect(0, 7, 2, 2, YELLOW);
  raster.rect(1, 5, 2, 2, YELLOW);
  raster.rect(0, 6, 1, 1, GOLD);
  raster.rect(2, 8, 1, 1, GOLD);

  // Body and head.
  raster.ellipse(9, 10, 5, 4, YELLOW);
  raster.ellipse(13, 7, 4, 4, YELLOW);
  raster.rect(16, 7, 2, 2, YELLOW); // muzzle

  // Ears swept back with black tips.
  raster.triangle(10, 5, 7, 0, 11, 3, YELLOW);
  raster.triangle(14, 5, 12, 0, 15, 3, YELLOW);
  raster.set(7, 0, BLACK);
  raster.set(8, 1, BLACK);
  raster.set(12, 0, BLACK);
  raster.set(13, 1, BLACK);

  // Face.
  raster.set(14, 6, BLACK); // eye
  raster.set(17, 7, BLACK); // nose
  raster.set(16, 8, BLACK); // mouth
  raster.set(12, 9, BLUE); // cheek

  // Arm reaching forward and feet on the board.
  raster.rect(15, 10, 3, 1, YELLOW);
  raster.rect(8, 13, 2, 1, YELLOW);
  raster.rect(12, 13, 2, 1, YELLOW);

  raster.outline(BLACK);
  return raster;
};

const surfboard = (): Raster => {
  const raster = new Raster(24, 7);
  raster.ellipse(12, 3, 11, 2, DARK_BLUE);
  raster.ellipse(12, 2, 10, 1, BLUE);
  raster.set(2, 3, WHITE);
  raster.set(21, 3, WHITE);
  raster.outline(BLACK);
  return raster;
};

const cloud = (width: number, height: number, fill: Rgba): Raster => {
  const raster = new Raster(width, height);
  const midY = height - 3;
  raster.ellipse(Math.floor(width / 2), midY, Math.floor(width / 2) - 1, 2, fill);
  raster.ellipse(Math.floor(width / 3), midY - 1, Math.floor(width / 4), 2, fill);
  raster.ellipse(Math.floor((width * 2) / 3), midY - 1, Math.floor(width / 4), 2, fill);
  raster.outline(BLUE);
  return raster;
};

const palm = (): Raster => {
  const raster = new Raster(16, 16);
  // Curved trunk.
  for (let y = 15; y >= 6; y -= 1) {
    const x = 8 + Math.round(Math.sin((15 - y) / 3));
    raster.rect(x, y, 2, 1, BROWN);
  }
  // Fronds radiating from the top of the trunk.
  const topX = 8 + Math.round(Math.sin(9 / 3));
  raster.ellipse(topX - 4, 4, 4, 1, GREEN);
  raster.ellipse(topX + 4, 4, 4, 1, GREEN);
  raster.ellipse(topX - 3, 2, 3, 1, GREEN);
  raster.ellipse(topX + 3, 2, 3, 1, GREEN);
  raster.ellipse(topX, 2, 2, 2, GREEN);
  raster.set(topX - 1, 5, GOLD);
  raster.set(topX + 1, 5, GOLD);
  raster.outline(BLACK);
  return raster;
};

const pikachuHead = (): Raster => {
  const raster = new Raster(8, 8);
  raster.ellipse(4, 5, 3, 3, YELLOW);
  raster.triangle(2, 3, 1, 0, 3, 2, YELLOW);
  raster.triangle(6, 3, 7, 0, 5, 2, YELLOW);
  raster.set(1, 0, BLACK);
  raster.set(7, 0, BLACK);
  raster.set(4, 5, BLACK); // eye
  raster.set(2, 6, BLUE); // cheek
  raster.set(6, 6, BLUE);
  raster.outline(BLACK);
  return raster;
};

const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) === 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

const crc32 = (bytes: Uint8Array): number => {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
};

const chunk = (type: string, data: Uint8Array): Uint8Array => {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBytes = Buffer.from(type, 'ascii');
  const body = Buffer.concat([typeBytes, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
};

/** Encodes a raster as a minimal 8-bit RGBA PNG. */
const encodePng = (raster: Raster): Buffer => {
  const raw = Buffer.alloc(raster.height * (raster.width * 4 + 1));
  let offset = 0;
  for (let y = 0; y < raster.height; y += 1) {
    raw[offset] = 0; // filter: none
    offset += 1;
    for (let x = 0; x < raster.width; x += 1) {
      const [r, g, b, a] = raster.at(x, y);
      raw[offset] = r;
      raw[offset + 1] = g;
      raw[offset + 2] = b;
      raw[offset + 3] = a;
      offset += 4;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(raster.width, 0);
  ihdr.writeUInt32BE(raster.height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  ihdr.fill(0, 10); // compression, filter, interlace

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', new Uint8Array(deflateSync(raw, { level: 9 }))),
    chunk('IEND', new Uint8Array(0)),
  ]);
};

const SPRITES: ReadonlyArray<readonly [string, () => Raster]> = [
  ['pikachu.png', pikachuSurfing],
  ['surfboard.png', surfboard],
  ['cloud-a.png', () => cloud(24, 10, WHITE)],
  ['cloud-b.png', () => cloud(16, 8, YELLOW)],
  ['palm.png', palm],
  ['pikachu-head.png', pikachuHead],
];

mkdirSync(ASSETS_DIRECTORY, { recursive: true });
for (const [name, draw] of SPRITES) {
  const file = join(ASSETS_DIRECTORY, name);
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- Writing these files is the point.
  writeFileSync(file, encodePng(draw()));
  process.stdout.write(`wrote ${file}\n`);
}
