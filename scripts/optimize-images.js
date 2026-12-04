import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDirectory = path.resolve('public');
const supportedExtensions = new Set(['.jpg', '.jpeg', '.png']);
const maxDimension = 2400;
const concurrency = 4;

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findImages(entryPath);
    if (entry.isFile() && supportedExtensions.has(path.extname(entry.name).toLowerCase())) {
      return [entryPath];
    }
    return [];
  }));
  return nested.flat();
}

async function optimizeImage(inputPath) {
  const outputPath = `${inputPath}.webp`;
  const inputStat = await stat(inputPath);
  let outputStat;

  try {
    outputStat = await stat(outputPath);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  if (!outputStat || outputStat.mtimeMs < inputStat.mtimeMs) {
    const metadata = await sharp(inputPath).metadata();
    const preservePixels = metadata.hasAlpha || /qr-code/i.test(path.basename(inputPath));
    const image = sharp(inputPath)
      .rotate()
      .resize({
        width: maxDimension,
        height: maxDimension,
        fit: 'inside',
        withoutEnlargement: true,
      });

    if (preservePixels) {
      await image.webp({ lossless: true, effort: 6 }).toFile(outputPath);
    } else {
      await image.webp({ quality: 84, effort: 6, smartSubsample: true }).toFile(outputPath);
    }

    outputStat = await stat(outputPath);
  }

  return { inputBytes: inputStat.size, outputBytes: outputStat.size };
}

const images = await findImages(publicDirectory);
let nextIndex = 0;
let inputBytes = 0;
let outputBytes = 0;

const workers = Array.from({ length: Math.min(concurrency, images.length) }, async () => {
  while (nextIndex < images.length) {
    const imagePath = images[nextIndex];
    nextIndex += 1;
    const result = await optimizeImage(imagePath);
    inputBytes += result.inputBytes;
    outputBytes += result.outputBytes;
  }
});

await Promise.all(workers);

const savedBytes = inputBytes - outputBytes;
const savedPercent = inputBytes === 0 ? 0 : (savedBytes / inputBytes) * 100;
console.log(
  `Optimized ${images.length} images: ${(inputBytes / 1024 / 1024).toFixed(1)} MB originals, `
  + `${(outputBytes / 1024 / 1024).toFixed(1)} MB WebP, ${savedPercent.toFixed(1)}% smaller.`,
);
