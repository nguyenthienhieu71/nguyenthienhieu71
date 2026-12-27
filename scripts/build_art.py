from pathlib import Path
from xml.sax.saxutils import escape
import random, math
P=Path(__file__).resolve().parents[1]/'assets'
P.mkdir(exist_ok=True)
random.seed(71)
FONT='Verdana,Arial,sans-serif'
MONO='monospace'
def svg(w,h,body,defs='',title='Galactic profile artwork'):
 return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img"><title>{escape(title)}</title><defs>{defs}</defs>{body}</svg>'
def save(name,w,h,b,d='',title='Galactic profile artwork'):
 (P/name).write_text(svg(w,h,b,d,title),encoding='utf-8')
def starfield(w,h,n=180,move=False):
 a=[]
 for i in range(n):
  x=random.randrange(w);y=random.randrange(h);r=random.choice([.5,.8,1,1.5,2.1]);o=random.uniform(.18,.88)
  anim=f'<animate attributeName="opacity" values="{o:.2f};.15;{o:.2f}" dur="{random.randrange(3,9)}s" begin="-{random.randrange(1,7)}s" repeatCount="indefinite"/>' if move and i%11==0 else ''
  a.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{random.choice(["#fff1ff","#b0c9ff","#f4a7f2"])}" opacity="{o:.2f}">{anim}</circle>')
 return ''.join(a)
def flare(x,y,s,c='#e7d5ff'):
 return f'<path d="M{x-s} {y} Q{x-2} {y-2} {x} {y-s} Q{x+2} {y-2} {x+s} {y} Q{x+2} {y+2} {x} {y+s} Q{x-2} {y+2} {x-s} {y}Z" fill="{c}"/>'
defs='''<linearGradient id="bg" x2="1" y2="1"><stop stop-color="#090a20"/><stop offset=".52" stop-color="#22234d"/><stop offset="1" stop-color="#100c28"/></linearGradient>
<linearGradient id="accent"><stop stop-color="#81e7fe"/><stop offset=".5" stop-color="#ba91ff"/><stop offset="1" stop-color="#f7a0de"/></linearGradient>
<radialGradient id="cloud"><stop stop-color="#ad66ed" stop-opacity=".65"/><stop offset=".45" stop-color="#744ee0" stop-opacity=".38"/><stop offset="1" stop-color="#40358a" stop-opacity="0"/></radialGradient>
<radialGradient id="mist"><stop stop-color="#61c4f4" stop-opacity=".46"/><stop offset="1" stop-color="#1269b2" stop-opacity="0"/></radialGradient>
<radialGradient id="planet" cx=".25" cy=".20"><stop stop-color="#e4dcff"/><stop offset=".38" stop-color="#af8cf0"/><stop offset=".72" stop-color="#563e9b"/><stop offset="1" stop-color="#191b44"/></radialGradient>
<linearGradient id="suit" x2=".9" y2="1"><stop stop-color="#faf3ff"/><stop offset=".5" stop-color="#b8c5ea"/><stop offset="1" stop-color="#626dba"/></linearGradient>
<linearGradient id="visor" x2=".8" y2="1"><stop stop-color="#1a2350"/><stop offset=".4" stop-color="#533e94"/><stop offset=".7" stop-color="#943e95"/><stop offset="1" stop-color="#2a204e"/></linearGradient>
<linearGradient id="horizon" x2=".1" y2="1"><stop stop-color="#554179"/><stop offset=".65" stop-color="#151d43"/><stop offset="1" stop-color="#090c25"/></linearGradient>
<filter id="blur"><feGaussianBlur stdDeviation="13"/></filter>
<clipPath id="frame"><rect width="1000" height="334" rx="17"/></clipPath>'''
def astronaut(x,y,scale=1,rot=0):
 return f'''<g transform="translate({x} {y}) rotate({rot}) scale({scale})" stroke="#323663" stroke-width="3" stroke-linejoin="round">
 <rect x="-42" y="-16" width="57" height="117" rx="13" fill="#5b6ca9"/><rect x="-48" y="2" width="10" height="68" rx="3" fill="#b6b8e5"/>
 <path d="M-10 65 L-24 119 -46 149 Q-49 159 -36 165 L-8 165 20 130 32 88Z" fill="url(#suit)"/>
 <path d="M20 77 L33 130 65 155 Q75 164 68 176 L42 176 8 149 -1 99Z" fill="url(#suit)"/>
 <path d="M-43 146 L-53 162 -47 172 -11 172 -8 161 -23 153Z" fill="#797eae"/>
 <path d="M42 162 L42 177 76 183 88 173 69 165Z" fill="#797eae"/>
 <path d="M-23 -30 Q-34 -3 -24 61 Q-1 91 39 86 L51 34 39 -23Z" fill="url(#suit)"/>
 <path d="M-21 -12 Q-37 -9 -48 8 L-79 37 -66 55 -34 36 -12 14Z" fill="url(#suit)"/>
 <path d="M-76 35 Q-96 32 -96 43 L-88 58 -69 58 -62 48Z" fill="#969bc9"/>
 <path d="M39 -18 Q58 -12 72 15 L83 35 70 51 51 27 29 5Z" fill="url(#suit)"/>
 <path d="M70 35 L80 24 96 34 101 47 89 56 73 51Z" fill="#aeb2da"/>
 <rect x="-7" y="6" width="38" height="28" rx="5" fill="#343c76"/>
 <rect x="-1" y="12" width="25" height="8" rx="2" fill="#81e7fe"/><circle cx="0" cy="26" r="3" fill="#f7a0de"/><circle cx="9" cy="26" r="3" fill="#bba8ff"/>
 <path d="M-22 56 Q12 66 44 57 M-20 66 Q12 76 41 67" fill="none" stroke="#757fa8"/>
 <ellipse cx="10" cy="-48" rx="43" ry="47" fill="url(#suit)"/>
 <ellipse cx="16" cy="-49" rx="35" ry="36" fill="url(#visor)"/>
 <path d="M-5 -66 Q13 -83 34 -67" fill="none" stroke="#e3b9ff" stroke-width="5" opacity=".85"/>
 <path d="M-11 -40 Q10 -21 38 -42" fill="none" stroke="#a5d5ff" opacity=".55"/>
 <circle cx="-30" cy="-50" r="11" fill="#a7b3e0"/><circle cx="-30" cy="-50" r="5" fill="#7580b5"/>
 <path d="M-12 87 L-18 106 M37 94 L42 110 M-20 122 L3 132 M37 130 L52 144" fill="none" stroke="#7a83ba"/>
 </g>'''
