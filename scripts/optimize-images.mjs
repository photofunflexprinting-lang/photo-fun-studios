import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = process.env.PHOTOS_SOURCE_DIR || "C:\\Portfolio Fun Studios\\photos";
const IG_RAW_DIR = path.resolve("assets/instagram-raw");
const OUT_DIR = path.resolve("public/images/portfolio");
const THUMB_DIR = path.resolve("public/images/portfolio/thumbs");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(THUMB_DIR, { recursive: true });

// Explicit rotation fixes (degrees clockwise) applied AFTER EXIF normalization
const ROTATION_FIX = {
  "t-2": 270,
  "t-4": 270,
  "t-5": 270,
  "mor-8": 270,
  "mor-9": 270,
};

function cleanSlug(name) {
  return name
    .replace(/\s*-\s*Copy/i, "")
    .replace(/\.(jpg|jpeg|png|webp)$/i, "")
    .replace(/\.(jpg|jpeg|png|webp)$/i, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function processImage(srcPath, slug) {
  const fullOut = path.join(OUT_DIR, `${slug}.webp`);
  const thumbOut = path.join(THUMB_DIR, `${slug}.webp`);

  // Step 1: normalize EXIF orientation into a pixel buffer
  const normalizedBuffer = await sharp(srcPath).rotate().toBuffer();

  // Step 2: apply explicit rotation if the normalized image was exported sideways
  const pipeline = ROTATION_FIX[slug]
    ? sharp(normalizedBuffer).rotate(ROTATION_FIX[slug])
    : sharp(normalizedBuffer);

  const fullMeta = await pipeline
    .clone()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(fullOut);

  await pipeline
    .clone()
    .resize({ width: 820, height: 1000, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(thumbOut);

  return {
    slug,
    width: fullMeta.width,
    height: fullMeta.height,
  };
}

async function main() {
  const manifest = [];

  if (fs.existsSync(SOURCE_DIR)) {
    const entries = fs.readdirSync(SOURCE_DIR, { withFileTypes: true });
    const seenSlugs = new Set();

    const sorted = entries
      .filter((e) => e.isFile() && /\.(jpe?g|png|webp)$/i.test(e.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    for (const entry of sorted) {
      const slug = cleanSlug(entry.name);
      if (/^[1-9]$/.test(slug)) continue;
      if (seenSlugs.has(slug)) continue;
      seenSlugs.add(slug);

      const meta = await processImage(path.join(SOURCE_DIR, entry.name), slug);
      manifest.push({ ...meta, source: entry.name });
      console.log(`Optimized ${entry.name} -> ${slug}.webp (${meta.width}x${meta.height})`);
    }
  } else {
    console.warn(`Source folder not found: ${SOURCE_DIR}`);
  }

  if (fs.existsSync(IG_RAW_DIR)) {
    const igEntries = fs.readdirSync(IG_RAW_DIR, { withFileTypes: true });
    for (const entry of igEntries) {
      if (!entry.isFile() || !/\.(jpe?g|png|webp)$/i.test(entry.name)) continue;
      const slug = cleanSlug(entry.name);
      const meta = await processImage(path.join(IG_RAW_DIR, entry.name), slug);
      manifest.push({ ...meta, source: entry.name });
      console.log(`Optimized IG ${entry.name} -> ${slug}.webp (${meta.width}x${meta.height})`);
    }
  }

  fs.writeFileSync(
    path.resolve("scripts/image-manifest.json"),
    JSON.stringify(manifest, null, 2)
  );
  console.log(`Done! Generated ${manifest.length} optimized WebP pairs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
