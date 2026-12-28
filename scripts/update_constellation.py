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

def animate(svg):
 """Add the explorer, a radar sweep and pulsing columns to the finished dashboard."""
 astro=base64.b64encode((Path(__file__).parent/'astronaut.webp').read_bytes()).decode()
 css='<style>.dr{stroke-dasharray:100;animation:d 9s ease-in-out infinite}@keyframes d{0%{stroke-dashoffset:100}35%,90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}.sw{animation:s 7s linear infinite}@keyframes s{from{transform:translateX(-140px)}to{transform:translateX(1000px)}}@media(prefers-reduced-motion:reduce){.dr,.sw{animation:none}.sw{display:none}}</style><linearGradient id="sweep"><stop stop-color="#80eaff" stop-opacity="0"/><stop offset="1" stop-color="#80eaff" stop-opacity=".22"/></linearGradient><clipPath id="card"><rect x="2" y="2" width="996" height="702" rx="15"/></clipPath>'
 svg=svg.replace('</defs>',css+'</defs>',1)
 svg=svg.replace('fill="none" stroke="url(#line)" stroke-width="2.5"','class="dr" pathLength="100" fill="none" stroke="url(#line)" stroke-width="2.5"',1)
 extra='<g clip-path="url(#card)"><rect class="sw" y="490" width="140" height="176" fill="url(#sweep)"/></g><g><image x="-70" y="-70" width="140" height="140" href="data:image/webp;base64,'+astro+'"/><animateMotion path="M330 516C420 500 520 534 620 512S420 532 330 516" dur="18s" repeatCount="indefinite"/></g>'
 return svg.replace('</g></svg>',extra+'</g></svg>')

