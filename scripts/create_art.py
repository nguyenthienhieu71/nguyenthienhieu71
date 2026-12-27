from pathlib import Path
import random, math
from xml.sax.saxutils import escape
ROOT = Path(__file__).resolve().parents[1]
random.seed(71)
def stars(w,h,n):
    out=[]
    for i in range(n):
        x=random.uniform(3,w-3); y=random.uniform(3,h-3)
        r=random.choices([.6,1,1.5,2.1],[45,35,15,5])[0]
        c=random.choice(['#e9ddff','#b7d9ff','#b6a2ff','#ffffff'])
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{c}" opacity="{random.uniform(.22,.9):.2f}"/>')
    return ''.join(out)
def sparkle(x,y,r=8):
    return f'<path d="M{x-r} {y} Q{x} {y-2} {x} {y-r} Q{x+2} {y} {x+r} {y} Q{x} {y+2} {x} {y+r} Q{x-2} {y} {x-r} {y}Z" fill="#e6d6ff" opacity=".9"/>'
banner=f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="340" viewBox="0 0 960 340" role="img" aria-labelledby="title desc">
<title id="title">Nguyễn Thiện Hiếu | Galaxy Aesthetic</title><desc id="desc">Dreamy purple and blue galaxy with a ringed planet and stars.</desc>
<defs>
 <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#090d24"/><stop offset=".52" stop-color="#191638"/><stop offset="1" stop-color="#0a1029"/></linearGradient>
 <radialGradient id="neb"><stop stop-color="#9d5cff" stop-opacity=".62"/><stop offset=".45" stop-color="#7444c5" stop-opacity=".35"/><stop offset="1" stop-color="#342251" stop-opacity="0"/></radialGradient>
 <radialGradient id="blue"><stop stop-color="#3b8ed8" stop-opacity=".48"/><stop offset="1" stop-color="#385caa" stop-opacity="0"/></radialGradient>
 <radialGradient id="planet" cx=".31" cy=".25" r=".78"><stop stop-color="#f4d9ff"/><stop offset=".25" stop-color="#bdb0ff"/><stop offset=".53" stop-color="#7966ce"/><stop offset=".78" stop-color="#322b78"/><stop offset="1" stop-color="#181c48"/></radialGradient>
 <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c4d9ff" stop-opacity=".12"/><stop offset=".4" stop-color="#e9caff" stop-opacity=".92"/><stop offset=".8" stop-color="#a68aff" stop-opacity=".64"/><stop offset="1" stop-color="#71bbff" stop-opacity=".18"/></linearGradient>
 <clipPath id="edge"><rect width="960" height="340" rx="20"/></clipPath>
 <clipPath id="disc"><circle cx="745" cy="165" r="92"/></clipPath>
 <filter id="glow"><feGaussianBlur stdDeviation="13"/></filter>
 <filter id="soft"><feGaussianBlur stdDeviation="22"/></filter>
</defs>
<g clip-path="url(#edge)">
<rect width="960" height="340" fill="url(#bg)"/>
<ellipse cx="725" cy="165" rx="345" ry="210" fill="url(#neb)" transform="rotate(-22 725 165)"/>
<ellipse cx="565" cy="302" rx="420" ry="118" fill="url(#blue)" transform="rotate(-18 565 302)"/>
<ellipse cx="261" cy="40" rx="270" ry="135" fill="url(#neb)" opacity=".48"/>
<path d="M-40 310 C190 290 210 89 390 146 S670 312 1010 44" fill="none" stroke="#a593ff" opacity=".13" stroke-width="35" filter="url(#soft)"/>
{stars(960,340,235)}
{sparkle(529,65,8)}{sparkle(885,60,9)}{sparkle(614,251,7)}{sparkle(898,279,6)}{sparkle(88,56,5)}
<g opacity=".42" fill="none" stroke="#b9a7ff" stroke-width=".7">
 <ellipse cx="745" cy="165" rx="180" ry="127" transform="rotate(-24 745 165)" stroke-dasharray="2 6"/>
 <ellipse cx="745" cy="165" rx="209" ry="151" transform="rotate(-24 745 165)" stroke-dasharray="1 9"/>
