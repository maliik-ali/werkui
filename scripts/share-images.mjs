// Makes the favicon, the Apple touch icon, the share image of the site and one share image per template.
// Start the site first, then: npm run share:images [base URL]
// Template images are cropped from public/templates, so run templates:shots before this when a template changed.
import { createRequire } from "node:module";
import { readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();

// Share image: the top of the home page, framed for 1200 x 630.
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light", reducedMotion: "reduce" });
await page.goto(base, { waitUntil: "networkidle" });
await page.evaluate(() => {
  const logo = document.querySelector("header a").cloneNode(true);
  const main = document.querySelector("main");
  const hero = main.querySelector("section");
  for (const el of document.querySelectorAll("body > header, body > footer, body > a, main > :not(:first-child)")) el.remove();
  main.firstElementChild.style.borderBottom = "0";
  const [text, media] = hero.children;
  hero.style.cssText = "max-width:none;height:630px;padding:0 0 0 64px;grid-template-columns:560px 1fr;gap:24px";
  const [, title, description, ...rest] = text.children;
  text.firstElementChild.remove();
  rest.forEach((el) => el.remove());
  title.style.cssText += ";font-size:62px;line-height:1.04;margin-top:32px";
  description.textContent = "Free, open-source React components and templates.";
  description.style.cssText += ";font-size:26px;line-height:1.35;margin-top:24px";
  logo.style.cssText = "font-size:30px;gap:14px;font-weight:600";
  logo.firstElementChild.style.cssText = "width:52px;height:52px;font-size:28px;border-radius:13px";
  text.prepend(logo);
  media.style.height = "630px";
  media.firstElementChild.style.height = "630px";
});
await page.waitForTimeout(500);
await page.screenshot({ path: "src/app/opengraph-image.png" });

// Icons: the W tile from the header.
const icon = async (size, radius) => {
  const p = await browser.newPage({ viewport: { width: size, height: size }, colorScheme: "light" });
  await p.goto(`${base}/docs`, { waitUntil: "networkidle" });
  await p.evaluate(
    ([s, r]) => {
      const tile = document.querySelector("header a span").cloneNode(true);
      tile.style.cssText = `position:fixed;inset:0;width:${s}px;height:${s}px;border-radius:${r}px;font-size:${s * 0.62}px;font-weight:700;line-height:1`;
      document.documentElement.style.background = "transparent";
      document.body.style.background = "transparent";
      document.body.replaceChildren(tile);
    },
    [size, radius],
  );
  const png = await p.screenshot({ omitBackground: true });
  await p.close();
  return png;
};
await writeFile("src/app/apple-icon.png", await icon(180, 0));
const large = await icon(192, 44);
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(large).resize(s).png().toBuffer()));
// An .ico file is a short table of contents followed by the PNG files.
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(s, at);
  head.writeUInt8(s, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(pngs[i].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([head, ...pngs]));
await browser.close();

for (const file of (await readdir("public/templates")).filter((f) => f.endsWith("-light.webp"))) {
  await sharp(`public/templates/${file}`)
    .resize({ width: 1200 })
    .extract({ left: 0, top: 0, width: 1200, height: 630 })
    .flatten({ background: "#fff" })
    .jpeg({ quality: 88 })
    .toFile(`public/templates/${file.replace("-light.webp", "-share.jpg")}`);
}