def planet(x,y,r):
 return f'''<g><ellipse cx="{x}" cy="{y}" rx="{r*1.62}" ry="{r*.42}" transform="rotate(-23 {x} {y})" fill="none" stroke="url(#accent)" stroke-width="{r*.13}" opacity=".75"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#planet)"/><path d="M{x-r*.95} {y-r*.14} Q{x} {y-r*.75} {x+r*.88} {y-r*.22}" fill="none" stroke="#dfc4ff" stroke-width="{r*.13}" opacity=".28"/><path d="M{x-r*.83} {y+r*.34} Q{x} {y-r*.16} {x+r*.92} {y+r*.21}" fill="none" stroke="#8c8ee7" stroke-width="{r*.23}" opacity=".38"/><path d="M{x-r*1.62} {y} A{r*1.62} {r*.42} 0 0 0 {x+r*1.62} {y}" transform="rotate(-23 {x} {y})" fill="none" stroke="url(#accent)" stroke-width="{r*.12}" opacity=".86"/></g>'''
hero=f'''<g clip-path="url(#frame)"><rect width="1000" height="334" fill="url(#bg)"/><ellipse cx="736" cy="126" rx="490" ry="245" fill="url(#cloud)"/><ellipse cx="570" cy="290" rx="480" ry="169" fill="url(#mist)"/>{starfield(1000,334,340,True)}
<g opacity=".55" transform="rotate(-22 700 175)"><ellipse cx="700" cy="175" rx="320" ry="83" fill="none" stroke="#b09eff" stroke-width="1.2" stroke-dasharray="3 7"/><ellipse cx="700" cy="175" rx="355" ry="109" fill="none" stroke="#a7d8ff" stroke-width="1"/></g>
<path d="M418 334 Q589 85 1000 35 L1000 125 Q683 132 520 334Z" fill="#a870ec" opacity=".18"/>
<path d="M448 334 Q623 115 1000 45" fill="none" stroke="url(#accent)" stroke-width="5" opacity=".7"/>
{planet(786,129,96)}
<g><path d="M590 58 L650 15" stroke="#e6ddff" stroke-width="2" opacity=".7"/>{flare(590,58,4)}<animateTransform attributeName="transform" type="translate" values="-160 -72; 310 160; 310 160" keyTimes="0;.55;1" dur="8s" repeatCount="indefinite"/></g>
<g transform="translate(619 142)">{astronaut(0,0,.66,-20)}<animateTransform attributeName="transform" additive="sum" type="translate" values="0 0;0 -9;0 0" dur="5s" repeatCount="indefinite"/></g>
<path d="M0 325 Q170 300 335 334 L0 334Z" fill="#7264ad" opacity=".32"/><path d="M690 334 L755 293 795 310 837 277 878 305 942 259 1000 275 V334Z" fill="#17142f"/>
<path d="M758 334 L828 298 867 320 938 282 1000 299 V334Z" fill="#0b112a"/>{flare(525,50,7)}{flare(902,231,8)}
<g font-family="{FONT}"><text x="47" y="62" font-size="13" letter-spacing="4" fill="#b3b8e9">SOFTWARE · SPACE · CURIOSITY</text><text x="43" y="126" font-size="57" font-weight="bold" fill="#f8f0ff">Thiện Hiếu</text><text x="46" y="166" font-size="24" letter-spacing="1" fill="url(#accent)">EXPLORING THE UNKNOWN</text><path d="M48 190 H412" stroke="#9ea4e5" opacity=".7"/><text x="48" y="220" font-size="15" fill="#dcd6f8">Curiosity is my gravity.</text><text x="48" y="244" font-size="15" fill="#dcd6f8">Code is how I explore.</text><text x="48" y="292" font-family="{MONO}" font-size="12" fill="#9ba7d5">@nguyenthienhieu71</text></g></g><rect x=".75" y=".75" width="998.5" height="332.5" rx="17" fill="none" stroke="url(#accent)" stroke-opacity=".7" stroke-width="1.5"/>'''
save('galaxy-banner.svg',1000,334,hero,defs,'Thiện Hiếu — Exploring the unknown')
# Typing line, with masks expanding and contracting; fallback shows complete phrase.
phrases=['Building interactive software','Exploring worlds through code','Always curious. Always learning.']
b='<g font-family="monospace" font-weight="bold" font-size="19" text-anchor="middle" fill="#9078e8">'
for i,t in enumerate(phrases):
 b+=f'<text x="500" y="28" opacity="{1 if i==0 else 0}">{t}<animate attributeName="opacity" values="{["1;1;0;0;1","0;0;1;0;0","0;0;0;1;0"][i]}" keyTimes="0;.30;.34;.67;1" dur="12s" repeatCount="indefinite" calcMode="discrete"/></text>'
