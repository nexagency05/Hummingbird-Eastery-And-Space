// One-shot asset pipeline for Hummingbird Eatery & Space.
// - Renames the real photos into /public/images with clean, SEO-friendly slugs
// - Reads true pixel dimensions (so <Image> never causes layout shift)
// - Crops the circular badge from the official logo + builds favicons
// - Builds a branded Open Graph image
// - Emits src/data/images.generated.json (keyed by slug)
//
// Run: npm run assets
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_ROOM = path.join(ROOT, "Room");
const SRC_BRAND = path.join(ROOT, "Logo and Font (Brand)");
const SRC_MENU = path.join(ROOT, "Menu");

const OUT_IMG = path.join(ROOT, "public", "images");
const OUT_BRAND = path.join(ROOT, "public", "brand");
const OUT_MENU = path.join(ROOT, "public", "menu");
const OUT_APP = path.join(ROOT, "src", "app");
const OUT_DATA = path.join(ROOT, "src", "data");

const NAVY = "#16212b"; // brand ink, matches the logo background

// match = case-insensitive substring of the original filename
const RULES = [
  { match: "a corcer filled with stories", slug: "interior-corner-stories", category: "interior", alt: "Sudut tempat duduk yang hangat dengan lampu gantung anyaman dan cahaya alami yang lembut" },
  { match: "any special event", slug: "space-event", category: "spaces", alt: "Ruang acara privat yang ditata untuk perayaan atau pertemuan" },
  { match: "are you trying to find somewhere to celebrate iftar", slug: "interior-evening-dining", category: "interior", alt: "Suasana makan malam yang elegan dengan pencahayaan hangat" },
  { match: "dine in with no rush", slug: "interior-lounge", category: "interior", alt: "Area lounge yang luas dan nyaman untuk bersantai dan bersantap tanpa terburu-buru" },
  { match: "discover a new classic", slug: "food-salmon", category: "food", alt: "Hidangan utama salmon andalan yang baru disajikan" },
  { match: "eid is about sharing joy", slug: "food-sharing-hamper", category: "food", alt: "Hamper berbagi spesial khas rumah untuk perayaan" },
  { match: "elevate your holiday with a culinary", slug: "food-signature-plate", category: "food", alt: "Hidangan utama andalan yang disajikan dengan cantik" },
  { match: "elevate your lunch break", slug: "interior-daylight-dining", category: "interior", alt: "Ruang makan siang yang cerah dipenuhi cahaya alami" },
  { match: "elevate your meeting experience", slug: "space-meeting", category: "spaces", alt: "Ruang rapat privat dengan fasilitas lengkap" },
  { match: "everything you need is here", slug: "interior-dining-hall", category: "interior", alt: "Aula makan luas dengan meja besar untuk rombongan" },
  { match: "great company deserves a great space", slug: "interior-semi-private", category: "interior", alt: "Sudut makan semi-privat yang nyaman untuk kelompok kecil" },
  { match: "time to shine", slug: "food-celebration-dessert", category: "food", alt: "Dessert perayaan yang disajikan untuk momen istimewa" },
  { match: "new flavors, same healthy kick", slug: "food-signature-drinks", category: "food", alt: "Minuman signature segar dan racikan sehat" },
  { match: "our vip room", slug: "space-vip", category: "spaces", alt: "Ruang VIP privat untuk ulang tahun dan acara korporat" },
  { match: "sometimes all you need is fresh air", slug: "exterior-garden-patio", category: "exterior", alt: "Teras taman terbuka yang dikelilingi tanaman tropis" },
  { match: "the ultimate comfort, elevated", slug: "food-philly-sandwich", category: "food", alt: "Phillycheese steak sandwich dengan irisan tipis sirloin" },
  { match: "this iftar is beyond ordinary", slug: "interior-magic-ambience", category: "interior", alt: "Suasana malam yang magis di seluruh ruang makan" },
  { match: "warm ambience, family restaurant", slug: "family-communal-table", category: "family", alt: "Keluarga berkumpul di meja kayu komunal yang panjang" },
  { match: "welcome to our topaz", slug: "space-topaz", category: "spaces", alt: "Ruang rapat minimalis Topaz yang dirancang untuk produktivitas" },
  { match: "you deserve a sweet treat", slug: "food-cakes", category: "food", alt: "Aneka kue andalan dan camilan manis" },
];

