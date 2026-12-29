"""Build the profile's SVG dashboard using GitHub's public contribution data."""
import argparse, base64, datetime as dt, json, os, math, random
from pathlib import Path
from urllib.request import Request, urlopen
from collections import Counter
from xml.sax.saxutils import escape
ROOT=Path(__file__).resolve().parents[1]
OUTPUT=ROOT/'assets/contribution-constellation.svg'
USER='nguyenthienhieu71'
QUERY="""query($login:String!, $from:DateTime!, $to:DateTime!) {
 user(login:$login) {
   repositories(first:100, ownerAffiliations:[OWNER], privacy:PUBLIC) {
     totalCount nodes { stargazerCount isFork languages(first:10, orderBy:{field:SIZE,direction:DESC}) { edges { size node { name color } } } }
   }
   contributionsCollection(from:$from,to:$to) {
     totalCommitContributions totalPullRequestContributions totalIssueContributions totalRepositoryContributions
     contributionCalendar {totalContributions weeks {contributionDays {date weekday contributionCount}}}
   }
 }
}"""
def fetch():
 token=os.environ.get('GITHUB_TOKEN')
 if not token: raise SystemExit('GITHUB_TOKEN is required')
 end=dt.datetime.now(dt.timezone.utc)
 start=(end-dt.timedelta(days=364)).replace(hour=0,minute=0,second=0,microsecond=0)
 payload={'query':QUERY,'variables':{'login':os.getenv('GITHUB_USERNAME',USER),'from':start.isoformat(),'to':end.isoformat()}}
 req=Request('https://api.github.com/graphql',data=json.dumps(payload).encode(),headers={'Authorization':'Bearer '+token,'Content-Type':'application/json','User-Agent':'GalaxyProfile/2.0'})
 with urlopen(req,timeout=45) as r: result=json.load(r)
 if result.get('errors'):raise RuntimeError(result['errors'])
 return result['data']['user']

def fonts():
 """The portfolio's typefaces (SIL OFL), embedded because an SVG used as an image cannot load anything."""
 vi='U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'
 out=''
 for name,file in (('Anybody','anybody'),('BVN','bevn-400')):
  for part,span in (('vietnamese',vi),('latin','U+0000-00FF,U+2000-206F,U+2212')):
   data=base64.b64encode((Path(__file__).parent/f'fonts/{file}-{part}.woff2').read_bytes()).decode()
   wide='font-weight:100 900;font-stretch:50% 150%;' if name=='Anybody' else ''
   out+=f'@font-face{{font-family:{name};src:url(data:font/woff2;base64,{data});{wide}unicode-range:{span}}}'
 return '<style>'+out+'.h{font-family:Anybody,Verdana,sans-serif;font-weight:800;font-stretch:112%;word-spacing:.14em}</style>'

def animate(svg):
 """Add the explorer, a radar sweep and pulsing columns to the finished dashboard."""
 astro=base64.b64encode((Path(__file__).parent/'astronaut.webp').read_bytes()).decode()
 css=fonts()+'<style>.dr{stroke-dasharray:100;animation:d 9s ease-in-out infinite}@keyframes d{0%{stroke-dashoffset:100}35%,90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}.sw{animation:s 7s linear infinite}@keyframes s{from{transform:translateX(-140px)}to{transform:translateX(1000px)}}@media(prefers-reduced-motion:reduce){.dr,.sw{animation:none}.sw{display:none}}</style><linearGradient id="sweep"><stop stop-color="#ff8a3d" stop-opacity="0"/><stop offset="1" stop-color="#ff8a3d" stop-opacity=".2"/></linearGradient><clipPath id="card"><rect x="2" y="2" width="996" height="702" rx="15"/></clipPath>'
 svg=svg.replace('</defs>',css+'</defs>',1)
 svg=svg.replace('fill="none" stroke="url(#line)" stroke-width="2.5"','class="dr" pathLength="100" fill="none" stroke="url(#line)" stroke-width="2.5"',1)
 extra='<g clip-path="url(#card)"><rect class="sw" y="490" width="140" height="176" fill="url(#sweep)"/></g><g><image x="-70" y="-70" width="140" height="140" href="data:image/webp;base64,'+astro+'"/><animateMotion path="M330 516C420 500 520 534 620 512S420 532 330 516" dur="18s" repeatCount="indefinite"/></g>'
 return svg.replace('</g></svg>',extra+'</g></svg>')

