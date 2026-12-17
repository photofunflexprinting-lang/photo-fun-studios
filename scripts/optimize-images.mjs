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
  "t-1": 270,
  "t-2": 270,
  "t-3": 270,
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

  const normalizedBuffer = await sharp(srcPath).rotate().toBuffer();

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

async function createFounderPlaceholder() {
  const outPath = path.resolve("public/images/founder-asif-portrait.jpg");
  if (fs.existsSync(outPath) && process.env.OVERWRITE_FOUNDER !== "1") {
    return;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1400" viewBox="0 0 1200 1400">
    <defs>
      <radialGradient id="glow" cx="50%" cy="42%" r="55%">
        <stop offset="0%" stop-color="#28221C"/>
        <stop offset="100%" stop-color="#0E0D0C"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="1400" fill="url(#glow)"/>
    <rect x="44" y="44" width="1112" height="1312" rx="18" fill="none" stroke="#C8A46B" stroke-opacity="0.38" stroke-width="2"/>
    <rect x="64" y="64" width="1072" height="1272" rx="12" fill="none" stroke="#C8A46B" stroke-opacity="0.16" stroke-width="1"/>
    <circle cx="600" cy="490" r="145" fill="none" stroke="#C8A46B" stroke-opacity="0.55" stroke-width="2"/>
    <circle cx="600" cy="490" r="118" fill="none" stroke="#C8A46B" stroke-opacity="0.25" stroke-width="1.5" stroke-dasharray="6 8"/>
    <circle cx="600" cy="445" r="46" fill="#C8A46B" fill-opacity="0.25" stroke="#C8A46B" stroke-opacity="0.65" stroke-width="2"/>
    <path d="M500 585 C500 525, 700 525, 700 585" fill="#C8A46B" fill-opacity="0.2" stroke="#C8A46B" stroke-opacity="0.65" stroke-width="2"/>
    <text x="600" y="765" text-anchor="middle" font-family="Georgia, serif" font-size="68" fill="#F7F3EC" letter-spacing="8">ASIF</text>
    <text x="600" y="830" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#C8A46B" letter-spacing="7">FOUNDER &amp; LEAD PHOTOGRAPHER</text>
    <line x1="460" y1="885" x2="740" y2="885" stroke="#C8A46B" stroke-opacity="0.4" stroke-width="1.5"/>
    <text x="600" y="950" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="30" fill="#B8AFA2">Photo Fun Studios &#8226; Est. 2012</text>
    <text x="600" y="1220" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#B8AFA2" fill-opacity="0.7" letter-spacing="3">FOUNDER PORTRAIT PLACEHOLDER</text>
  </svg>`;

  await sharp(Buffer.from(svg)).jpeg({ quality: 90 }).toFile(outPath);
  console.log("Generated founder-asif-portrait.jpg (1200x1400)");
}

async function main() {
  const manifest = [];
  await createFounderPlaceholder();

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
