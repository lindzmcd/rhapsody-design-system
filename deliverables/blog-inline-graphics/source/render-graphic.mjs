// RHAPSODY MID-BLOG GRAPHIC · render + QA
//   NODE_PATH=/opt/node-tools/node_modules node render-graphic.mjs <file.html>
// Blocks Google Fonts and injects the embedded Poppins / IBM Plex Mono, so it
// renders the same offline. Fails if Poppins didn't load or any element
// overflows the card. Writes <name>.png at 2x.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const file = process.argv[2];
if (!file) { console.error('usage: node render-graphic.mjs <file.html>'); process.exit(1); }
const dir = process.cwd(), base = file.replace(/\.html$/, '');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ deviceScaleFactor: 2 });
await p.route('**://fonts.googleapis.com/**', r => r.abort());
await p.goto('file://' + dir + '/' + file);
await p.addStyleTag({ content: readFileSync(dir + '/../../../templates/feature-image/source/fonts/local-fonts.css', 'utf8') });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
const info = await p.evaluate(() => {
  const w = document.createElement('div');
  w.style.cssText = 'position:fixed;width:0;height:0;overflow:hidden;';
  const s1 = document.createElement('span'); s1.textContent = 'hamburgefonstiv';
  s1.style.cssText = 'font:500 60px Poppins, monospace;';
  const s2 = s1.cloneNode(true); s2.style.font = '500 60px monospace';
  const s3 = s1.cloneNode(true); s3.style.font = "500 60px 'IBM Plex Mono', serif";
  const s4 = s1.cloneNode(true); s4.style.font = '500 60px serif';
  w.append(s1, s2, s3, s4); document.body.append(w);
  const wd = e => e.getBoundingClientRect().width;
  const poppins = Math.abs(wd(s1) - wd(s2)) > 4, plex = Math.abs(wd(s3) - wd(s4)) > 4;
  w.remove();
  const card = document.querySelector('.card').getBoundingClientRect();
  const over = [];
  for (const el of document.querySelectorAll('.card *')) {
    const r = el.getBoundingClientRect();
    if (r.width && (r.right > card.right - 1 || r.bottom > card.bottom - 1 ||
        r.left < card.left - 1 || r.top < card.top - 1) && !el.classList.contains('glow'))
      over.push(`${el.className || el.tagName} ${Math.round(r.left - card.left)},${Math.round(r.top - card.top)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  const descs = [...document.querySelectorAll('.desc')].map(el => {
    const cs = getComputedStyle(el);
    return [el.textContent.trim().slice(0, 28),
            Math.round(el.getBoundingClientRect().height / parseFloat(cs.lineHeight))];
  });
  return { poppins, plex, over, descs, size: [card.width, card.height] };
});
let fail = false;
console.log('card', info.size.join('x'), '| Poppins', info.poppins, '| IBM Plex Mono', info.plex);
if (!info.poppins) { console.error('FAIL: Poppins did not load'); fail = true; }
if (!info.plex) { console.error('FAIL: IBM Plex Mono did not load'); fail = true; }
for (const o of info.over) { console.error('FAIL: element outside the card —', o); fail = true; }
const maxLines = Number(process.env.MAX_DESC_LINES || 0);
if (maxLines) for (const [t, n] of info.descs || []) {
  if (n > maxLines) { console.error(`FAIL: "${t}..." wraps to ${n} lines, max ${maxLines}`); fail = true; }
}
await p.locator('.card').screenshot({ path: `${dir}/${base}.png` });
await b.close();
console.log(fail ? 'CHECKS FAILED' : `OK — ${base}.png`);
process.exit(fail ? 1 : 0);
