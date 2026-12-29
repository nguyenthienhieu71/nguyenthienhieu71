"""Draw the small SVG pieces (nav buttons, tagline, divider) in the portfolio's colours and type."""
import base64
from pathlib import Path
R=Path(__file__).resolve().parents[1];A=R/'assets'
FONT='<style>@font-face{font-family:BVN;src:url(data:font/woff2;base64,'+base64.b64encode((R/'scripts/fonts/bevn-600-latin.woff2').read_bytes()).decode()+')}text{font:600 17px BVN,Verdana,sans-serif;text-anchor:middle}</style>'
def svg(name,w,h,title,body):(A/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img"><title>{title}</title>{body}</svg>',encoding='utf-8')
for i,(name,label) in enumerate((('repositories','Repositories'),('stars','Starred'),('activity','Activity'))):
    box,ink=('#ff8a3d" stroke="#ff8a3d','#140a08') if i==0 else ('#06050b" stroke="#a39d9b','#f6efe6')
    svg(f'link-{name}.svg',200,48,label,FONT+f'<rect x="1" y="1" width="198" height="46" rx="5" fill="{box}" stroke-width="2"/><text x="100" y="30" fill="{ink}">{label}</text>')
lines=['Building interactive software','Exploring worlds through code','Always curious. Always learning.']
svg('signal.svg',1000,40,'Animated profile tagline',FONT+'<style>text{font-size:20px;fill:#ff8a3d;opacity:0;animation:t 12s infinite}@keyframes t{0%,30%{opacity:1}33%,97%{opacity:0}}@media(prefers-reduced-motion:reduce){text{animation:none}text:first-of-type{opacity:1}}</style>'
    +''.join(f'<text x="500" y="27" style="animation-delay:{4*i-12}s">{t}</text>' for i,t in enumerate(lines)))
svg('divider.svg',1000,28,'','<defs><linearGradient id="l"><stop stop-color="#ff8a3d" stop-opacity="0"/><stop offset=".5" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></linearGradient></defs><rect x="60" y="13.2" width="880" height="1.6" fill="url(#l)"/><circle cx="500" cy="14" r="5" fill="#ff8a3d"/>')
