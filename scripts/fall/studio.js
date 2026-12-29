// One README scene at a time: window.at(phase) puts everything where it belongs at that moment of the loop.
import { painters } from './painters.js';
const Q = new URLSearchParams(location.search), S = Q.get('s'), w = +Q.get('w'), h = +Q.get('h'), L = window.LOOP = +Q.get('L'), W = Math.PI * 2 / L;
// near the end of a loop the last frames dissolve into the ones before the first, which hides whatever does not repeat
window.loopable = (f) => {
  const i = f.lastIndexOf('void main(){');
  return (f.slice(0, i) + 'void scene_(){' + f.slice(i + 12)).replace('uniform float uT;', 'uniform vec3 uLoop;float uT;')
    + '\nvoid main(){uT=uLoop.x;scene_();if(uLoop.z>0.){vec4 a=gl_FragColor;uT=uLoop.x-uLoop.y;scene_();gl_FragColor=mix(a,gl_FragColor,uLoop.z);}}';
};
const { createSpace } = await import('/js/space.js'), { puppet, POSES } = await import('/js/puppet.js'), { createDie } = await import('/js/dice.js');
/* ---------- the site's words ---------- */
const page = new DOMParser().parseFromString(await (await fetch('/index.html')).text(), 'text/html'), code = await (await fetch('/js/main.js')).text();
const T = (k) => { const e = page.querySelector(`[data-t="${k}"]`); if (e) return e.textContent; const m = code.match(new RegExp(`'${k.replaceAll('.', '\\.')}': (?:'([^']*)'|"([^"]*)")`)); if (!m) throw Error('no words for ' + k); return m[1] ?? m[2]; };
const say = (k, o) => T(k).replace(/\{(\w+)\}/g, (_, n) => o[n]), num = (v, d) => v.toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d });
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, span = (v, a, b) => smooth((v - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k, sin = (t, k = 1, p = 0) => Math.sin(W * k * t + p);
const frame = document.querySelector('#frame'), set = document.querySelector('#set'), shade = document.querySelector('#shade'), $ = (q) => set.querySelector(q), M = Math.min(w, h);
const STOPS = ['nav.hole', 'route.worm', 'route.star', 'route.dice', 'route.bang'];
const route = (at) => `<div class="route">${STOPS.map((k, i) => `<i style="top:${i * 25}%"></i><span class="${Math.round(at) === i ? 'on' : ''}" style="top:${at * 25}%">${T(k)}</span>`).join('')}<b style="top:${at * 25}%"></b></div>`;
const thing = (id, name, size) => `<div class="ph" id="${id}" style="width:${size}px"><img src="/img/${name}.webp"></div>`;
const put = (e, x, y, turn = 0, s = 1) => { e.style.left = x - e.offsetWidth / 2 + 'px'; e.style.top = y - e.offsetHeight / 2 + 'px'; e.style.transform = `rotate(${turn}rad) scale(${s})`; };
const px = (c) => [w / 2 + c[0] * M, h / 2 - c[1] * M];
const far = (k) => `<div class="far"><p><b>${T(`far.${k}.n`)}</b> ${T(`far.${k}.d`)}</p><i></i><p>${T(`far.${k}.s`)}</p></div>`;
const lights = { hole: { col: [1, .5, .2], side: [.25, .4, .75] }, worm: { col: [.45, .8, 1], side: [.5, .25, .8] }, star: { col: [.45, .68, 1.1], side: [.2, .25, .6] }, bang: { col: [1, .62, .36], side: [.5, .25, .5] } };
const left = (a = .8) => { shade.style.background = `linear-gradient(90deg,rgba(6,5,11,${a}) 14%,rgba(6,5,11,${a * .7}) 40%,transparent 66%)`; };

let layers = () => null, move = () => {}, dolls = [];
const doll = (id, pose) => { const d = puppet($('#' + id), POSES[pose]); dolls.push($('#' + id)); return d; };
const tunnel = (p = .3, mouth = .05) => { layers = () => ({ L: [{ i: 1, p, a: 1, c: [0, 0], zoom: 1, mouth }], tint: 1 }); };
const project = (k, title, flip, facts, stage) => {
  frame.style.setProperty('--c', 'var(--ice)');
  set.innerHTML = `<div class="feat ${flip ? 'flip' : ''}">${far({ exo: 'a', web: 'b', atlas: 'c' }[k])}<div class="copy"><h3>${title}</h3><p class="big">${T(k + '.big')}</p><p>${T(k + '.p').replace(/ (Kéo hai|Chạm một|Chọn một).*$/, '')}</p>${facts}<p class="go">${T('gh')}</p></div><div class="stage">${stage}</div></div>`;
  tunnel({ exo: .30, web: .42, atlas: .55 }[k]);
  shade.style.background = 'rgba(6,5,11,.12)';
};
const fact = (n, t) => `<li><b>${n}</b><span>${t}</span></li>`;
const pen = () => { const c = $('.stage canvas'), W0 = c.clientWidth, H0 = c.clientHeight; c.width = W0 * 2; c.height = H0 * 2; const g = c.getContext('2d'); return (f) => { g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W0, H0); f(g, W0, H0); }; };
const pulse = (t, k = 2) => $('.far i')?.style.setProperty('--x', (t / L * k % 1 * 108 - 8) + '%');

const scenes = {
  hole() {
    const c = [.50, .04], H = px(c);
    set.innerHTML = `${route(0)}<div class="abs" style="left:64px;top:36px"><h1>${[...page.querySelectorAll('#name span')].map((s) => `<span>${s.textContent}</span>`).join('')}</h1><p class="sh" style="max-width:23em;margin-top:18px;font-size:21px">${T('hero.lede')}</p></div>${thing('a', 'astro-fall', 330)}<div class="say">${T('hey.0')}</div>`;
    const d = doll('a', 'fall');
    layers = () => ({ L: [{ i: 0, p: 0, a: 1, c, zoom: 1 }], focus: c, tint: 0 });
    move = (t, f) => {
      const tug = Math.max(0, sin(t, 1, -1)) ** 10, x = H[0] - M * .34 + tug * 16, y = h * .665 + sin(t) * 11 - tug * 8;
      put($('#a'), x, y, sin(t, 1, .8) * .12); d.draw(t, { ...lights.hole, dir: [H[0] - x, H[1] - y], pow: .85 + .2 * sin(t, 2) }, 1 + tug * .8);
      const b = $('.say'); b.style.left = x + 26 + 'px'; b.style.top = y - 222 + 'px'; b.style.opacity = span(f, .08, .12) * (1 - span(f, .60, .64));
    };
  },
  fall() {
    const dial = (id) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><path d="M50 8v7M92 50h-7M50 92v-7M8 50h7"/><g id="${id}"><path class="hand" d="M50 56V18"/></g></svg>`;
    set.innerHTML = `${route(.35)}<div class="abs sh" style="left:64px;top:52px;width:600px"><h2>${T('fall.h')}</h2><p style="margin-top:16px">${T('fall.p').split('. ')[1]}</p></div><div class="clocks abs sh" style="left:64px;bottom:44px"><figure>${dial('mine')}<figcaption><span>${T('fall.mine')}</span><b>${T('fall.hour')}</b></figcaption></figure><figure>${dial('yours')}<figcaption><span>${T('fall.yours')}</span><b id="dil" style="width:290px"></b></figcaption></figure><p class="dist">${T('fall.dist')} <b id="rs"></b> ${T('fall.rs')}</p></div><div class="abs" id="dark" style="inset:0;background:#06050b"></div>`;
    shade.style.background = 'linear-gradient(90deg,rgba(6,5,11,.86) 16%,rgba(6,5,11,.6) 42%,transparent 66%),linear-gradient(0deg,rgba(6,5,11,.85),transparent 38%)';
    const P = (f) => .16 + .84 * clamp(f / .95) ** 1.5;
    layers = (t, f) => { const p = P(f), k = smooth((p - .25) * 1.5), c = [mix(.5, .32, k), mix(.06, .04, k)]; return { L: [{ i: 0, p, a: 1, c, zoom: 1 }], focus: c, tint: 0, vel: .3 * p, sharp: 1 }; };
    let turned = 0, was = 0;
    move = (t, f) => {
      // the same sum as on the site: a clock held still at r, seen from far away
      const dil = (q) => { const r = 1 + 16 * (1 - clamp(q)) ** 3.2 + .00018; return { r, k: 1 / Math.sqrt(1 - 1 / r) }; }, { r, k } = dil(f / .93), m = Math.round(k * 60), hh = Math.floor(m / 60);
      $('#dil').textContent = hh >= 24 ? say('time.dh', { d: Math.floor(hh / 24), h: hh % 24 }) : m % 60 ? say('time.hm', { h: hh, m: String(m % 60).padStart(2, '0') }) : say('time.h', { h: hh });
      $('#rs').textContent = num(r, r < 1.1 ? 4 : 1);
      turned = 0; for (let i = 0; i < 200; i++) turned += Math.min(dil(f * i / 200 / .93).k, 26) * t / 200 * 30;
      $('#mine').setAttribute('transform', `rotate(${t * 30} 50 50)`); $('#yours').setAttribute('transform', `rotate(${turned % 360} 50 50)`);
      $('#dark').style.opacity = 1 - span(f, 0, .05) * (1 - span(f, .95, .995));
    };
  },
  worm() {
    frame.style.setProperty('--c', 'var(--ice)');
    set.innerHTML = `${route(1)}${thing('lap', 'junk-laptop', 170)}${thing('mug', 'junk-mug', 116)}${thing('disc', 'junk-disc', 104)}${thing('sat', 'junk-sat', 150)}<div class="abs sh" style="left:64px;bottom:58px;width:640px"><h2>${T('work.h')}</h2><p style="margin-top:14px">${T('work.p').split('. ')[0]}.</p></div>${thing('a', 'astro-dive', 380)}`;
    const d = doll('a', 'dive'); left(.45); tunnel(.12, .055);
    move = (t) => {
      put($('#lap'), 180, 120 + sin(t) * 12, -.24 + sin(t, 1, 1) * .08); put($('#mug'), 476, 92 + sin(t, 1, 2) * 10, .3 + sin(t, 1, 3) * .14);
      put($('#disc'), 1010, 432 + sin(t, 1, 4) * 10, sin(t, 1, 5) * .16); put($('#sat'), 1062, 104 + sin(t, 1, .5) * 9, .17 + sin(t, 1, 2.4) * .07);
      const y = 262 + sin(t, 1, 1.4) * 14; put($('#a'), 856, y, sin(t) * .07); d.draw(t, { ...lights.worm, dir: [-256, 0], pow: .9 + .15 * sin(t, 2) }, 1);
    };
  },
  exo() {
    project('exo', T('exo.h'), false, `<ul class="facts">${fact(T('exo.n1'), T('exo.f1'))}${fact('74%', T('exo.f2'))}${fact(T('exo.n3'), T('exo.f3'))}</ul>`, `<canvas></canvas><p class="score"><b></b><span>${T('esi.of')}</span></p><div class="ctl"><p>${T('esi.r')}<b></b></p><div><i></i></div><p>${T('esi.s')}<b></b></p><div><i></i></div></div>`);
    const draw = pen(), paint = painters.esi(T('planet.2'));
    move = (t) => {
      pulse(t); const r = sin(t, 1, .5) * 62, s = sin(t, 2, 2) * 60, R = 10 ** (r / 100), E = 10 ** (s / 100);
      draw((g, a, b) => paint(g, a, b, t * W, R, E));
      $('.score b').textContent = num(1 - Math.sqrt(.5 * (((R - 1) / (R + 1)) ** 2 + ((E - 1) / (E + 1)) ** 2)), 2);
      [[r, R], [s, E]].forEach(([v, x], i) => { set.querySelectorAll('.ctl b')[i].textContent = say('esi.x', { x: num(x, 2) }); set.querySelectorAll('.ctl i')[i].style.left = 50 + v / 2 + '%'; });
    };
  },
  web() {
    project('web', 'Cosmic Web Explorer', true, `<ul class="facts">${fact(5, T('web.f1'))}${fact('18 / 33', T('web.f2'))}</ul>`, '<canvas></canvas>');
    const draw = pen(), paint = painters.web(); move = (t) => { pulse(t, 1); draw((g, a, b) => paint(g, a, b, t, .55 * sin(t))); };
  },
  atlas() {
    project('atlas', 'Cosmos Atlas', false, '', '<canvas></canvas><p class="line"></p>');
    const draw = pen(), paint = painters.atlas();
    move = (t, f) => {
      pulse(t, 3); const i = Math.floor(f * 8) % 8; let p; draw((g, a, b) => { p = paint(g, a, b, t, i); });
      $('.stage canvas').style.opacity = span(f, 0, .05) * (1 - span(f, .95, 1));        // true periods never line up again, so blink instead
      $('.line').textContent = p[0] < 1000 ? say('atlas.say', { n: T(`planet.${i}`), d: num(Math.round(p[0]), 0), a: num(p[1], 2) }) : say('atlas.sayY', { n: T(`planet.${i}`), y: num(p[0] / 365.25, 1), a: num(p[1], 2) });
    };
  },
  tools() {
    frame.style.setProperty('--c', 'var(--ice)');
    set.innerHTML = `<h2 class="abs sh" style="left:64px;top:34px;font-size:46px">${T('tools.h')}</h2><div class="abs" style="left:30px;right:30px;bottom:18px;background:rgba(9,8,20,.74);border-radius:10px">${far('d').replace('class="far"', 'class="far" style="border:0"')}</div>`;
    tunnel(.7, .05); left(.4); move = (t) => pulse(t, 4);
  },
  star() {
    frame.style.setProperty('--c', 'var(--pulse)');
    const body = code && T('stack.p').split('. ')[0] + '.', c = [.42, .02];
    set.innerHTML = `${route(2)}<div class="abs sh" style="left:64px;top:42px;width:600px"><h2 style="font-size:46px">${T('stack.h')}</h2><p style="margin-top:12px">${body}</p><div id="techs">${Object.keys(painters.USED).map((n) => `<span>${n}</span>`).join('')}</div><p id="used" style="min-height:3em;width:580px;font-size:21px"></p></div>${thing('a', 'astro-brace', 250)}`;
    const d = doll('a', 'brace'), names = Object.keys(painters.USED), H = px(c); left(.6);
    layers = () => ({ L: [{ i: 2, p: .35, a: 1, c, zoom: 1 }], focus: c, tint: 1 });
    move = (t, f) => {
      const i = Math.floor(f * names.length + 1e-6) % names.length; [...$('#techs').children].forEach((e, k) => e.classList.toggle('on', k === i));
      $('#used').textContent = say('tech.used', { t: names[i], list: new Intl.ListFormat('vi', { type: 'conjunction' }).format(painters.USED[names[i]].map((p) => (p === '*' ? T('tech.exo') : p))) });
      const y = 470 + sin(t, 2) * 10; put($('#a'), 1010, y, .05 + sin(t, 2, 1) * .08); d.draw(t, { ...lights.star, dir: [H[0] - 1010, H[1] - y], pow: 1 + .3 * sin(t, 3) }, 1.1);
    };
  },
  dice() {
    frame.style.setProperty('--c', '#c9b0ff'); const c = [.42, 0];
    set.innerHTML = `${route(3)}<div class="abs sh" style="left:64px;top:96px;width:560px"><h2>${T('dice.h')}</h2><p style="margin-top:16px">${T('dice.p')}</p><p id="got" style="margin-top:22px;color:var(--c);font-weight:600;min-height:4.5em"></p></div><div class="abs" id="dark" style="inset:0;background:#06050b"></div>`; left(.4);
    let turn = 0; const real = crypto.getRandomValues.bind(crypto); crypto.getRandomValues = (a) => (a instanceof Uint32Array && a.length === 4 ? (a.set([1, 2 ** 30, 2 ** 31, 2 ** 29]), a) : real(a));
    const IN = 3.3; let die;
    // played from the top for every frame, so that a frame depends on nothing but its time
    const upTo = (t) => { die = createDie(); const dt = 1 / 60; for (let i = 0, n = Math.round(t / dt); i <= n; i++) { if (i === Math.round(IN / dt)) die.throw(false, 2); die.step(dt, i * dt); } };
    layers = (t) => { upTo(t); const open = 1 - span(t, IN - .3, IN + .35), v = { ...die.view(0, .35), act: [1, open, 1, 0], hit: [die.hitAge, die.hitPow, 0], peek: 0, crack: [0, -1] }; return { L: [{ i: 5, p: .8, a: 1, c, zoom: 1, die: v }], focus: c, tint: 1, sharp: 1 }; };
    move = (t, f) => { $('#got').textContent = die.done ? T('dice.got').split('. ')[0].replace('{n}', 2).replace('{name}', T('f2.n')) + '.' : T('dice.wait'); $('#dark').style.opacity = 1 - span(f, 0, .05) * (1 - span(f, .95, .995)); };
  },
  bang() {
    frame.style.setProperty('--c', 'var(--rose)');
    set.innerHTML = `<div class="abs" id="flash" style="inset:0;background:radial-gradient(circle,#c8743a,#7a2f1c 75%)"></div>${route(4)}<p class="hush abs sh" style="bottom:96px">${T('bang.hush')}</p>${thing('a', 'astro-wonder', 360)}<div class="abs sh" id="words" style="left:560px;top:176px;width:540px"><h2>${T('bang.h')}</h2><p style="margin-top:16px">${T('bang.p')}</p></div><div class="abs" id="dark" style="inset:0;background:#06050b"></div>`;
    const d = doll('a', 'wonder'), B = (f) => { const k = [[0, .0], [.14, .115], [.36, .40], [.47, .655], [.60, .725], [.76, .93], [1, 1]]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) return mix(k[i - 1][1], k[i][1], (f - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return 1; };
    layers = (t, f) => {
      const b = B(f), k = smooth((b - .73) / .14), c = [mix(0, -.46, k), mix(0, .04, k)], word = smooth((b - .5) / .1) * (1 - smooth((b - .74) / .1));
      return { L: [{ i: 3, p: b < .3 ? b / .3 * .5 : .5 + clamp((b - .3) / .25) * .5, a: 1 - word * .62, c, zoom: 1 }], focus: c, tint: 0, sparks: { b, e: 0, c, zoom: 1 }, sharp: 1 };
    };
    move = (t, f) => {
      $('.hush').style.opacity = span(f, .02, .05) * (1 - span(f, .10, .13)); $('#words').style.opacity = span(f, .70, .77);
      const a = $('#a'), k = span(f, .66, .78); a.style.opacity = k; put(a, 290, 300 + sin(t, 2) * 9 + (1 - k) * 50, sin(t, 1) * .05, mix(.7, 1, k)); d.draw(t, { ...lights.bang, dir: [-.2, -1], pow: 1 }, 1);
      $('#dark').style.opacity = 1 - span(f, 0, .02) * (1 - span(f, .965, .997)); $('#flash').style.opacity = span(f, .12, .155) * (1 - span(f, .25, .38));   // a gentler flash than on the site: this one repeats
    };
  },
  ...Object.fromEntries([['repo', 'RepoGuide'], ['forge', 'GameForge'], ['desk', 'DevDesk']].map(([k, n], i) => [k, () => { frame.style.setProperty('--c', 'var(--ice)'); set.innerHTML = `<div class="tool"><h3>${n}</h3><p>${T(k + '.p')}</p><p class="go">${T('gh')}</p></div>`; tunnel(.62 + i * .09, .05); }])),
  ...Object.fromEntries([['fall', 'hero.fall'], ['work', 'hero.work'], ['stack', 'nav.stack'], ['bang', 'nav.bang']].map(([k, n], i) => ['btn-' + k, () => { frame.className = 'bare'; set.innerHTML = `<span class="btn ${i ? 'ghost' : ''}">${T(n)}</span>`; }])),
};
const bare = S.startsWith('btn-');
if (!bare) { frame.style.width = w + 'px'; frame.style.height = h + 'px'; }
await Promise.all(['900 100px Anybody', '800 50px Anybody', '400 20px BVN', '600 20px BVN'].map(async (f) => { if (!(await document.fonts.load(f, 'Nguyễn Hiếu')).length) throw Error('font missing ' + f); }));
scenes[S]();
await Promise.all([...set.querySelectorAll('img')].map((i) => i.decode())); await document.fonts.ready;
let space = null;
if (bare) { document.querySelector('#space').remove(); shade.remove(); }
else {
  space = createSpace(document.querySelector('#space')); space.resize(w, h, 1.5);
  if (S === 'bang') space.spell('Hiếu');
  const need = [...new Set((layers(0, 0)).L.map((l) => l.i))]; if (S === 'bang') need.push(19);
  for (;;) { if (space.ready() && need.map((i) => space.warm(i)).every(Boolean)) break; await new Promise((r) => setTimeout(r, 50)); }
}
while (dolls.some((e) => !e.classList.contains('puppet'))) await new Promise((r) => setTimeout(r, 30));
await new Promise((r) => setTimeout(r, 200));
window.at = (f) => {
  const t = f * L, s = layers(t, f);
  if (s) space.draw(s.L, { t, blend: s.sharp ? 0 : smooth((f - .7) / .3), m: [0, 0], mass: 0, wave: [0, 0, 99], gulp: 0, focus: s.focus || [0, 0], vel: s.vel || 0, warp: 0, tint: s.tint, seed: [0, 0], age: 0, sparks: s.sparks });
  move(t, f); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
};
window.ready = true;
