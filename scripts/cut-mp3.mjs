// Cắt bớt đoạn đầu file nhạc nền: node scripts/cut-mp3.mjs <file gốc> <file ra> <giây bắt đầu>
// vd. node scripts/cut-mp3.mjs "../Em Đồng Ý (I Do).mp3" public/music/em-dong-y.mp3 12.5
// Cắt MP3 theo ranh giới khung, không nén lại: bỏ ID3, bỏ khung Info/Xing, bỏ các khung trước mốc
import fs from "node:fs";
const [src, dst, startArg] = process.argv.slice(2);
const b = fs.readFileSync(src);
let p = 0;
if (b.toString("latin1", 0, 3) === "ID3")
  p = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]);
let end = b.length;
if (b.toString("latin1", end - 128, end - 125) === "TAG") end -= 128;
const BITRATES = [
  0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320,
];
const RATES = [44100, 48000, 32000];
const frames = [];
while (p + 4 <= end) {
  const h = b.readUInt32BE(p);
  if (h >>> 21 !== 0x7ff || ((h >> 19) & 3) !== 3 || ((h >> 17) & 3) !== 1)
    throw new Error(
      `mất đồng bộ khung tại byte ${p} (đã đọc ${frames.length} khung)`,
    );
  const br = BITRATES[(h >> 12) & 15],
    sr = RATES[(h >> 10) & 3],
    pad = (h >> 9) & 1;
  const len = Math.floor((144000 * br) / sr) + pad;
  if (p + len > end) break;
  frames.push({ p, len, sr });
  p += len;
}
const first = b.subarray(frames[0].p, frames[0].p + frames[0].len);
const hasInfo = first.includes("Info") || first.includes("Xing");
const audio = hasInfo ? frames.slice(1) : frames;
const perFrame = 1152 / audio[0].sr;
const skip = Math.floor(Number(startArg) / perFrame);
const kept = audio.slice(skip);
fs.writeFileSync(
  dst,
  b.subarray(kept[0].p, kept[kept.length - 1].p + kept[kept.length - 1].len),
);
console.log(
  `khung: ${audio.length} (${(audio.length * perFrame).toFixed(1)} s), bỏ ${skip} khung đầu = ${(skip * perFrame).toFixed(3)} s, còn ${(kept.length * perFrame).toFixed(1)} s, ${fs.statSync(dst).size} byte`,
);
