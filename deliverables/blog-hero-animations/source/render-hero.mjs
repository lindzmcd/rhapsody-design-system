// RHAPSODY ANIMATED HERO · render
//   NODE_PATH=/opt/node-tools/node_modules node render-hero.mjs ../<hero>.html <outdir> [poster-ms]
// Writes <name>-poster.png (2800x700) and a 2x frame sequence for ffmpeg.
// Frames are driven off the Web Animations timeline, so the loop is exact:
// frame 0 and frame LOOP*FPS are the same image and the video loops seamlessly.
// Seeking a paused animation does not repaint immediately — composited opacity
// can lag a frame or two — so every capture waits two rAFs first.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { mkdirSync } from 'node:fs';
const LOOP = 10, FPS = 30, W = 1400, H = 350;
const file = process.argv[2], outdir = process.argv[3];
const POSTER_MS = Number(process.argv[4] ?? 5000);   // the frame worth freezing, per hero
if (!file || !outdir) { console.error('usage: node render-hero.mjs ../<hero>.html <outdir> [poster-ms]'); process.exit(1); }
const dir = process.cwd(); const base = file.replace(/\.html$/, '');
mkdirSync(outdir, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const settle = pg => pg.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));

// poster at 2x. Default 5000 ms suits the governance hero: one request on its
// way in, one cleared and leaving the gate in teal, the refusal in the gate.
const hp = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
await hp.goto('file://' + dir + '/' + file); await hp.waitForTimeout(300);
await hp.evaluate(() => document.getAnimations().forEach(a => a.pause()));
await hp.evaluate(ms => document.getAnimations().forEach(a => { a.currentTime = ms; }), POSTER_MS);
await settle(hp); await hp.waitForTimeout(80);
await hp.screenshot({ path: `${dir}/${base}-poster.png` });
await hp.close();

const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
await p.goto('file://' + dir + '/' + file); await p.waitForTimeout(300);
const n = await p.evaluate(() => { const a = document.getAnimations(); a.forEach(x => x.pause()); return a.length; });
if (!n) { console.error('FAIL: no animations found'); process.exit(1); }
const total = LOOP * FPS;
for (let i = 0; i < total; i++) {
  await p.evaluate(ms => document.getAnimations().forEach(a => { a.currentTime = ms; }), (i / FPS) * 1000);
  await settle(p);
  await p.screenshot({ path: `${outdir}/f${String(i).padStart(4, '0')}.png` });
  if (i % 120 === 0) process.stdout.write(`${i}/${total} `);
}
await b.close();
console.log(`\nOK — ${total} frames in ${outdir}, poster ${base}-poster.png`);
