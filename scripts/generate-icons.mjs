import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const input = "public/icon.png";
const output = "public/icons";

await mkdir(output, { recursive: true });

const sizes = [
  16,
  32,
  48,
  96,
  144,
  192,
  256,
  384,
  512,
];

for (const size of sizes) {
  await sharp(input)
    .resize(size, size)
    .png()
    .toFile(`${output}/icon-${size}.png`);
}

await sharp(input)
  .resize(180, 180)
  .png()
  .toFile(`${output}/apple-touch-icon.png`);

console.log("✓ Kite web icons generated");