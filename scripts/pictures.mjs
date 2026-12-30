// Photographs the 3D packs. Start `npm run dev` first, then: npm run pictures -- [port] [slug ...]
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";
const [port = "3000", ...only] = process.argv.slice(2), out = process.env.OUT || "public/packs";
await mkdir(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11"] });
const page = async () => { const p = await b.newPage({ viewport: { width: 920, height: 920 }, reducedMotion: "reduce" }); p.on("pageerror", (e) => console.log("PAGE", e.message)); await p.goto(`http://localhost:${port}/pictures`); await p.waitForFunction(() => window.shot && window.all, null, { timeout: 45000 }); return p; };
// A busy disk can refuse a write once in a while, so try again before giving up.
const keep = async (slug, url) => { const b = await sharp(Buffer.from(url.split(",")[1], "base64")).resize(640, 640).webp({ quality: 84, alphaQuality: 90 }).toBuffer(); for (let k = 0; ; k++) try { return await writeFile(`${out}/${slug}.webp`, b); } catch (e) { if (k > 4) throw e; await new Promise((r) => setTimeout(r, 300 * (k + 1))); } };
const done = process.env.SKIP ? (await readdir(out)).map((f) => f.replace(".webp", "")) : [];
const half = only[0]?.startsWith("part=") ? +only.shift().slice(5) : -1, first = await page(), list = only.length ? only : (await first.evaluate(() => window.all)).filter((x, i) => (half < 0 || i % 2 === half) && !done.includes(x)), pages = [first, ...(list.length > 8 ? [await page()] : [])], jobs = [];
await Promise.all(pages.map(async (p) => { for (let slug; (slug = list.shift()); ) { await p.evaluate((s) => window.show(s), slug); await p.waitForFunction(() => window.shot, null, { timeout: 15000 }); await p.waitForTimeout(140); const url = await p.evaluate(() => window.shot()); jobs.push(keep(slug, url)); } }));
await Promise.all(jobs); console.log(jobs.length, "pictures"); await b.close();
