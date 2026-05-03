import sharp from "sharp";
import { readFileSync, statSync } from "node:fs";

const jobs = [
  { in: "images/build-apache.jpg", out: "images/build-apache.webp",    w: 1800, q: 72 },
  { in: "images/build-apache.jpg", out: "images/build-apache-sm.webp", w:  900, q: 70 },
  { in: "images/build-c10.jpg",    out: "images/build-c10.webp",       w: 1400, q: 80 },
  { in: "images/build-impala.jpg", out: "images/build-impala.webp",    w: 1400, q: 80 },
];

for (const j of jobs) {
  await sharp(j.in).resize({ width: j.w, withoutEnlargement: true }).webp({ quality: j.q }).toFile(j.out);
  const before = statSync(j.in).size;
  const after  = statSync(j.out).size;
  console.log(`${j.out.padEnd(34)} ${(before/1024).toFixed(0).padStart(5)} KB -> ${(after/1024).toFixed(0).padStart(5)} KB (${Math.round((1 - after/before) * 100)}% smaller)`);
}