def vn(date,year=False):
 y,m,d=date.split('-')
 return f'{d}/{m}/{y}' if year else f'{d}/{m}'

def make(data=None):
 pending=data is None
 cont={} if pending else data['contributionsCollection']
 repos=[] if pending else data['repositories']['nodes']
 weeks=cont.get('contributionCalendar',{}).get('weeks',[])
 days=sorted([d for w in weeks for d in w['contributionDays']],key=lambda d:d['date'])
 metrics=[('Sao nhận được',sum(r['stargazerCount'] for r in repos),'#ff8a3d'),('Commit',cont.get('totalCommitContributions',0),'#ffb27a'),('Pull request',cont.get('totalPullRequestContributions',0),'#8fdcff'),('Issue',cont.get('totalIssueContributions',0),'#a9c4ff'),('Đóng góp',cont.get('contributionCalendar',{}).get('totalContributions',0),'#c9b0ff')]
 b=['''<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="706" viewBox="0 0 1000 706" role="img"><title>Hoạt động GitHub của Nguyễn Thiện Hiếu</title>
 <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#06050b"/><stop offset=".55" stop-color="#120b1a"/><stop offset="1" stop-color="#0a0814"/></linearGradient><linearGradient id="line"><stop stop-color="#ff8a3d"/><stop offset=".55" stop-color="#ffb27a"/><stop offset="1" stop-color="#ffe2b4"/></linearGradient><linearGradient id="area" x2="0" y2="1"><stop stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a3d" stop-opacity=".015"/></linearGradient></defs>
 <rect x="1" y="1" width="998" height="704" rx="16" fill="url(#bg)" stroke="#f6efe6" stroke-opacity=".2"/><g font-family="BVN,Verdana,Arial,sans-serif">
 <text x="29" y="40" class="h" font-size="27" fill="#f6efe6">Tín hiệu mình gửi về</text><text x="29" y="65" font-size="15" fill="#c9c0c4">Hoạt động công khai trên GitHub, 365 ngày gần nhất</text>''']
 b.append(f'<text x="970" y="42" text-anchor="end" font-size="14" fill="#c9c0c4">{"Đang chờ tín hiệu đầu tiên" if pending else "Cập nhật "+(vn(days[-1]["date"],True) if days else "")}</text>')
 for i,(name,v,color) in enumerate(metrics):
  x=29+i*192
  b.append(f'<text x="{x}" y="116" class="h" font-size="34" fill="{color}">{"—" if pending else format(v,",").replace(",",".")}</text><text x="{x}" y="141" font-size="15" fill="#c9c0c4">{name}</text>')
 b.append('<path d="M29 163H971" stroke="#f6efe6" stroke-opacity=".2"/><text x="29" y="188" class="h" font-size="17" fill="#f6efe6">Ngôn ngữ</text>')
 lang=Counter(); colors={}
 for repo in repos:
  if repo.get('isFork'):continue
  for e in repo['languages']['edges']:
   n=e['node']['name'];lang[n]+=e['size'];colors[n]=e['node'].get('color') or '#a1a0b9'
 total=sum(lang.values())
 b.append('<rect x="29" y="205" width="942" height="13" rx="6.5" fill="#2a2530"/>')
 if total:
  shown=lang.most_common(5)
  rest=total-sum(v for _,v in shown)
  if rest:shown.append(('Khác',rest));colors['Khác']='#7c7a99'
  x=29
  for i,(n,v) in enumerate(shown):
   w=942*v/total;c=escape(colors.get(n,'#7c7a99'));b.append(f'<rect x="{x:.2f}" y="205" width="{w:.2f}" height="13" fill="{c}"/>');x+=w
   xx=29+(i%3)*314; yy=241+(i//3)*23
   b.append(f'<circle cx="{xx+5}" cy="{yy-4}" r="4" fill="{c}"/><text x="{xx+17}" y="{yy}" font-size="14.5" fill="#f6efe6">{escape(n)} {format(v/total*100,".1f").replace(".",",")}%</text>')
 else:b.append('<text x="29" y="243" font-size="12" fill="#c9c0c4">Chưa có dữ liệu ngôn ngữ.</text>')
 b.append('<text x="29" y="299" class="h" font-size="17" fill="#f6efe6">30 ngày gần nhất</text>')
 x0,y0,W,H=37,414,925,91
 recent=days[-30:]
 for i in range(4):
  y=y0-i*H/3;b.append(f'<path d="M{x0} {y} H{x0+W}" stroke="#f6efe6" opacity=".09"/>')
 if recent:
  m=max(1,max(d['contributionCount'] for d in recent))
  coords=[(x0+i*W/max(1,len(recent)-1),y0-d['contributionCount']*H/m) for i,d in enumerate(recent)]
  path='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in coords)
  b.append(f'<path d="{path} L{coords[-1][0]} {y0} L{x0} {y0} Z" fill="url(#area)"/><path d="{path}" fill="none" stroke="url(#line)" stroke-width="2.5" stroke-linejoin="round"/>')
  # A small satellite tracks the activity trajectory.
  if len(coords)>1:b.append(f'<g><path d="M-9 -4 L0 -7 9 -4 3 0 9 4 0 7 -9 4 -3 0Z" fill="#f6efe6" stroke="#ff8a3d"/><animateMotion path="{path}" dur="13s" repeatCount="indefinite" rotate="auto"/></g>')
  b.append(f'<text x="{x0}" y="434" font-size="13" fill="#c9c0c4">{vn(recent[0]["date"])}</text><text x="{x0+W}" y="434" text-anchor="end" font-size="13" fill="#c9c0c4">{vn(recent[-1]["date"])}</text>')
 else:b.append('<text x="500" y="371" text-anchor="middle" font-size="14" fill="#c9c0c4">Chạy workflow để tải hoạt động thật.</text>')
 b.append('<path d="M29 455H971" stroke="#f6efe6" stroke-opacity=".2"/><text x="29" y="480" class="h" font-size="17" fill="#f6efe6">Địa hình 365 ngày</text><text x="970" y="480" text-anchor="end" font-size="14" fill="#c9c0c4">Càng cao, ngày đó càng nhiều đóng góp</text>')
 # Isometric terrain. Actual days are drawn back to front, never invented.
 lookup={(i,d['weekday']):d for i,w in enumerate(weeks) for d in w['contributionDays']}
 ncols=max(53,len(weeks));mx=max([d['contributionCount'] for d in days]+[1])
 palette=['#2b2634','#8a3020','#d9602a','#ff8a3d','#ffe2b4']
 for col in reversed(range(ncols)):
  for row in range(7):
   day=lookup.get((col,row))
   if not pending and day is None:continue
   n=0 if day is None else day['contributionCount']
   lvl=0 if n==0 else 1 if n<3 else 2 if n<6 else 3 if n<12 else 4
   x=55+col*15.1+row*10.5;y=596-col*1.02+row*10.6
   h=0 if n==0 else 4+43*math.sqrt(n/mx)
   top=y-h
   c=palette[lvl]
   if h:
    b.append(f'<path d="M{x-7:.1f} {top:.1f} L{x:.1f} {top+4:.1f} V{y+4:.1f} L{x-7:.1f} {y:.1f}Z" fill="#5a1a1e"/><path d="M{x:.1f} {top+4:.1f} L{x+7:.1f} {top:.1f} V{y:.1f} L{x:.1f} {y+4:.1f}Z" fill="#a8431f"/>')
   b.append(f'<path d="M{x:.1f} {top-4:.1f} L{x+7:.1f} {top:.1f} {x:.1f} {top+4:.1f} {x-7:.1f} {top:.1f}Z" fill="{c}" stroke="#06050b" stroke-width=".4"><title>{escape(day["date"]+": "+str(n)+" đóng góp" if day else "Chưa có dữ liệu")}</title></path>')
 for i in range(5): b.append(f'<rect x="{760+i*27}" y="674" width="17" height="9" rx="3" fill="{palette[i]}"/>')
 b.append('<text x="750" y="682" text-anchor="end" font-size="13" fill="#c9c0c4">Ít</text><text x="900" y="682" font-size="13" fill="#c9c0c4">Nhiều</text></g></svg>')
 return ''.join(b)

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--placeholder',action='store_true');a=p.parse_args()
 OUTPUT.write_text(animate(make(None if a.placeholder else fetch())),encoding='utf-8')
