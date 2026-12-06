// "The world in one day — 5 December 2026 world news" (Node 22, stdlib only).
//
// The entry image is the entry.png beside this file: a left vertical
// hero column on Kyiv (Russian ballistic missiles slammed homes on Dec 5,
// killing at least 2 and injuring 12, fifth consecutive day of strikes),
// a right side stacked with three rows (Putin in India, Modi breaking
// protocol to greet him at the airport; Abu Dhabi trilateral talks ending
// with no breakthrough as Kushner and Witkoff head to Moscow; Trump
// saying the US needs no Iran deal while the naval blockade continues),
// and a foot ticker (EU freeing €1.79B for Ukraine air defence, Putin
// skipping the Florida G20, Sudan, Pakistan troops to Saudi Arabia, the
// Gaza barrier, US flight disruptions). Every word on the page was set
// by the drawing program, so the image carries no photograph and no real
// face. The drawing program itself lives outside this repo at
// ../news-image-20261205-panels/draw.py and is deterministic (fixed
// seed), so re-running it reproduces the same entry.png byte for byte.
//
// This program checks the image and copies it unchanged to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set). It reads nothing
// else and writes nothing else, so two runs produce identical bytes.
// Note the file is named entry.png for the competition's entry slot, but
// its bytes are a JPEG — the check below reads the JPEG frame header,
// never the filename, so a renamed PNG would fail loudly instead of
// passing silently.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dst = join(outDir, "entry.png");

// Read the frame header (SOF0/SOF2) of a JPEG and return its pixel size.
// SOF markers run 0xC0-0xCF except DHT (0xC4), JPG (0xC8) and DAC (0xCC),
// so both baseline (SOF0) and progressive (SOF2) JPEGs are read.
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error("entry.png is not a JPEG (missing SOI marker)");
  }
  if (buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) {
    throw new Error("entry.png is not a whole JPEG (missing EOI marker)");
  }
  let off = 2;
  while (off + 9 < buf.length) {
    if (buf[off] !== 0xff) {
      throw new Error(`bad JPEG segment marker at offset ${off}`);
    }
    const marker = buf[off + 1]!;
    const len = buf.readUInt16BE(off + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) };
    }
    off += 2 + len;
  }
  throw new Error("no JPEG frame header (SOF) found in entry.png");
}

const bytes = statSync(src).size;
if (bytes > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
}
const size = jpegDimensions(readFileSync(src));
if (size.width !== WANT_WIDTH || size.height !== WANT_HEIGHT) {
  throw new Error(`entry.png is ${size.width}x${size.height} (want ${WANT_WIDTH}x${WANT_HEIGHT})`);
}

// The grader always provides /output; creating it when missing keeps a
// local run from failing on a missing directory.
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
console.log(`copied entry.png (${bytes} bytes, ${size.width}x${size.height}) to ${dst}`);