def make(data=None):
 pending=data is None
 cont={} if pending else data['contributionsCollection']
 repos=[] if pending else data['repositories']['nodes']
 weeks=cont.get('contributionCalendar',{}).get('weeks',[])
 days=sorted([d for w in weeks for d in w['contributionDays']],key=lambda d:d['date'])
 metrics=[('Stars earned',sum(r['stargazerCount'] for r in repos),'#9de9ff'),('Commits',cont.get('totalCommitContributions',0),'#c4a1ff'),('Pull requests',cont.get('totalPullRequestContributions',0),'#f5a9de'),('Issues',cont.get('totalIssueContributions',0),'#a1dcff'),('Contributions',cont.get('contributionCalendar',{}).get('totalContributions',0),'#d9c4ff')]
 b=['''<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="706" viewBox="0 0 1000 706" role="img"><title>GitHub activity dashboard and 3D constellation</title>
 <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#10152d"/><stop offset=".55" stop-color="#211b3c"/><stop offset="1" stop-color="#13182e"/></linearGradient><linearGradient id="line"><stop stop-color="#80eaff"/><stop offset=".55" stop-color="#bd91ff"/><stop offset="1" stop-color="#ef9ddd"/></linearGradient><linearGradient id="area" x2="0" y2="1"><stop stop-color="#a67bec" stop-opacity=".45"/><stop offset="1" stop-color="#a67bec" stop-opacity=".015"/></linearGradient></defs>
 <rect x="1" y="1" width="998" height="704" rx="16" fill="url(#bg)" stroke="url(#line)" stroke-width="1.5"/><g font-family="Verdana,Arial,sans-serif">
 <text x="29" y="40" font-size="22" font-weight="bold" fill="#eee8ff">Orbital telemetry</text><text x="29" y="61" font-size="12" fill="#aaa8cd">Public GitHub activity · contributions over the last 365 days</text>''']
 b.append(f'<text x="970" y="42" text-anchor="end" font-size="12" font-family="monospace" fill="#bca6f4">{"AWAITING FIRST SYNC" if pending else "SYNCED · "+escape(days[-1]["date"] if days else "")}</text>')
 for i,(name,v,color) in enumerate(metrics):
  x=29+i*192
  b.append(f'<text x="{x}" y="116" font-family="monospace" font-size="30" font-weight="bold" fill="{color}">{"—" if pending else format(v,",")}</text><text x="{x}" y="139" font-size="12" fill="#b6b3d2">{name}</text>')
 b.append('<path d="M29 163H971" stroke="#484465"/><text x="29" y="188" font-family="monospace" font-size="14" font-weight="bold" fill="#f1e9ff">Language distribution</text>')
 lang=Counter(); colors={}
 for repo in repos:
  if repo.get('isFork'):continue
  for e in repo['languages']['edges']:
   n=e['node']['name'];lang[n]+=e['size'];colors[n]=e['node'].get('color') or '#a1a0b9'
 total=sum(lang.values())
 b.append('<rect x="29" y="205" width="942" height="13" rx="6.5" fill="#464561"/>')
 if total:
  shown=lang.most_common(5)
  rest=total-sum(v for _,v in shown)
  if rest:shown.append(('Other',rest));colors['Other']='#7c7a99'
  x=29
  for i,(n,v) in enumerate(shown):
   w=942*v/total;c=escape(colors.get(n,'#7c7a99'));b.append(f'<rect x="{x:.2f}" y="205" width="{w:.2f}" height="13" fill="{c}"/>');x+=w
   xx=29+(i%3)*314; yy=241+(i//3)*23
   b.append(f'<circle cx="{xx+5}" cy="{yy-4}" r="4" fill="{c}"/><text x="{xx+17}" y="{yy}" font-family="monospace" font-size="12" fill="#d7d0e8">{escape(n)} {v/total:.1%}</text>')
 else:b.append('<text x="29" y="243" font-size="12" fill="#aaa8cd">No language data yet.</text>')
 b.append('<text x="29" y="299" font-family="monospace" font-size="14" font-weight="bold" fill="#f1e9ff">Last 30 days</text>')
 x0,y0,W,H=37,414,925,91
 recent=days[-30:]
 for i in range(4):
  y=y0-i*H/3;b.append(f'<path d="M{x0} {y} H{x0+W}" stroke="#3f3b5a" opacity=".7"/>')
 if recent:
  m=max(1,max(d['contributionCount'] for d in recent))
  coords=[(x0+i*W/max(1,len(recent)-1),y0-d['contributionCount']*H/m) for i,d in enumerate(recent)]
  path='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in coords)
  b.append(f'<path d="{path} L{coords[-1][0]} {y0} L{x0} {y0} Z" fill="url(#area)"/><path d="{path}" fill="none" stroke="url(#line)" stroke-width="2.5" stroke-linejoin="round"/>')
  # A small satellite tracks the activity trajectory.
  if len(coords)>1:b.append(f'<g><path d="M-9 -4 L0 -7 9 -4 3 0 9 4 0 7 -9 4 -3 0Z" fill="#e4e7ff" stroke="#b38aff"/><animateMotion path="{path}" dur="13s" repeatCount="indefinite" rotate="auto"/></g>')
  b.append(f'<text x="{x0}" y="434" font-size="11" fill="#b9b6d2">{recent[0]["date"][5:]}</text><text x="{x0+W}" y="434" text-anchor="end" font-size="11" fill="#b9b6d2">{recent[-1]["date"][5:]}</text>')
 else:b.append('<text x="500" y="371" text-anchor="middle" font-size="14" fill="#aaa8cd">Run the workflow to load your actual activity.</text>')
 b.append('<path d="M29 455H971" stroke="#484465"/><text x="29" y="480" font-family="monospace" font-size="14" font-weight="bold" fill="#f1e9ff">365-day stellar terrain</text><text x="970" y="480" text-anchor="end" font-size="11" fill="#aaa8cd">Height = contribution count</text>')
 # Isometric terrain. Actual days are drawn back to front, never invented.
 lookup={(i,d['weekday']):d for i,w in enumerate(weeks) for d in w['contributionDays']}
 ncols=max(53,len(weeks));mx=max([d['contributionCount'] for d in days]+[1])
 palette=['#363b5c','#6657ad','#8d73d8','#b9a0f5','#e2cdff']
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
    b.append(f'<path d="M{x-7:.1f} {top:.1f} L{x:.1f} {top+4:.1f} V{y+4:.1f} L{x-7:.1f} {y:.1f}Z" fill="#4e3a8a"/><path d="M{x:.1f} {top+4:.1f} L{x+7:.1f} {top:.1f} V{y:.1f} L{x:.1f} {y+4:.1f}Z" fill="#7862ba"/>')
   b.append(f'<path d="M{x:.1f} {top-4:.1f} L{x+7:.1f} {top:.1f} {x:.1f} {top+4:.1f} {x-7:.1f} {top:.1f}Z" fill="{c}" stroke="#252941" stroke-width=".4"><title>{escape(day["date"]+": "+str(n)+" contributions" if day else "Awaiting sync")}</title></path>')
 for i in range(5): b.append(f'<rect x="{760+i*27}" y="674" width="17" height="9" rx="3" fill="{palette[i]}"/>')
 b.append('<text x="29" y="682" font-size="11" fill="#b8b1d4">GITHUB CONTRIBUTION CALENDAR</text><text x="750" y="682" text-anchor="end" font-size="10" fill="#b8b1d4">Less</text><text x="900" y="682" font-size="10" fill="#b8b1d4">More</text></g></svg>')
 return ''.join(b)

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--placeholder',action='store_true');a=p.parse_args()
 OUTPUT.write_text(animate(make(None if a.placeholder else fetch())),encoding='utf-8')
