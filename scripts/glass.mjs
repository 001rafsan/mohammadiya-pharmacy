// Photographs the glass organs for places without live 3D. Start `npm run dev` first, then: npm run glass -- [port] [organ ...]
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";
const [port = "3000", ...only] = process.argv.slice(2), b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11"] }), p = await b.newPage({ viewport: { width: 1000, height: 1000 }, reducedMotion: "reduce" });
await p.goto(`http://localhost:${port}/pictures/glass`, { timeout: 60000 }); await p.waitForFunction(() => window.pose && window.organs, null, { timeout: 45000 }); await p.waitForTimeout(600);
for (const id of only.length ? only : await p.evaluate(() => window.organs)) { const url = await p.evaluate((k) => window.pose(k), id), img = await sharp(Buffer.from(url.split(",")[1], "base64")).webp({ quality: 82, alphaQuality: 88 }).toBuffer(); await writeFile(`public/organs/${id}.webp`, img); console.log(id, (img.length / 1024).toFixed(0) + " KB"); }
await b.close();
