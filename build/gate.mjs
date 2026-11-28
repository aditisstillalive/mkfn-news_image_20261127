// Local stand-in for the bounty's gate: a whole PNG (or JPEG) of at most 1 MiB and 1024x1024.
// Usage: node build/gate.mjs entry.png   (exits 1 on any failure)
import { readFileSync } from 'node:fs';
import { inflateSync, crc32 } from 'node:zlib';

const file = process.argv[2] ?? 'entry.png';
const buf = readFileSync(file);
const fail = (m) => { console.error(`GATE FAIL ${file}: ${m}`); process.exit(1); };

if (buf.length > 1048576) fail(`size ${buf.length} > 1048576`);

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (buf.subarray(0, 8).equals(PNG_SIG)) {
  let off = 8, ihdr = null, idat = [], sawEnd = false;
  while (off < buf.length) {
    if (off + 12 > buf.length) fail(`truncated chunk header at ${off}`);
    const len = buf.readUInt32BE(off);
    const type = buf.toString('latin1', off + 4, off + 8);
    if (off + 12 + len > buf.length) fail(`chunk ${type} overruns file`);
    const body = buf.subarray(off + 8, off + 8 + len);
    const crc = buf.readUInt32BE(off + 8 + len);
    if (crc32(buf.subarray(off + 4, off + 8 + len)) !== crc) fail(`bad CRC in ${type}`);
    if (type === 'IHDR') ihdr = body;
    if (type === 'IDAT') idat.push(body);
    off += 12 + len;
    if (type === 'IEND') { sawEnd = true; break; }
  }
  if (!ihdr) fail('no IHDR');
  if (!sawEnd) fail('no IEND');
  if (off !== buf.length) fail(`${buf.length - off} trailing bytes after IEND`);
  const w = ihdr.readUInt32BE(0), h = ihdr.readUInt32BE(4);
  const depth = ihdr[8], color = ihdr[9], interlace = ihdr[12];
  if (w < 1 || h < 1 || w > 1024 || h > 1024) fail(`dimensions ${w}x${h}`);
  if (interlace !== 0) fail('interlaced PNG not checked by this script');
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[color];
  if (!channels) fail(`colour type ${color}`);
  const rowBytes = 1 + Math.ceil((w * channels * depth) / 8);
  const raw = inflateSync(Buffer.concat(idat));
  if (raw.length !== rowBytes * h) fail(`image data ${raw.length} bytes, header implies ${rowBytes * h}`);
  console.log(`GATE OK ${file}: PNG ${w}x${h}, ${buf.length} bytes (${(buf.length / 1048576 * 100).toFixed(1)}% of 1 MiB)`);
} else if (buf[0] === 0xff && buf[1] === 0xd8) {
  if (!(buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9)) fail('JPEG missing end marker');
  console.log(`GATE OK ${file}: JPEG ${buf.length} bytes (dimensions not parsed)`);
} else {
  fail('neither PNG nor JPEG signature');
}