const OUT_ICONS = path.join(ROOT, "public", "icons");

async function ensureDirs() {
  for (const d of [OUT_IMG, OUT_BRAND, OUT_MENU, OUT_DATA, OUT_ICONS]) {
    await fs.mkdir(d, { recursive: true });
  }
}

async function processRoom() {
  const files = (await fs.readdir(SRC_ROOM)).filter((f) => /\.(jpe?g|webp|png)$/i.test(f)).sort();
  const counters = {};
  const bySlug = {};
  const order = [];

  for (const file of files) {
    const lower = file.toLowerCase();
    const rule = RULES.find((r) => lower.includes(r.match));
    if (!rule) {
      console.warn("  ! no rule matched:", file);
      continue;
    }
    counters[rule.slug] = (counters[rule.slug] || 0) + 1;
    const n = counters[rule.slug];
    // count total for this rule to decide whether to suffix
    const total = files.filter((f) => f.toLowerCase().includes(rule.match)).length;
    const slug = total > 1 ? `${rule.slug}-${n}` : rule.slug;
    const ext = path.extname(file).toLowerCase().replace(".jpeg", ".jpg");
    const outName = `${slug}${ext}`;

    const buf = await fs.readFile(path.join(SRC_ROOM, file));
    const meta = await sharp(buf).metadata();
    await fs.writeFile(path.join(OUT_IMG, outName), buf);

    const alt = total > 1 ? `${rule.alt} di Hummingbird Eatery & Space (${n})` : `${rule.alt} di Hummingbird Eatery & Space`;
    bySlug[slug] = {
      src: `/images/${outName}`,
      width: meta.width,
      height: meta.height,
      alt,
      category: rule.category,
    };
    order.push(slug);
    console.log(`  ✓ ${file}\n      -> ${outName} (${meta.width}x${meta.height})`);
  }
  return { bySlug, order };
}

async function findLogo() {
  const files = await fs.readdir(SRC_BRAND);
  const png = files.find((f) => /\.png$/i.test(f));
  return png ? path.join(SRC_BRAND, png) : null;
}

async function processBrand() {
  const logoPath = await findLogo();
  if (!logoPath) {
    console.warn("  ! logo png not found");
    return;
  }
  const logoBuf = await fs.readFile(logoPath);
  const meta = await sharp(logoBuf).metadata();
  console.log(`  logo source: ${meta.width}x${meta.height}`);

  // Keep an optimized copy of the full lockup (on its native navy)
  await sharp(logoBuf).png({ quality: 90 }).toFile(path.join(OUT_BRAND, "logo-lockup.png"));

  // The circular badge sits at the far left. Measured center ~ (11% width, 50% height),
  // diameter ~ 74.5% of the logo height.
  const cx = Math.round(meta.width * 0.112);
  const cy = Math.round(meta.height * 0.505);
  const size = Math.round(meta.height * 0.715);
  const left = Math.max(0, cx - Math.round(size / 2));
  const top = Math.max(0, cy - Math.round(size / 2));

  const SQ = 480;
  const circle = Buffer.from(
    `<svg width="${SQ}" height="${SQ}"><circle cx="${SQ / 2}" cy="${SQ / 2}" r="${SQ / 2}" fill="#fff"/></svg>`
  );
  const badge = await sharp(logoBuf)
    .extract({ left, top, width: size, height: size })
    .resize(SQ, SQ, { fit: "cover" })
    .composite([{ input: circle, blend: "dest-in" }])
    .png()
    .toBuffer();
  await fs.writeFile(path.join(OUT_BRAND, "badge.png"), badge);

  // Favicons (Next.js file conventions in /src/app)
  await sharp(badge).resize(64, 64).png().toFile(path.join(OUT_APP, "icon.png"));
  const appleBg = await sharp({
    create: { width: 180, height: 180, channels: 4, background: NAVY },
  })
    .png()
    .toBuffer();
  const appleBadge = await sharp(badge).resize(150, 150).png().toBuffer();
  await sharp(appleBg)
    .composite([{ input: appleBadge, gravity: "center" }])
    .png()
    .toFile(path.join(OUT_APP, "apple-icon.png"));

  // PWA / manifest icons (badge on navy with safe padding)
  for (const s of [192, 512]) {
    const bg = await sharp({
      create: { width: s, height: s, channels: 4, background: NAVY },
    })
      .png()
      .toBuffer();
    const b = await sharp(badge).resize(Math.round(s * 0.72)).png().toBuffer();
    await sharp(bg)
      .composite([{ input: b, gravity: "center" }])
      .png()
      .toFile(path.join(OUT_ICONS, `icon-${s}.png`));
  }

  return { badge };
}

