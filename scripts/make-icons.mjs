// Generates favicons and the 1200x630 social share image into public/.
// Run with: npm run icons
import sharp from 'sharp';

const src = 'src/assets/favicon-source.png';
const photo = 'src/assets/headshot.png';

async function icon(size, out) {
  const pad = Math.round(size * 0.06);
  const inner = await sharp(src).resize(size - pad * 2, size - pad * 2).png().toBuffer();
  const circle = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
  );
  await sharp(circle).composite([{ input: inner, left: pad, top: pad }]).png().toFile(out);
}

await icon(32, 'public/favicon-32.png');
await icon(192, 'public/icon-192.png');
await icon(512, 'public/icon-512.png');
// Apple touch icons should be opaque and square.
const touch = await sharp(src).resize(152, 152).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 3, background: '#ffffff' } })
  .composite([{ input: touch, left: 14, top: 14 }])
  .png()
  .toFile('public/apple-touch-icon.png');

// Social share image: name and positioning on navy, photo on the right.
const W = 1200, H = 630;
const person = await sharp(photo).resize({ height: 560 }).png().toBuffer();
const { width: pw } = await sharp(person).metadata();
const text = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="g" cx="0.15" cy="0.2" r="0.8">
    <stop offset="0" stop-color="#e63946" stop-opacity="0.22"/><stop offset="1" stop-color="#e63946" stop-opacity="0"/>
  </radialGradient></defs>
  <rect width="100%" height="100%" fill="#0a1628"/>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="960" cy="330" r="260" fill="#e63946" fill-opacity="0.14"/>
  <rect x="80" y="150" width="64" height="6" fill="#e63946"/>
  <text x="80" y="250" font-family="DejaVu Sans, Arial, sans-serif" font-size="68" font-weight="700" fill="#ffffff">Maarten</text>
  <text x="80" y="330" font-family="DejaVu Sans, Arial, sans-serif" font-size="68" font-weight="700" fill="#ffffff">Vaerewijck</text>
  <text x="80" y="405" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" fill="#b8c5d6">Growth partner for DTC brands</text>
  <text x="80" y="450" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" fill="#7a8a9e">Funnels · Ads · Offers · AI  |  11x ROAS</text>
  <text x="80" y="540" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" font-weight="700" fill="#e63946">vaerewijck.com</text>
</svg>`);
await sharp(text)
  .composite([{ input: person, left: Math.round(960 - pw / 2), top: H - 560 }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile('public/og.jpg');

console.log('icons + og.jpg written to public/');
