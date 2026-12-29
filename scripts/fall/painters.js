// The working models from the site (js/demos.js), drawn for a given moment instead of a running clock.
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

const PLANETS = [
  // days, AU, radius drawn, colour, shade
  [88, .39, 4, '#b9a894', '#6d5f55'], [224.7, .72, 7, '#efc27c', '#a5673a'], [365.25, 1, 7.5, '#4f9be8', '#1f4a94'], [687, 1.52, 5.5, '#e0683f', '#8a3020'],
  [4331, 5.2, 15, '#e3b48a', '#96603f'], [10747, 9.57, 12.5, '#ecd59a', '#9c7c48'], [30589, 19.17, 10, '#9fe3e6', '#4c93a4'], [59800, 30.18, 9.5, '#5b7df0', '#2a3a99'],
];
export const painters = {
USED: {
  TypeScript: ['Cosmic Web Explorer', 'Cosmos Atlas', 'RepoGuide', 'GameForge', 'DevDesk'],
  React: ['Cosmic Web Explorer', 'Cosmos Atlas', 'RepoGuide', 'GameForge', 'DevDesk'],
  'Three.js': ['Cosmic Web Explorer'],
  Vite: ['Cosmic Web Explorer', 'Cosmos Atlas', 'RepoGuide', 'GameForge', 'DevDesk'],
  'Node.js': ['RepoGuide', 'DevDesk'],
  Express: ['RepoGuide', 'DevDesk'],
  SQLite: ['DevDesk'],
  Zod: ['DevDesk'],
  Python: ['*'],
  pandas: ['*'],
  matplotlib: ['*'],
  Playwright: ['GameForge', 'DevDesk'],
  'GitHub Actions': ['Cosmic Web Explorer', 'Cosmos Atlas'],
},
esi(home) {
  const rnd = rng(71), land = Array.from({ length: 16 }, () => ({ lat: (rnd() - .5) * 2.2, lon: rnd() * TAU, s: .16 + rnd() * .3 }));
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = (a) => `rgb(${a})`;
  const pal = (k) => {
    // frozen, temperate, scorched
    const cold = [[188, 222, 240], [120, 160, 200]], mild = [[38, 104, 190], [92, 158, 96]], hot = [[150, 44, 26], [255, 150, 60]];
    return k < 0 ? [mix(mild[0], cold[0], -k), mix(mild[1], cold[1], -k)] : [mix(mild[0], hot[0], k), mix(mild[1], hot[1], k)];
  };
  return (g, w, h, spin0, R, S) => {
    const shown = R, heat = clamp(Math.log10(S) * 1.5, -1, 1), H = h - 150, cy = H * .56, base = Math.min(w * .1, H * .15), rad = base * Math.pow(shown, .5), x = w * .6, ex = w * .17, ey = H * .74;
    const [sea, earth] = pal(heat);
    // its star, closer when there is more light
    const glow = g.createRadialGradient(w, 0, 0, w, 0, w * (.35 + .25 * (heat + 1)));
    glow.addColorStop(0, `rgba(255,150,80,${.25 + .3 * (heat + 1)})`); glow.addColorStop(1, 'rgba(255,120,60,0)');
    g.fillStyle = glow; g.fillRect(0, 0, w, h);
    const ball = (cx, cy2, q, a, b, spin) => {
      g.save();
      g.beginPath(); g.arc(cx, cy2, q, 0, TAU); g.fillStyle = rgb(a); g.fill(); g.clip();
      g.fillStyle = rgb(b);
      for (const l of land) {
        const lon = l.lon + spin, z = Math.cos(lon) * Math.cos(l.lat);
        if (z < -.1) continue;
        g.beginPath();
        g.ellipse(cx + Math.sin(lon) * Math.cos(l.lat) * q, cy2 + Math.sin(l.lat) * q, Math.max(.1, l.s * q * Math.max(.1, Math.abs(Math.cos(lon)))), l.s * q * .7, .3, 0, TAU);
        g.fill();
      }
      g.fillStyle = 'rgba(3,4,18,.62)';
      g.beginPath(); g.arc(cx, cy2, q * 1.02, 0, TAU); g.arc(cx + q * .42, cy2 - q * .36, q * 1.06, 0, TAU, true); g.fill('evenodd');
      g.restore();
      g.lineWidth = 2.5; g.strokeStyle = '#04040d'; g.beginPath(); g.arc(cx, cy2, q, 0, TAU); g.stroke();
      g.lineWidth = 2; g.strokeStyle = 'rgba(255,225,195,.8)'; g.beginPath(); g.arc(cx, cy2, q - 1.5, -1.5, .1); g.stroke();
    };
    ball(x, cy, rad, sea, earth, spin0);
    ball(ex, ey, base, [38, 104, 190], [92, 158, 96], spin0);
    g.fillStyle = '#f6efe6'; g.font = '19px BVN'; g.textAlign = 'center';
    g.fillText(home, ex, ey + base + 28);
  };
},
web() {
  const rnd = rng(4242), N = 18, E = 33;
  const nodes = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i + .5) / N * 2, a = i * 2.39996, k = Math.sqrt(1 - y * y), r = .72 + rnd() * .5;
    return { x: Math.cos(a) * k * r, y: y * r * .85, z: Math.sin(a) * k * r, s: .7 + rnd() * .8, lit: 0, sx: 0, sy: 0, p: 1 };
  });
  const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  // a tree first, so that nothing is cut off, then the shortest links that are left
  const edges = [], linked = new Set([0]), has = new Set();
  const add = (i, j) => { edges.push({ i, j }); has.add(i < j ? i * 99 + j : j * 99 + i); };
  while (linked.size < N) {
    let best = [9, 0, 0];
    for (const i of linked) for (let j = 0; j < N; j++) if (!linked.has(j)) { const d = far(nodes[i], nodes[j]); if (d < best[0]) best = [d, i, j]; }
    add(best[1], best[2]); linked.add(best[2]);
  }
  const rest = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (!has.has(i * 99 + j)) rest.push([far(nodes[i], nodes[j]), i, j]);
  rest.sort((a, b) => a[0] - b[0]).slice(0, E - edges.length).forEach(([, i, j]) => add(i, j));
  // galaxies gather along the threads
  const dust = edges.flatMap((e) => Array.from({ length: 16 }, () => ({ e, k: rnd(), o: [rnd() - .5, rnd() - .5, rnd() - .5].map((q) => q * .13), s: .5 + rnd() * 1.1 })));
  const steps = Array(N).fill(Infinity), queue = [0], hot = -1, began = .3; steps[0] = 0;
  while (queue.length) { const a = queue.shift(); edges.forEach(({ i, j }) => { const b = i === a ? j : j === a ? i : -1; if (b >= 0 && steps[b] === Infinity) { steps[b] = steps[a] + 1; queue.push(b); } }); }
  return (g, w, h, tt, sway) => {
    const a = sway, c = Math.cos(a), s = Math.sin(a), k = Math.min(w, h) * .33;
    const put = (x, y, z) => { const X = x * c - z * s, Z = x * s + z * c, p = 2.6 / (2.6 + Z); return [w / 2 + X * k * p, h / 2 + y * k * p, p]; };
    nodes.forEach((n) => { [n.sx, n.sy, n.p] = put(n.x, n.y, n.z); });
    const front = steps ? false ? 99 : (tt - began) * 2.4 : -1;
    g.lineCap = 'round';
    for (const { i, j } of edges) {
      const A = nodes[i], B = nodes[j], near = (A.p + B.p) / 2;
      g.strokeStyle = `rgba(126,150,255,${clamp((near - .55) * .6, .1, .6)})`; g.lineWidth = 1.4 * near;
      g.beginPath(); g.moveTo(A.sx, A.sy); g.lineTo(B.sx, B.sy); g.stroke();
      if (front < 0) continue;
      const [P, Q, q] = steps[i] <= steps[j] ? [A, B, steps[i]] : [B, A, steps[j]], f = clamp(front - q);
      if (f <= 0) continue;
      g.strokeStyle = `rgba(143,220,255,${false ? .8 : clamp(1.6 - (front - q) * .22)})`; g.lineWidth = 3 * near;
      g.beginPath(); g.moveTo(P.sx, P.sy); g.lineTo(P.sx + (Q.sx - P.sx) * f, P.sy + (Q.sy - P.sy) * f); g.stroke();
    }
    g.fillStyle = '#c9d4ff';
    for (const d of dust) {
      const A = nodes[d.e.i], B = nodes[d.e.j], [x, y, p] = put(A.x + (B.x - A.x) * d.k + d.o[0], A.y + (B.y - A.y) * d.k + d.o[1], A.z + (B.z - A.z) * d.k + d.o[2]);
      g.globalAlpha = clamp(p - .45, .1, .8); g.fillRect(x, y, d.s * p * 1.5, d.s * p * 1.5);
    }
    g.globalAlpha = 1;
    [...nodes.keys()].sort((x, y) => nodes[x].p - nodes[y].p).forEach((i) => {
      const n = nodes[i], since = front - (steps ? steps[i] : 0), on = steps && since >= 0 ? (false ? 1 : clamp(1.6 - since * .2)) : 0;
      const r = (5 + n.s * 4) * n.p * (1 + on * .35) + (i === hot ? 3 : 0);
      g.beginPath(); g.arc(n.sx, n.sy, r + 2.5, 0, TAU); g.fillStyle = '#04040d'; g.fill();
      g.beginPath(); g.arc(n.sx, n.sy, r, 0, TAU); g.fillStyle = on > .15 || i === hot ? '#8fdcff' : '#7a6fe0'; g.fill();
      g.beginPath(); g.arc(n.sx - r * .25, n.sy - r * .28, r * .42, 0, TAU); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill();
    });
  };
},
atlas: () => (g, w, h, time, chosen) => {
    const top = h - 80, cx = w / 2, cy = top / 2 + 12, R = Math.min(w * .46, 330), flat = Math.min(.5, (top / 2 - 14) / R);
    const spots = PLANETS.map(([days, , r, a, b], i) => {
      const o = R * (.17 + .83 * (i + .35) / 7.35), ang = i * 2.1 + time * TAU / days * 26;        // 26 days a second
      return { i, o, r: r * clamp(w / 560, .72, 1), a, b, x: cx + Math.cos(ang) * o, y: cy + Math.sin(ang) * o * flat, ang };
    });
    spots.forEach((p) => { g.beginPath(); g.ellipse(cx, cy, p.o, p.o * flat, 0, 0, TAU); g.strokeStyle = p.i === chosen ? '#8fdcff' : 'rgba(200,205,255,.22)'; g.lineWidth = p.i === chosen ? 2.5 : 1.2; g.stroke(); });
    const glow = g.createRadialGradient(cx, cy, 2, cx, cy, R * .2);
    glow.addColorStop(0, 'rgba(255,190,110,.75)'); glow.addColorStop(1, 'rgba(255,140,60,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, R * .2, 0, TAU); g.fill();
    g.fillStyle = '#ffd9a0'; g.beginPath(); g.arc(cx, cy, R * .055, 0, TAU); g.fill();
    spots.sort((p, q) => p.y - q.y).forEach((p) => {
      if (p.i === 5) { g.strokeStyle = '#d8bd84'; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x, p.y, p.r * 1.9, p.r * .6, -.3, 0, TAU); g.stroke(); }
      g.beginPath(); g.arc(p.x, p.y, p.r + 1.8, 0, TAU); g.fillStyle = '#04040d'; g.fill();
      g.save(); g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fillStyle = p.b; g.fill(); g.clip();
      const d = Math.hypot(cx - p.x, cy - p.y) || 1;
      g.beginPath(); g.arc(p.x + (cx - p.x) / d * p.r * .45, p.y + (cy - p.y) / d * p.r * .45, p.r, 0, TAU); g.fillStyle = p.a; g.fill(); g.restore();
      if (p.i === 5) { g.strokeStyle = '#f3dfae'; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x, p.y, p.r * 1.9, p.r * .6, -.3, .1, Math.PI - .1); g.stroke(); }
      if (p.i === chosen) { g.strokeStyle = '#f6efe6'; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, p.r + 8, 0, TAU); g.stroke(); }
    });
    return PLANETS[chosen];
},
};