async function buildOg(brand) {
  // Branded OG card: navy canvas + centered logo lockup + gold hairline frame.
  const W = 1200;
  const Hh = 630;

  const logoBuf = await fs.readFile(path.join(OUT_BRAND, "logo-lockup.png"));
  // Sample the logo's true background so the canvas is seamless
  const px = await sharp(logoBuf).extract({ left: 1, top: 1, width: 1, height: 1 }).raw().toBuffer();
  const navy = `rgb(${px[0]},${px[1]},${px[2]})`;

  const base = sharp({
    create: { width: W, height: Hh, channels: 4, background: navy },
  });

  const lockupObj = await sharp(logoBuf)
    .trim({ threshold: 18 })
    .resize({ width: 880, fit: "inside" })
    .toBuffer({ resolveWithObject: true });
  const lockup = lockupObj.data;
  const lw = lockupObj.info.width;
  const lh = lockupObj.info.height;

  const frame = Buffer.from(
    `<svg width="${W}" height="${Hh}">
       <rect x="40" y="40" width="${W - 80}" height="${Hh - 80}" rx="14"
             fill="none" stroke="#B58F50" stroke-opacity="0.55" stroke-width="2"/>
       <text x="${W / 2}" y="${Hh - 96}" text-anchor="middle"
             font-family="Georgia, 'Times New Roman', serif" font-size="30"
             letter-spacing="8" fill="#E2CFAB">FAMILY DINING · BANDUNG</text>
       <text x="${W / 2}" y="${Hh - 60}" text-anchor="middle"
             font-family="Georgia, serif" font-size="20" letter-spacing="2"
             fill="#94a2ad">Where Families Gather, Stories Begin</text>
     </svg>`
  );

  await base
    .composite([
      { input: lockup, top: Math.round((Hh - lh) / 2) - 36, left: Math.round((W - lw) / 2) },
      { input: frame, top: 0, left: 0 },
    ])
    .jpeg({ quality: 86 })
    .toFile(path.join(ROOT, "public", "og-image.jpg"));
  console.log("  ✓ og-image.jpg");
}

async function copyMenu() {
  const files = await fs.readdir(SRC_MENU);
  const pdf = files.find((f) => /\.pdf$/i.test(f));
  if (pdf) {
    await fs.copyFile(path.join(SRC_MENU, pdf), path.join(OUT_MENU, "hummingbird-menu.pdf"));
    console.log("  ✓ menu pdf copied");
  }
}

async function main() {
  console.log("Processing assets...");
  await ensureDirs();
  console.log("\nPhotos:");
  const manifest = await processRoom();
  console.log("\nBrand:");
  const brand = await processBrand();
  console.log("\nOpen Graph:");
  await buildOg(brand);
  console.log("\nMenu:");
  await copyMenu();

  await fs.writeFile(
    path.join(OUT_DATA, "images.generated.json"),
    JSON.stringify(manifest, null, 2)
  );
  console.log(`\n✓ Wrote manifest with ${manifest.order.length} images.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
