import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'assets-raw');
const PUBLIC_IMAGES = path.join(ROOT, 'public', 'images');
const PUBLIC_OG = path.join(ROOT, 'public', 'og');

const PHOTO_THEMES = new Set(['theme-surya-kinfolk', 'theme-monokrom-abadi']);

async function ensureDirs() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_IMAGES, { recursive: true });
  await fs.mkdir(PUBLIC_OG, { recursive: true });
}

async function stageRawImages() {
  const entries = await fs.readdir(PUBLIC_IMAGES);
  for (const name of entries) {
    if (/\.(jpe?g|png)$/i.test(name)) {
      const from = path.join(PUBLIC_IMAGES, name);
      const to = path.join(RAW_DIR, name);
      try {
        await fs.access(to);
        await fs.unlink(from);
      } catch {
        await fs.rename(from, to);
      }
    }
  }
}

async function optimizeAll() {
  await ensureDirs();
  await stageRawImages();

  const rawFiles = (await fs.readdir(RAW_DIR)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  if (rawFiles.length === 0) {
    console.log('No raw images found in assets-raw/.');
    return;
  }

  let totalRawKB = 0;
  let totalWebpKB = 0;

  for (const file of rawFiles) {
    const base = path.parse(file).name;
    const srcPath = path.join(RAW_DIR, file);
    const webpOut = path.join(PUBLIC_IMAGES, `${base}.webp`);

    const rawStat = await fs.stat(srcPath);
    const rawKB = rawStat.size / 1024;
    totalRawKB += rawKB;

    if (base.startsWith('botanical-')) {
      // Lift white backdrop cleanly to pure #FFFFFF so mix-blend-multiply vanishes seamlessly on cotton ivory paper
      await sharp(srcPath)
        .resize({ width: 720, withoutEnlargement: true })
        .linear(1.16, -8)
        .webp({ quality: 82, effort: 5 })
        .toFile(webpOut);

      const webpKB = (await fs.stat(webpOut)).size / 1024;
      totalWebpKB += webpKB;
      console.log(`${base}: raw ${rawKB.toFixed(1)} KB -> botanical webp ${webpKB.toFixed(1)} KB`);
      continue;
    }

    // Standard high-clarity mobile WebP
    await sharp(srcPath)
      .resize({ width: 960, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(webpOut);

    const webpKB = (await fs.stat(webpOut)).size / 1024;
    totalWebpKB += webpKB;

    // Generate WhatsApp-compliant 1200x630 OpenGraph JPEG (<180 KB) for themes & galleries
    if (base.startsWith('theme-')) {
      const ogOut = path.join(PUBLIC_OG, `${base}.jpg`);
      await sharp(srcPath)
        .resize({
          width: 1200,
          height: 630,
          fit: 'cover',
          position: PHOTO_THEMES.has(base) ? 'attention' : 'south',
        })
        .jpeg({ quality: 76, mozjpeg: true })
        .toFile(ogOut);

      const ogKB = (await fs.stat(ogOut)).size / 1024;
      console.log(
        `${base}: raw ${rawKB.toFixed(1)} KB -> webp ${webpKB.toFixed(1)} KB | og ${ogKB.toFixed(1)} KB`
      );
    } else {
      console.log(`${base}: raw ${rawKB.toFixed(1)} KB -> webp ${webpKB.toFixed(1)} KB`);
    }
  }

  const savings = ((1 - totalWebpKB / totalRawKB) * 100).toFixed(1);
  console.log(
    `\nTotal raw: ${(totalRawKB / 1024).toFixed(2)} MB -> WebP: ${(totalWebpKB / 1024).toFixed(2)} MB (-${savings}%)`
  );
}

optimizeAll().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
