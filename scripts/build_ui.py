"""Draw the small animated SVG pieces: nav buttons and divider."""
from pathlib import Path
MONO="ui-monospace,'JetBrains Mono',Consolas,monospace"
A=Path(__file__).resolve().parents[1]/'assets'
AC='<linearGradient id="ac"><stop stop-color="#80eaff"/><stop offset=".5" stop-color="#bd91ff"/><stop offset="1" stop-color="#ef9ddd"/></linearGradient>'
for n,ic,lab,k in(('repositories','⌘','Repositories',0),('stars','✦','Starred',1),('activity','↗','Activity',2)):
    b='<rect x="2" y="2" width="196" height="44" rx="13" pathLength="100"'
    (A/f'link-{n}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="48" viewBox="0 0 200 48" role="img"><title>{lab}</title><defs>{AC}<filter id="g" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>'
     f'<style>.r{{animation:r 4s linear infinite;animation-delay:-{k*1.3}s}}@keyframes r{{to{{stroke-dashoffset:-100}}}}.i{{animation:i 3s ease-in-out infinite;transform-origin:32px 24px}}@keyframes i{{50%{{transform:scale(1.18) rotate(8deg)}}}}@media(prefers-reduced-motion:reduce){{.r,.i{{animation:none}}}}</style>'
     f'{b} fill="#17152f" stroke="url(#ac)" stroke-opacity=".55" stroke-width="1.5"/>{b} class="r" fill="none" stroke="#bff4ff" stroke-width="4" stroke-dasharray="14 86" stroke-linecap="round" filter="url(#g)"/>{b} class="r" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="14 86" stroke-linecap="round"/>'
     f'<text class="i" x="32" y="31" text-anchor="middle" font-family="Arial" font-size="21" font-weight="bold" fill="#b3a6ff">{ic}</text><text x="112" y="29" text-anchor="middle" font-family="{MONO}" font-size="15" font-weight="bold" fill="#f1e8ff">{lab}</text></svg>',encoding='utf-8')
(A/'divider.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="44" viewBox="0 0 1000 44" role="presentation"><defs>{AC}<linearGradient id="t"><stop stop-color="#bd91ff" stop-opacity="0"/><stop offset="1" stop-color="#a9f0ff"/></linearGradient><path id="p" d="M10 24C180 -6 330 50 500 22S820 0 990 24"/></defs>'
 '<use href="#p" fill="none" stroke="url(#ac)" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>'
 +''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' for x,y,r,c in((110,13,4,'#80eaff'),(300,24,6,'#9f8cff'),(700,14,5,'#d08cf0'),(900,15,4,'#ef9ddd')))
 +'<g><path d="M-120 0H0" stroke="url(#t)" stroke-width="3" stroke-linecap="round"/><path d="M-120 -.01L0 .01" stroke="#a9f0ff" stroke-opacity=".5" stroke-width="1.6"/><circle r="9" fill="#a9f0ff" opacity=".3"/><circle r="4" fill="#fff"/><animateMotion dur="6s" repeatCount="indefinite" rotate="auto"><mpath href="#p"/></animateMotion></g></svg>',encoding='utf-8')
