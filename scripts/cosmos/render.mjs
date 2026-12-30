// node render.mjs [--preview] [scene ...]
// Films the portfolio (nguyenthienhieu71.github.io) for the README: its shaders, type and characters, in short loops, laid out as the profile always was.
// The site is cloned into .site (or set SITE=path), so after changing the site, run this again and both stay in step.
import puppeteer from 'puppeteer-core'; import sharp from 'sharp'; import fs from 'fs'; import path from 'path'; import http from 'http';
import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url'; import { mux } from './webpmux.mjs';
const D = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(D, '../../assets/cosmos');
const args = process.argv.slice(2), preview = args.includes('--preview'), pdir = process.env.PREVIEW_DIR || path.join(D, '.preview');
const SITE = path.resolve(process.env.SITE || path.join(D, '.site'));
if (!fs.existsSync(path.join(SITE, 'index.html'))) execFileSync('git', ['clone', '-q', '--depth', '1', 'https://github.com/nguyenthienhieu71/nguyenthienhieu71.github.io', SITE], { stdio: 'inherit' });
const CHROME = process.env.CHROME || { win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe', darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }[process.platform] || '/usr/bin/google-chrome';

// h: height at 1200 wide, L: seconds, n: frames, q: quality, still: the moment kept for people who prefer no motion
export const SCENES = {
  blackhole: { h: 560, L: 6.4, n: 64, q: 42, still: .2 },
  launch: { h: 460, L: 9, n: 90, q: 40, still: .5 },
  galaxy: { h: 560, L: 8, n: 72, q: 40, still: .3 },
  wormhole: { w: 640, h: 440, L: 6, n: 56, q: 42, still: .2 },
  neutron: { w: 640, h: 440, L: 7.4, n: 66, q: 44, still: .1 },
  supernova: { w: 640, h: 440, L: 7, n: 66, q: 42, still: .8 },
  nebula: { w: 640, h: 440, L: 7, n: 48, q: 42, still: .2 },
  asteroids: { h: 440, L: 9, n: 84, q: 40, still: .3 },
  tesseract: { h: 440, L: 8.4, n: 70, q: 28, still: .3 },
  atlas: { h: 330, L: 7.2, n: 66, q: 42, still: .3 },
  network: { h: 330, L: 8.2, n: 70, q: 42, still: .3 },
  forge: { h: 330, L: 8.2, n: 70, q: 42, still: .3 },
  shade: { h: 330, L: 7, n: 60, q: 42, still: .3 },
  delay: { h: 330, L: 9, n: 72, q: 44, still: .3 },
  swallow: { h: 330, L: 7, n: 60, q: 42, still: .3 },
  skim: { w: 640, h: 400, L: 7, n: 64, q: 40, still: .3 },
  pull: { w: 640, h: 400, L: 7, n: 70, q: 42, still: .5 },
  nearlight: { w: 640, h: 400, L: 8, n: 64, q: 38, still: .42 },
  collide: { w: 640, h: 400, L: 10, n: 80, q: 38, still: .34 },
  tonight: { w: 640, h: 400, L: 9, n: 66, q: 44, still: .15 },
  music: { w: 640, h: 400, L: 14, n: 120, q: 42, still: .52 },
  arcade: { h: 360, L: 10.5, n: 116, q: 40, still: .3 },
  stack: { h: 420, L: 12, n: 96, q: 38, still: .05 },
  horizon: { h: 300, L: 6.4, n: 48, q: 44, still: .3 },
};
/* ---------- the site's own files, with time bent into a circle ---------- */
function must(s, from, to) { if (!s.includes(from)) throw Error('the site changed, not found: ' + from); return s.replaceAll(from, to); }
function bend(file, s, L) {
  const W = 2 * Math.PI / L, w = (k) => (k * W).toFixed(6), sub = (pairs) => pairs.reduce((a, [f, t]) => must(a, f, t), s);
  if (file === 'js/shaders.js') return sub([
    ['fract(uT*.07)', `fract(uT*${(1 / L).toFixed(6)})`], ['fract(uT*.07+.5)', `fract(uT*${(1 / L).toFixed(6)}+.5)`], ['sp*f1*14.', `sp*f1*${(.98 * L).toFixed(3)}`], ['sp*f2*14.', `sp*f2*${(.98 * L).toFixed(3)}`],
    ['.035*sin(uT*.21)', `.02*sin(uT*${w(1)})`], ['.05*sin(uT*.16)', `.03*sin(uT*${w(1)})`],
    ['uT*(.6+h*2.)', `uT*${w(1)}*floor(1.+h*2.9)`],
    ['sin(uP*9.+uT*.11)', `sin(uP*9.+.2*sin(uT*${w(1)}))`], ['cos(uP*7.+uT*.09)', `cos(uP*7.+.2*cos(uT*${w(1)}))`],
    ['uT*.55;', `uT*${(4.76 / L).toFixed(6)};`], ['sin(depth*3.2+n*3.)', 'sin(depth*2.64+n*3.)'], ['sin(depth*.35+a)', `sin(a+uT*${w(1)})`],
    ['uT*1.7;', `uT*${w(Math.round(1.7 / W))};`], ['uT*.05)-.5', `uT*${(1 / L).toFixed(6)})-.5`], ['uT*9.);\n  col+=(vec3(.30', `uT*${w(Math.round(9 / W))});\n  col+=(vec3(.30`],
    ['uT*.7);\n    float thick', `uT*${w(1)});\n    float thick`], ['*17.-uT*1.6', `*17.-uT*${w(2)}`],
  ]);
  if (file === 'js/post.js') return sub([['j=h(gl_FragCoord.xy+uT)-.5', 'j=0.'], ['c+=g*(.030', 'c+=0.*g*(.030']]);          // film grain does not survive compression
  if (file === 'js/puppet.js') return sub([['clock * j.speed + j.phase', `clock * ${w(1)} * Math.max(1, Math.round(j.speed / ${w(1)})) + j.phase`], ['t * 2.3 + 1', 't * 2 + 1'], ['t * 1.3', 't'], ['sin(uT*.6)', `sin(uT*${w(1)})`], ['cos(uT*.47)', `cos(uT*${w(1)})`]]);
  if (file === 'js/space.js') return sub([
    ['const k = Math.min(box.dpr, 1.25, Math.sqrt(cap / (box.w * box.h)));', 'const k = box.dpr;'],
    ["const p = gl.createProgram(), fs", "if (v === VERT) f = window.loopable(f);\n    const p = gl.createProgram(), fs"],
    ['gl.uniform1f(g.at.uP, l.p);\n', "gl.uniform1f(g.at.uP, l.p); gl.uniform3f(gl.getUniformLocation(g.p, 'uLoop'), s.t, window.LOOP, s.blend || 0);\n"],
  ]);
  return s;
}
const TYPES = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.glsl': 'text/plain' };
let now = SCENES.blackhole;
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname).slice(1), mine = p.startsWith('studio/'), root = mine ? D : SITE, f = path.join(root, mine ? p.slice(7) : p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  r.end(!mine && f.endsWith('.js') ? bend(p, fs.readFileSync(f, 'utf8').replaceAll('\r\n', '\n'), now.L || 6) : fs.readFileSync(f));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;

const names = args.filter((a) => !a.startsWith('--')), list = names.length ? names : Object.keys(SCENES);
const b = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 300000, args: [`--use-angle=${process.platform === 'win32' ? 'd3d11' : 'default'}`, '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--hide-scrollbars'] });
for (const s of list) {
  const c = now = { w: 1200, n: 1, L: 6, still: 0, ...SCENES[s] }, pg = await b.newPage();
  let broke; const failed = new Promise((_, no) => { broke = no; }); failed.catch(() => {}); pg.on('pageerror', (e) => broke(Error(`${s}: ${e.stack || e.message || e}`))); pg.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.error(s, m.text()); });
  await pg.setViewport({ width: c.w, height: c.h, deviceScaleFactor: 1 });
  await pg.goto(`${base}/studio/studio.html?s=${s}&w=${c.w}&h=${c.h}&L=${c.L}`);
  await Promise.race([failed, pg.waitForFunction('window.ready===true', { timeout: 40000 })]);
  const box = await pg.evaluate('(()=>{const r=document.querySelector("#frame").getBoundingClientRect();return{x:0,y:0,width:Math.ceil(r.width),height:Math.ceil(r.height)}})()');
  const shot = async (phase) => { await pg.evaluate((p) => window.at(p), phase); return Buffer.from(await pg.screenshot({ clip: box, omitBackground: true, type: 'png', optimizeForSpeed: true })); };
  if (preview) {
    fs.mkdirSync(pdir, { recursive: true });
    const ts = c.n > 1 ? (process.env.TS || '.1,.6').split(',').map(Number) : [0], im = []; for (const t of ts) im.push(await shot(t));
    await sharp({ create: { width: box.width, height: box.height * im.length, channels: 3, background: '#0d1117' } }).composite(im.map((input, i) => ({ input, left: 0, top: i * box.height }))).png().toFile(path.join(pdir, s + '.png'));
    console.log('preview', s);
  } else {
    fs.mkdirSync(OUT, { recursive: true });
    const f = path.join(OUT, s + '.webp'), t0 = Date.now();
    if (c.n > 1) {
      const jobs = [];              // starts at the still: on a slow line the first frame is all there is for a while
      for (let i = 0; i < c.n; i++) jobs.push(sharp(await shot((Math.round(c.still * c.n) + i) % c.n / c.n)).webp({ quality: c.q, alphaQuality: 70, effort: 6, smartSubsample: true }).toBuffer());
      fs.writeFileSync(f, mux(await Promise.all(jobs), box.width, box.height, Math.round(c.L * 1000 / c.n)));
      await sharp(await shot(c.still)).webp({ quality: 80, effort: 6 }).toFile(path.join(OUT, s + '-still.webp'));
    } else await sharp(await shot(0)).webp({ quality: c.q, effort: 6 }).toFile(f);
    console.log(s, `${box.width}x${box.height}`, (fs.statSync(f).size / 1e6).toFixed(2) + 'MB', ((Date.now() - t0) / 1e3).toFixed(1) + 's');
  }
  await pg.close();
}
await b.close(); server.close();
