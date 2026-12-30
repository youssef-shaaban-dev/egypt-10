import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const INPUT_PATH =
  "C:/Users/youssef/.gemini/antigravity/brain/af2ab5cf-c0f3-4910-90ed-40b7617ecbc7/.user_uploaded/media_1798585809832_df5c94e7.jpg";
const OUT_DIR = path.resolve("public/brand");

fs.mkdirSync(OUT_DIR, { recursive: true });

async function processLogo() {
  const { data, info } = await sharp(INPUT_PATH)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  console.log(`Source logo: ${width}x${height}, channels=${channels}`);

  // Sample corner background color (average of top-left 10x10 patch)
  let bgR = 0,
    bgG = 0,
    bgB = 0,
    count = 0;
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const idx = (y * width + x) * channels;
      bgR += data[idx];
      bgG += data[idx + 1];
      bgB += data[idx + 2];
      count++;
    }
  }
  bgR = Math.round(bgR / count);
  bgG = Math.round(bgG / count);
  bgB = Math.round(bgB / count);
  console.log(`Detected background RGB: (${bgR}, ${bgG}, ${bgB})`);

  // Prepare buffers for Primary (for light ivory bg) and Light (for dark Nile bg)
  const primaryBuf = Buffer.alloc(width * height * 4);
  const lightBuf = Buffer.alloc(width * height * 4);

  // Smooth alpha matting against near-white background
  // Distance from background color determines opacity with clean anti-aliased edge
  const LOW_THRESHOLD = 14; // Pure background -> alpha 0
  const HIGH_THRESHOLD = 62; // Foreground -> alpha 255

  let minX = width,
    minY = height,
    maxX = 0,
    maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);

      let alpha = 0;
      if (dist <= LOW_THRESHOLD) {
        alpha = 0;
      } else if (dist >= HIGH_THRESHOLD) {
        alpha = 255;
      } else {
        // Smoothstep ramp for crisp anti-aliased edges
        const t = (dist - LOW_THRESHOLD) / (HIGH_THRESHOLD - LOW_THRESHOLD);
        alpha = Math.round(t * t * (3 - 2 * t) * 255);
      }

      if (alpha > 12) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }

      // Color de-fringing: recover true foreground color by un-blending background
      let outR = r;
      let outG = g;
      let outB = b;
      if (alpha > 0 && alpha < 255) {
        const a = alpha / 255;
        outR = Math.max(0, Math.min(255, Math.round((r - bgR * (1 - a)) / a)));
        outG = Math.max(0, Math.min(255, Math.round((g - bgG * (1 - a)) / a)));
        outB = Math.max(0, Math.min(255, Math.round((b - bgB * (1 - a)) / a)));
      }

      // Primary version (navy + gold on transparent)
      primaryBuf[i] = outR;
      primaryBuf[i + 1] = outG;
      primaryBuf[i + 2] = outB;
      primaryBuf[i + 3] = alpha;

      // Light version (for dark Nile backgrounds):
      // Any low-saturation / navy-to-gray pixel (including anti-aliased text edges) -> pure warm ivory (#F8F5EF).
      // Warm golden pixels (obelisk, medallion, sun, wave) -> luminous gold.
      const warmth = outR - outB;
      const isGoldArt = warmth > 22 && outR > 85;

      if (alpha === 0) {
        lightBuf[i] = 0;
        lightBuf[i + 1] = 0;
        lightBuf[i + 2] = 0;
        lightBuf[i + 3] = 0;
      } else if (isGoldArt) {
        // Gold / sand / bronze artwork -> keep rich luminous gold
        lightBuf[i] = Math.min(255, Math.round(outR * 1.15 + 10));
        lightBuf[i + 1] = Math.min(255, Math.round(outG * 1.12 + 8));
        lightBuf[i + 2] = Math.min(255, Math.round(outB * 1.05 + 4));
        lightBuf[i + 3] = alpha;
      } else {
        // Deep navy letters, dark tagline, and all their anti-aliased edge pixels -> crisp warm ivory (#F8F5EF)
        lightBuf[i] = 248;
        lightBuf[i + 1] = 245;
        lightBuf[i + 2] = 239;
        lightBuf[i + 3] = alpha;
      }
    }
  }

  // Tight crop with tiny clean padding (6px)
  const pad = 6;
  const cropLeft = Math.max(0, minX - pad);
  const cropTop = Math.max(0, minY - pad);
  const cropWidth = Math.min(width - cropLeft, maxX - minX + 1 + pad * 2);
  const cropHeight = Math.min(height - cropTop, maxY - minY + 1 + pad * 2);

  console.log(
    `Tight bounding box: left=${cropLeft}, top=${cropTop}, ${cropWidth}x${cropHeight}`
  );

  // Export Primary (Light background) — WebP + PNG
  const primaryCropped = sharp(primaryBuf, {
    raw: { width, height, channels: 4 },
  }).extract({
    left: cropLeft,
    top: cropTop,
    width: cropWidth,
    height: cropHeight,
  });

  await primaryCropped
    .clone()
    .webp({ quality: 92, alphaQuality: 100, effort: 6 })
    .toFile(path.join(OUT_DIR, "egypt-in-10-logo.webp"));

  await primaryCropped
    .clone()
    .png({ compressionLevel: 9, palette: false })
    .toFile(path.join(OUT_DIR, "egypt-in-10-logo.png"));

  // Export Light (Dark background — Hero Navbar & Footer) — WebP + PNG
  const lightCropped = sharp(lightBuf, {
    raw: { width, height, channels: 4 },
  }).extract({
    left: cropLeft,
    top: cropTop,
    width: cropWidth,
    height: cropHeight,
  });

  await lightCropped
    .clone()
    .webp({ quality: 92, alphaQuality: 100, effort: 6 })
    .toFile(path.join(OUT_DIR, "egypt-in-10-logo-light.webp"));

  await lightCropped
    .clone()
    .png({ compressionLevel: 9, palette: false })
    .toFile(path.join(OUT_DIR, "egypt-in-10-logo-light.png"));

  console.log("Exported transparent WebP & PNG logos (primary + light).");
}

await processLogo();