</g>
<circle cx="745" cy="165" r="101" fill="#a083ff" opacity=".32" filter="url(#glow)"/>
<g transform="rotate(-21 745 165)" fill="none">
 <ellipse cx="745" cy="165" rx="150" ry="46" stroke="url(#ring)" stroke-width="16"/>
 <ellipse cx="745" cy="165" rx="165" ry="52" stroke="#c2aaff" stroke-opacity=".55" stroke-width="1.3"/>
 <ellipse cx="745" cy="165" rx="137" ry="40" stroke="#bba8ff" stroke-opacity=".55" stroke-width="1.5"/>
</g>
<circle cx="745" cy="165" r="92" fill="url(#planet)"/>
<g clip-path="url(#disc)" fill="none" stroke-linecap="round">
 <path d="M642 130 Q728 94 847 137" stroke="#eac9ff" stroke-width="16" opacity=".17"/>
 <path d="M630 158 Q726 122 850 172" stroke="#e4d7ff" stroke-width="7" opacity=".22"/>
 <path d="M640 205 Q725 167 855 210" stroke="#a291f8" stroke-width="23" opacity=".24"/>
 <path d="M653 235 Q730 209 843 241" stroke="#d1b7ff" stroke-width="6" opacity=".16"/>
</g>
<circle cx="745" cy="165" r="91.5" fill="none" stroke="#decaff" stroke-opacity=".5"/>
<g transform="rotate(-21 745 165)" fill="none">
 <path d="M595 165 A150 46 0 0 0 895 165" stroke="url(#ring)" stroke-width="16"/>
 <path d="M580 165 A165 52 0 0 0 910 165" stroke="#c2aaff" stroke-opacity=".55" stroke-width="1.3"/>
 <path d="M608 165 A137 40 0 0 0 882 165" stroke="#bba8ff" stroke-opacity=".55" stroke-width="1.5"/>
</g>
<circle cx="865" cy="98" r="11" fill="#bbb1ee"/><circle cx="868" cy="101" r="10" fill="#534b91"/>
<g font-family="Verdana, Arial, sans-serif">
 <text x="58" y="101" fill="#cbb9ff" font-size="13" letter-spacing="3">✦  HELLO, UNIVERSE</text>
 <text x="55" y="160" fill="#f7efff" font-size="47" font-weight="bold">Nguyễn Thiện Hiếu</text>
 <text x="58" y="200" fill="#e0d5fa" font-size="20">Exploring ideas beyond the horizon.</text>
 <path d="M58 229 H425" stroke="#b49aef" opacity=".45"/>
 <text x="58" y="255" font-size="12" fill="#b3a8de" letter-spacing="1.1">CODE • CREATE • DISCOVER</text>
</g>
<rect x=".5" y=".5" width="959" height="339" rx="20" fill="none" stroke="#8272b4" stroke-opacity=".48"/>
</g></svg>'''
(ROOT/'assets/galaxy-banner.svg').write_text(banner,encoding='utf-8')
items=[('TS','TypeScript','#91b9ff'),('JS','JavaScript','#ffe39d'),('⚛','React','#9ce9ff'),('CSS','CSS','#c8a5ff'),('⌘','Git','#ffa99a'),('GH','GitHub','#eadbff')]
parts=[]
for i,(mark,label,c) in enumerate(items):
    x=16+i*155
    parts.append(f'<g transform="translate({x},10)"><rect width="145" height="64" rx="12" fill="#1b1b3a" stroke="#464269"/><rect x="10" y="15" width="34" height="34" rx="9" fill="{c}" opacity=".14"/><text x="27" y="37" fill="{c}" font-size="14" font-weight="bold" text-anchor="middle">{escape(mark)}</text><text x="53" y="38" fill="#ebe4fa" font-size="13" font-weight="bold">{label}</text></g>')
(ROOT/'assets/toolkit.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="84" viewBox="0 0 960 84"><rect width="960" height="84" rx="16" fill="#10132a"/><g font-family="Arial,sans-serif">'+''.join(parts)+'</g></svg>',encoding='utf-8')
