/**
 * Verkleinert die Bilder direkt in `public/` und legt Vorschaubilder an.
 *
 *   a) Original an gleicher Stelle, mit GLEICHEM Namen und GLEICHEM Format
 *      überschreiben: max. 1920 px breit (nie vergrößern), JPEG q80 progressive,
 *      WebP q80, AVIF q55, PNG verlustfrei neu komprimiert.
 *      Die Namen dürfen sich nicht ändern, weil `routes.image_url` und
 *      `routes.image1`–`image5` in Supabase darauf zeigen.
 *   b) Vorschaubild `public/thumbs/<name>_<endung>.webp` (800 px breit, q75),
 *      z. B. `garden_route.jpg` → `thumbs/garden_route_jpg.webp`.
 *
 * Nur Dateien direkt in `public/` (keine Unterordner wie og/, fonts/, geo/,
 * avatars/). SVG/ICO werden nicht angefasst.
 *
 * Idempotent: Bilder, die schon ≤ 1920 px breit sind und ein Thumb haben, das
 * neuer als das Original ist, werden übersprungen. Ein Bild ≤ 1920 px wird nur
 * dann neu geschrieben, wenn das Ergebnis mindestens 10 % kleiner ist – ein
 * zweiter Lauf verschlechtert also nichts.
 *
 * Aufruf:
 *   npm run images:optimize
 *
 * Foto als PNG → zusätzlich als JPEG ablegen (einmalig, PNG bleibt liegen,
 * weil Supabase noch darauf zeigen kann):
 *   npm run images:optimize -- --to-jpg captain_cool_highway.png
 *   → public/captain_cool_highway.jpg (q80 progressive, max. 1920 px)
 *     + public/thumbs/captain_cool_highway_jpg.webp
 *
 * PNGs > 1 MB ohne Transparenz werden beim normalen Lauf als Warnung gemeldet
 * („Foto als PNG – besser als JPG ablegen“), aber nicht umbenannt.
 *
 * `sharp` ist nur devDependency und wird ausschließlich von diesem Skript
 * benutzt (nicht von App-Code / Edge-Routen).
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const THUMB_DIR = path.join(PUBLIC_DIR, "thumbs");

const MAX_WIDTH = 1920;
const THUMB_WIDTH = 800;
const THUMB_QUALITY = 75;
/** Ab dieser Größe wird ein PNG ohne Transparenz als „Foto als PNG“ gemeldet. */
const PNG_PHOTO_WARN_BYTES = 1024 * 1024;
/** Bilder ≤ MAX_WIDTH nur ersetzen, wenn das Ergebnis mind. so viel kleiner ist. */
const MIN_SAVING = 0.1;

const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/** `garden_route.jpg` → `garden_route_jpg.webp` */
export function thumbName(fileName) {
  const ext = path.extname(fileName);
  const base = fileName.slice(0, -ext.length);
  return `${base}_${ext.slice(1).toLowerCase()}.webp`;
}

function encode(pipeline, ext) {
  switch (ext) {
    case ".jpg":
    case ".jpeg":
      return pipeline.jpeg({ quality: 80, progressive: true, mozjpeg: true });
    case ".webp":
      return pipeline.webp({ quality: 80, effort: 6 });
    case ".avif":
      return pipeline.avif({ quality: 55, effort: 6 });
    case ".png":
      // verlustfrei: keine Palette, nur bessere Kompression
      return pipeline.png({ compressionLevel: 9, adaptiveFiltering: true, palette: false });
    default:
      throw new Error(`Unbekanntes Format: ${ext}`);
  }
}

/** Sichtbare Breite (EXIF-Orientierung 5–8 = um 90° gedreht). */
function displayWidth(meta) {
  return meta.orientation && meta.orientation >= 5 ? meta.height : meta.width;
}

function fmt(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  return `${(bytes / 1024).toFixed(0)} KB`;
}

/** true, wenn das Bild keinen Alphakanal hat oder alle Pixel deckend sind. */
async function isOpaque(input, meta) {
  if (!meta.hasAlpha) return true;
  const stats = await sharp(input).stats();
  return stats.isOpaque;
}

/** Thumb `thumbs/<name>_<endung>.webp` (800 px, q75) aus einem Buffer schreiben. */
async function writeThumb(source, thumbFile) {
  const thumb = await sharp(source, { animated: false })
    .rotate()
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .webp({ quality: THUMB_QUALITY })
    .toBuffer();
  writeFileSync(thumbFile, thumb);
  return thumb.length;
}

/**
 * `--to-jpg <datei.png>`: legt `<datei>.jpg` (JPEG q80 progressive, max.
 * 1920 px) plus Thumb an. Das PNG bleibt unverändert liegen; eine schon
 * vorhandene JPG wird nicht überschrieben.
 */