b+='</g>'
save('signal.svg',1000,40,b,title='Animated profile tagline')
# Main illustration: original astronaut among luminous arches, a second world.
scene=f'''<rect x="0" y="0" width="1000" height="430" rx="18" fill="url(#bg)"/><ellipse cx="480" cy="148" rx="490" ry="265" fill="url(#cloud)"/><ellipse cx="850" cy="218" rx="320" ry="220" fill="url(#mist)"/>{starfield(1000,430,310,True)}
<ellipse cx="515" cy="197" rx="263" ry="164" transform="rotate(-22 515 197)" fill="none" stroke="#cf9fff" stroke-width="1.5" stroke-dasharray="2 9"/><ellipse cx="515" cy="197" rx="300" ry="194" transform="rotate(-22 515 197)" fill="none" stroke="#a7daff" opacity=".65"/>
<circle cx="522" cy="158" r="122" fill="#caa5ff" opacity=".28" filter="url(#blur)"/><circle cx="522" cy="158" r="113" fill="url(#planet)"/>
<path d="M410 151 Q515 70 632 140 M424 195 Q545 110 621 183" stroke="#e9ccff" opacity=".24" stroke-width="13" fill="none"/>
<path d="M0 305 L80 275 158 312 235 242 324 306 420 280 530 315 640 269 735 304 842 223 925 265 1000 226 V430 H0Z" fill="#2d315c"/>
<path d="M0 369 L109 315 191 353 291 290 375 356 511 314 611 366 739 318 830 361 930 305 1000 345 V430 H0Z" fill="url(#horizon)"/>
<path d="M0 405 Q275 350 500 405 T1000 391 V430 H0Z" fill="#10142f"/>
<g transform="translate(290 238)">{astronaut(0,0,.85,12)}<animateTransform attributeName="transform" additive="sum" type="translate" values="0 0;0 -7;0 0" dur="6s" repeatCount="indefinite"/></g>
<g stroke="#acc7e8" stroke-width="4" fill="#28345e"><path d="M765 365 L793 261 823 365Z"/><rect x="755" y="354" width="80" height="43" rx="6"/><path d="M799 260 L799 223"/><path d="M799 260 Q731 226 759 185 Q816 202 849 244 Q830 276 799 260Z" fill="#a5a9de"/><path d="M799 260 L786 225" stroke="#18223f"/><rect x="765" y="366" width="23" height="13" rx="2" fill="#81e7fe"/></g>
<g fill="none" stroke="#83dfff" opacity=".55"><ellipse cx="795" cy="230" rx="35" ry="12" transform="rotate(37 795 230)"/><ellipse cx="795" cy="230" rx="56" ry="19" transform="rotate(37 795 230)"><animate attributeName="opacity" values=".1;.9;.1" dur="3s" repeatCount="indefinite"/></ellipse></g>
{flare(154,78,7)}{flare(712,63,9)}{flare(899,133,5)}<text x="970" y="418" text-anchor="end" font-family="{MONO}" font-size="13" fill="#bfc7f0" letter-spacing="2">THE UNIVERSE IS STILL UNFOLDING.</text>'''
save('explorer.svg',1000,430,scene,defs,'An explorer and a satellite under an alien sky')
# Gradient divider
save('divider.svg',1000,18,'<path d="M18 9H463 L490 5 480 9 490 13 463 9 M982 9H537 L510 5 520 9 510 13 537 9" fill="none" stroke="url(#accent)" stroke-width="2"/><path d="M500 1 L508 9 500 17 492 9Z" fill="url(#accent)"/>',defs)
# independently clickable buttons
for name,label,symbol in [('repositories','Repositories','⌘'),('stars','Starred','✦'),('activity','Activity','↗')]:
 save('link-'+name+'.svg',200,48,f'<rect x="1" y="1" width="198" height="46" rx="13" fill="#17152f" stroke="url(#accent)" stroke-width="1.5"/><text x="23" y="31" font-family="Arial" font-size="21" font-weight="bold" fill="#b3a6ff">{symbol}</text><text x="112" y="29" text-anchor="middle" font-family="monospace" font-size="15" font-weight="bold" fill="#f1e8ff">{label}</text>',defs)
