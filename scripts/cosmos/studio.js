// One README scene at a time: window.at(phase) draws that moment of the loop.
const Q = new URLSearchParams(location.search), S = Q.get('s'), w = +Q.get('w'), h = +Q.get('h'), L = window.LOOP = +Q.get('L');
// near the end of a loop the last frames dissolve into the ones before the first, which hides whatever does not repeat
window.loopable = (f) => {
  const i = f.lastIndexOf('void main(){');
  return (f.slice(0, i) + 'void scene_(){' + f.slice(i + 12)).replace('uniform float uT;', 'uniform vec3 uLoop;float uT;')
    + '\nvoid main(){uT=uLoop.x;scene_();if(uLoop.z>0.){vec4 a=gl_FragColor;uT=uLoop.x-uLoop.y;scene_();gl_FragColor=mix(a,gl_FragColor,uLoop.z);}}';
};
const { puppet, POSES } = await import('/js/puppet.js');
const clamp = (v) => Math.min(1, Math.max(0, v)), span = (v, a, b) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const frame = document.querySelector('#frame'), space = document.querySelector('#space'), top = document.querySelector('#over'), c = top.getContext('2d');
frame.style.width = w + 'px'; frame.style.height = h + 'px'; top.width = w; top.height = h;
/* ---------- the astronaut, as he moves on the site ---------- */
const dolls = {}; // the black hole is in his visor only where there is one to see

for (const p of Object.keys(POSES)) { const e = document.createElement('div'); e.className = 'ph'; e.innerHTML = `<img src="/img/astro-${p}.webp" width="420" height="420">`; document.querySelector('#cast').append(e); await e.firstChild.decode(); dolls[p] = { e, d: puppet(e, { ...POSES[p], visor: S === 'blackhole' && POSES[p].visor }) }; }
// size: the side of the square drawing; dir: where the light is, y down
window.act = (g, pose, x, y, size, turn, { t, col, side = [.25, .4, .75], dir, pow = .9, anchor = [.5, .5], see }) => {
  const { e, d } = dolls[pose]; d.draw(t * L, { col, side, dir, pow }, 1);
  const k = size / .92, o = size * .5 / .92; g.save(); g.translate(x, y); g.rotate(turn); g.imageSmoothingQuality = 'high'; g.drawImage(e.querySelector('canvas'), -o + (.5 - anchor[0]) * size, -o + (.5 - anchor[1]) * size, k, k);
  const v = POSES[pose].visor; if (see && v) see(g, (v[0] - anchor[0]) * size, (v[1] - anchor[1]) * size, v[2] * size, v[3] * size); g.restore();
};
window.SPRITES = {};
for (const p of ['reach', 'hammer']) { const i = new Image(); i.src = `sprites/${p}.webp`; await i.decode(); SPRITES[p] = i; }
const code = `const L_=${L};` + await (await fetch('overlays.js')).text() + await (await fetch('projects.js')).text(); (0, eval)(code);
/* ---------- scenes the site already has ---------- */
const bang = (f) => (f < .16 ? f / .16 * .17 : f < .32 ? .17 + .40 * (f - .16) / .16 : .57 + .30 * clamp((f - .32) / .62));
const SITE = {
  blackhole: () => ({ i: 0, p: 0, c: [.50, .04], tint: 0 }), wormhole: () => ({ i: 1, p: .12, c: [0, 0], mouth: .06, tint: 1 }),
  swallow: () => ({ i: 0, p: 0, c: [.86, .14], zoom: 1.05, tint: 0 }), skim: () => ({ i: 0, p: 0, c: [-.60, .08], zoom: 1.9, tint: 0 }),
  neutron: () => ({ i: 2, p: .35, c: [-.12, .08], tint: 1 }), stack: () => ({ i: 2, p: .1, c: [0, .033], zoom: .8, tint: 1 }),
  supernova: (f) => ({ i: 3, p: bang(f), c: [-.16, .08], zoom: .8, tint: 0, once: 1 }), nebula: () => ({ i: 3, p: 1, c: [-.78, .02], zoom: 1, tint: 0 }),
};
/* ---------- and the ones it does not, in its colours: light, body, accent, dark ---------- */
const PAL = {
  ember: [[1, .50, .16], [.42, .05, .07], [1, .30, .08], [.020, .014, .035]], ice: [[.28, .66, 1], [.16, .10, .62], [.50, .28, 1], [.014, .016, .050]],
  sky: [[.28, .50, 1], [.62, .15, .22], [1, .34, .20], [.016, .014, .045]],
};
const GL = { launch: ['ember', .07], galaxy: ['sky', .09], asteroids: ['ember', .06], tesseract: ['ember', .09], atlas: ['sky', .07], network: ['ice', .08], forge: ['sky', .06], arcade: ['ember', .07], horizon: ['ember', .08] };
await Promise.all(['900 100px Anybody', '800 50px Anybody', '400 20px BVN', '600 20px BVN'].map(async (f) => { if (!(await document.fonts.load(f, 'Thiện Hiếu')).length) throw Error('font missing ' + f); }));
let paint;
if (SITE[S]) {
  const { createSpace } = await import('/js/space.js'), s = createSpace(space); s.resize(w, h, w < 900 ? 2 : 1.5);
  while (!s.ready() || !s.warm(SITE[S](0).i)) await new Promise((r) => setTimeout(r, 50));
  paint = (f) => { const l = SITE[S](f); s.draw([{ a: 1, zoom: 1, ...l }], { t: f * L, blend: l.once ? 0 : span(f, .7, 1), m: [0, 0], mass: 0, wave: [0, 0, 99], gulp: 0, focus: l.c, vel: 0, warp: 0, tint: l.tint, seed: [0, 0], age: 0 }); };
} else if (!GL[S]) { space.remove(); paint = () => {}; // drawn whole in projects.js
} else {
  space.remove(); const [pal, bloom] = GL[S], v = (a) => `vec3(${a.map((x) => x.toFixed(3))})`, get = async (u) => (await fetch(u)).text();
  const common = await get('common.glsl');
  const colours = 'const vec3 ' + ['CYAN', 'VIOLET', 'PINK', 'INDIGO'].map((n, i) => n + '=' + v(PAL[pal][i])).join(',') + ';\n';
  const E = new Engine(w, h, 2, common.replace('const vec3 AMBER', colours + 'const vec3 AMBER'), await get(`scenes/${S}.glsl`), { bloom });
  paint = (f) => c.drawImage(E.frame(f), 0, 0);
}
while (Object.values(dolls).some(({ e }) => !e.classList.contains('puppet'))) await new Promise((r) => setTimeout(r, 30));
await new Promise((r) => setTimeout(r, 200));
window.at = (f) => {
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); paint(f);
  if (S === 'supernova') { // a gentler flash than on the site: this one repeats. And it comes and goes through black
    const k = span(f, .14, .18) * (1 - .75 * span(f, .30, .70)); const g = c.createRadialGradient(w * .39, h * .42, 0, w * .39, h * .42, w * .7);
    c.drawImage(space, 0, 0, w, h); g.addColorStop(0, '#e08a48'); g.addColorStop(1, '#7a2c18'); c.globalCompositeOperation = 'multiply'; c.globalAlpha = k; c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1 - span(f, 0, .03) * (1 - span(f, .94, 1)); c.fillStyle = '#06050b'; c.fillRect(0, 0, w, h); c.globalAlpha = 1;
  }
  Overlays[S](c, w, h, f); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
};
window.ready = true;