async function pngToJpg(name) {
  mkdirSync(THUMB_DIR, { recursive: true });
  const file = path.join(PUBLIC_DIR, path.basename(name));
  if (path.extname(file).toLowerCase() !== ".png" || !existsSync(file)) {
    throw new Error(`--to-jpg: ${name} ist keine PNG-Datei in public/`);
  }
  const jpgName = `${path.basename(file, path.extname(file))}.jpg`;
  const jpgFile = path.join(PUBLIC_DIR, jpgName);
  if (existsSync(jpgFile)) throw new Error(`--to-jpg: ${jpgName} existiert schon – nichts geändert.`);

  const input = readFileSync(file);
  const meta = await sharp(input).metadata();
  if (!(await isOpaque(input, meta))) {
    console.warn(`Achtung: ${path.basename(file)} hat Transparenz – im JPG wird sie weiß.`);
  }
  const pipeline = sharp(input, { animated: false })
    .rotate()
    .keepIccProfile()
    .flatten({ background: "#ffffff" });
  if (displayWidth(meta) > MAX_WIDTH) pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  const out = await encode(pipeline, ".jpg").toBuffer();
  writeFileSync(jpgFile, out);
  const thumbBytes = await writeThumb(out, path.join(THUMB_DIR, thumbName(jpgName)));

  console.log(`${path.basename(file)}  ${fmt(input.length)}  (bleibt liegen)`);
  console.log(`${jpgName}  ${fmt(out.length)}`);
  console.log(`thumbs/${thumbName(jpgName)}  ${fmt(thumbBytes)}`);
}

async function main() {
  const toJpg = process.argv.indexOf("--to-jpg");
  if (toJpg !== -1) {
    const name = process.argv[toJpg + 1];
    if (!name) throw new Error("--to-jpg braucht einen Dateinamen, z. B. --to-jpg captain_cool_highway.png");
    await pngToJpg(name);
    return;
  }

  mkdirSync(THUMB_DIR, { recursive: true });

  const files = readdirSync(PUBLIC_DIR)
    .filter((name) => EXTENSIONS.has(path.extname(name).toLowerCase()))
    .filter((name) => statSync(path.join(PUBLIC_DIR, name)).isFile())
    .sort();

  const rows = [];
  const pngPhotos = [];
  let totalBefore = 0;
  let totalAfter = 0;
  let totalThumbs = 0;

  for (const name of files) {
    const file = path.join(PUBLIC_DIR, name);
    const ext = path.extname(name).toLowerCase();
    const thumbFile = path.join(THUMB_DIR, thumbName(name));
    const before = statSync(file).size;

    let input;
    let meta;
    try {
      input = readFileSync(file);
      meta = await sharp(input).metadata();
    } catch (err) {
      rows.push({ name, before, after: before, note: `Fehler: ${err.message}` });
      totalBefore += before;
      totalAfter += before;
      continue;
    }

    if (ext === ".png" && before > PNG_PHOTO_WARN_BYTES && (await isOpaque(input, meta))) {
      pngPhotos.push({ name, before });
    }

    const width = displayWidth(meta);
    const tooWide = width > MAX_WIDTH;
    const thumbFresh =
      existsSync(thumbFile) && statSync(thumbFile).mtimeMs > statSync(file).mtimeMs;

    if (!tooWide && thumbFresh) {
      rows.push({ name, before, after: before, note: "übersprungen" });
      totalBefore += before;
      totalAfter += before;
      totalThumbs += statSync(thumbFile).size;
      continue;
    }

    // a) Original
    let after = before;
    let note = "";
    const pipeline = sharp(input, { animated: false })
      .rotate() // EXIF-Orientierung einbacken, damit das Bild gleich aussieht
      .keepIccProfile();
    if (tooWide) pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
    const out = await encode(pipeline, ext).toBuffer();

    if (tooWide || out.length <= before * (1 - MIN_SAVING)) {
      const tmp = `${file}.tmp`;
      writeFileSync(tmp, out);
      renameSync(tmp, file);
      after = out.length;
      note = tooWide ? `${width} → ${MAX_WIDTH} px` : "neu komprimiert";
    } else {
      note = "Original behalten";
    }

    // b) Thumb (immer nach dem Original schreiben → Thumb ist neuer)
    const source = after === before ? input : out;
    totalThumbs += await writeThumb(source, thumbFile);

    rows.push({ name, before, after, note });
    totalBefore += before;
    totalAfter += after;
  }

  const w = Math.max(...rows.map((r) => r.name.length), 10);
  console.log(`${"Datei".padEnd(w)}  ${"vorher".padStart(10)}  ${"nachher".padStart(10)}  Hinweis`);
  for (const r of rows) {
    console.log(
      `${r.name.padEnd(w)}  ${fmt(r.before).padStart(10)}  ${fmt(r.after).padStart(10)}  ${r.note}`,
    );
  }
  console.log("-".repeat(w + 36));
  console.log(
    `${"Summe".padEnd(w)}  ${fmt(totalBefore).padStart(10)}  ${fmt(totalAfter).padStart(10)}  ${rows.length} Dateien`,
  );
  console.log(`${"thumbs/".padEnd(w)}  ${"".padStart(10)}  ${fmt(totalThumbs).padStart(10)}`);

  for (const p of pngPhotos) {
    console.warn(
      `Warnung: ${p.name} (${fmt(p.before)}) – Foto als PNG – besser als JPG ablegen ` +
        `(npm run images:optimize -- --to-jpg ${p.name}).`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