# Project hero cards each illustrated with original data-free graphics.
cards=[
 ('cosmos','Cosmos Atlas','Interactive solar system explorer.','Compare planets, discover missions and test your knowledge.',['PLANET EXPLORER','MISSIONS','QUIZZES'],['TypeScript','Interactive UI'],'cosmos-atlas'),
 ('repo','RepoGuide','Explore unfamiliar codebases with confidence.','Navigate files, analyze imports and find source-linked context.',['FILE NAVIGATION','IMPORT ANALYSIS','SEARCH'],['TypeScript','Developer tooling'],'repoguide'),
 ('game','GameForge','A workspace for indie game developers.','A React and TypeScript workspace for game development.',['WORKSPACE','GAME DEV','PLANNING'],['React','TypeScript'],'gameforge')
]
for key,name,sub,desc,features,tags,repo in cards:
 art=''
 if key=='cosmos':
  art=f'{planet(810,114,65)}<circle cx="697" cy="70" r="12" fill="#f9c480"/><circle cx="922" cy="190" r="22" fill="#83b7e0"/><ellipse cx="810" cy="114" rx="152" ry="65" fill="none" stroke="#c5bbff" stroke-dasharray="4 6" transform="rotate(-20 810 114)"/>'
 elif key=='repo':
  nodes=[(680,130),(762,58),(762,130),(762,201),(890,78),(890,183)]
  for j,k in [(0,1),(0,2),(0,3),(1,4),(2,4),(2,5),(3,5)]:
   x,y=nodes[j];a,z=nodes[k];art+=f'<path d="M{x} {y} C{x+45} {y} {a-45} {z} {a} {z}" stroke="url(#accent)" stroke-width="2" fill="none" opacity=".8"/>'
  for j,(x,y) in enumerate(nodes):
   art+=f'<rect x="{x-25}" y="{y-15}" width="50" height="30" rx="7" fill="#232c50" stroke="#b69dff"/><text x="{x}" y="{y+4}" fill="#e4daff" text-anchor="middle" font-size="10" font-family="monospace">{["ROOT","UI","CORE","API","DATA","UTIL"][j]}</text>'
 else:
  art='<g transform="translate(680 55)"><rect width="246" height="143" rx="10" fill="#142040" stroke="#ba9fff"/><rect x="10" y="10" width="226" height="102" rx="4" fill="#27284d"/><path d="M10 112 L65 62 97 87 149 32 210 112Z" fill="#7465b0"/><circle cx="190" cy="32" r="16" fill="#fed4e8"/><rect x="25" y="122" width="80" height="7" rx="3" fill="#8be2eb"/><rect x="120" y="122" width="100" height="7" rx="3" fill="#9b7cdd"/><path d="M103 142 L93 164 H153 L143 142" fill="#473e81"/><rect x="77" y="162" width="93" height="7" rx="3" fill="#9e8bec"/></g>'
 b=f'<rect x="1" y="1" width="998" height="260" rx="15" fill="url(#bg)" stroke="url(#accent)" stroke-width="1.5"/><ellipse cx="807" cy="145" rx="176" ry="124" fill="url(#cloud)"/>{art}<g font-family="{FONT}"><text x="28" y="48" fill="#f3ebff" font-size="31" font-weight="bold">{name}</text><text x="29" y="78" fill="#e4d9ff" font-size="16">{sub}</text><text x="29" y="101" fill="#b8b8d8" font-size="13">{desc}</text><text x="29" y="130" fill="#a9a8d4" font-size="11" font-family="monospace">↗ github.com/nguyenthienhieu71/{repo}</text>'
 for i,f in enumerate(features):
  x=29+i*178;b+=f'<text x="{x}" y="171" fill="{["#89e8f4","#c2a2ff","#f0a6dc"][i]}" font-family="monospace" font-size="13" font-weight="bold">{f}</text>'
 x=29
 for tag in tags:
  w=16+len(tag)*8;b+=f'<rect x="{x}" y="202" width="{w}" height="28" rx="9" fill="#242949" stroke="#514e78"/><text x="{x+w/2}" y="221" text-anchor="middle" font-family="monospace" font-size="12" fill="#ede5ff">{tag}</text>';x+=w+8
 b+='</g>'
 save('project-'+key+'.svg',1000,262,b,defs,name)
# stack with simple branded glyphs for confirmed public tech. Proper groups.
stack=[('LANGUAGES',[('TS','TypeScript','#3178c6','#fff'),('JS','JavaScript','#f4db51','#191823'),('CSS','CSS','#a259dc','#fff')]),('FRONTEND',[('react','React','#1a283a','#70dbf5')]),('WORKFLOW',[('git','Git','#ef634b','#fff'),('github','GitHub','#242b44','#fff')])]
b='<rect width="1000" height="230" rx="15" fill="#151730" stroke="#504b7a"/>'
for i,(cat,items) in enumerate(stack):
 y=20+i*70;b+=f'<text x="25" y="{y+33}" font-family="monospace" font-weight="bold" fill="#b7a8f3" font-size="15">{cat}</text>'
 for j,(glyph,label,bg,fg) in enumerate(items):
  x=210+j*202;b+=f'<rect x="{x}" y="{y}" width="52" height="52" rx="10" fill="{bg}"/>'
  if glyph=='react':
   for ang in [0,60,120]: b+=f'<ellipse cx="{x+26}" cy="{y+26}" rx="17" ry="6.5" fill="none" stroke="{fg}" stroke-width="2" transform="rotate({ang} {x+26} {y+26})"/>'
   b+=f'<circle cx="{x+26}" cy="{y+26}" r="3" fill="{fg}"/>'
  elif glyph=='git':
   b+=f'<path d="M{x+26} {y+10} L{x+42} {y+26} {x+26} {y+42} {x+10} {y+26}Z" fill="white"/><path d="M{x+22} {y+18} L{x+31} {y+27} M{x+22} {y+18} V{y+35}" stroke="{bg}" stroke-width="2"/><circle cx="{x+22}" cy="{y+18}" r="3" fill="{bg}"/><circle cx="{x+22}" cy="{y+35}" r="3" fill="{bg}"/><circle cx="{x+31}" cy="{y+27}" r="3" fill="{bg}"/>'
  elif glyph=='github':
   b+=f'<text x="{x+26}" y="{y+34}" text-anchor="middle" fill="{fg}" font-weight="bold" font-size="19" font-family="monospace">GH</text>'
  else:b+=f'<text x="{x+26}" y="{y+35}" text-anchor="middle" fill="{fg}" font-weight="bold" font-size="21" font-family="Arial">{glyph}</text>'
  b+=f'<text x="{x+62}" y="{y+31}" font-family="{FONT}" font-size="13" fill="#eee9ff">{label}</text>'
save('toolkit.svg',1000,230,b,defs,'Technology stack')
save('footer.svg',1000,80,'<path d="M0 43 Q230 3 480 35 T1000 24 V80 H0Z" fill="url(#accent)" opacity=".53"/><path d="M0 34 Q250 64 500 41 T1000 38 V80 H0Z" fill="url(#accent)" opacity=".85"/><text x="500" y="65" text-anchor="middle" fill="#1d2043" font-family="monospace" font-size="13" font-weight="bold">KEEP EXPLORING ✦</text>',defs)
