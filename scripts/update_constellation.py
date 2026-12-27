"""Generate an original SVG star map from the GitHub contribution calendar."""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "assets/contribution-constellation.svg"
USERNAME = "nguyenthienhieu71"
QUERY = """query($login:String!, $from:DateTime!, $to:DateTime!) {
  user(login:$login) { contributionsCollection(from:$from, to:$to) {
    contributionCalendar { totalContributions weeks { contributionDays {
      date contributionCount weekday
    } } }
  } }
}"""
COLORS = ["#333552", "#6650a6", "#9676e5", "#c6a5ff", "#e8dcff"]


def fetch():
    token = os.environ.get("GITHUB_TOKEN")
    if not token:
        raise SystemExit("GITHUB_TOKEN is required (never commit a token).")
    end = dt.datetime.now(dt.timezone.utc)
    start = (end - dt.timedelta(days=364)).replace(hour=0, minute=0, second=0, microsecond=0)
    variables = {"login": os.environ.get("GITHUB_USERNAME", USERNAME),
                 "from": start.isoformat(), "to": end.isoformat()}
    request = Request("https://api.github.com/graphql",
                      data=json.dumps({"query": QUERY, "variables": variables}).encode(),
                      headers={"Authorization": "Bearer " + token,
                               "Content-Type": "application/json",
                               "User-Agent": "GalaxyProfile/1.0"})
    with urlopen(request, timeout=30) as response:
        result = json.load(response)
    if result.get("errors"):
        raise RuntimeError(result["errors"])
    return result["data"]["user"]["contributionsCollection"]["contributionCalendar"]


def draw(calendar=None):
    pending = calendar is None
    weeks = [] if pending else calendar["weeks"]
    col_step = min(15, 802 / max(53, len(weeks)))
    x0, y0, row_step = 92, 99, 17
    marks, month_labels, links = [], [], []
    current_month = None
    for col, week in enumerate(weeks):
        for day in week["contributionDays"]:
            date = dt.date.fromisoformat(day["date"])
            x = x0 + col * col_step
            y = y0 + day["weekday"] * row_step
            n = day["contributionCount"]
            level = 0 if n == 0 else 1 if n < 3 else 2 if n < 6 else 3 if n < 10 else 4
            r = [2.4, 3.4, 4.3, 5.0, 5.6][level]
            if date.month != current_month:
                current_month = date.month
                month_labels.append(f'<text x="{x:.1f}" y="80" font-size="10" fill="#aea5cf">{date:%b}</text>')
            title = f"{date.isoformat()}: {n} contribution{'s' if n != 1 else ''}"
            if level >= 3:
                marks.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r+3}" fill="{COLORS[level]}" opacity=".13"/>')
            marks.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{COLORS[level]}"><title>{escape(title)}</title></circle>')
    if pending:
        for col in range(53):
            for row in range(7):
                marks.append(f'<circle cx="{x0+col*col_step:.1f}" cy="{y0+row*row_step:.1f}" r="2.4" fill="#333552"/>')
    total = "Awaiting first sync" if pending else f'{calendar["totalContributions"]:,} contributions'
    subtitle = "Run the GitHub Actions workflow to illuminate your constellation." if pending else "One star per day · last 365 days · visible GitHub contributions"
    days = ''.join(f'<text x="38" y="{y0+i*row_step+4}" font-size="10" fill="#aea5cf">{day}</text>' for i,day in [(1,"Mon"),(3,"Wed"),(5,"Fri")])
    legend = ''.join(f'<circle cx="{755+i*20}" cy="252" r="{2.8+i*.6}" fill="{c}"/>' for i,c in enumerate(COLORS))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="280" viewBox="0 0 960 280" role="img" aria-labelledby="title">
<title id="title">Contribution constellation — {escape(total)}</title>
<defs>
<linearGradient id="background" x2="1" y2="1"><stop stop-color="#11142c"/><stop offset=".6" stop-color="#211b40"/><stop offset="1" stop-color="#10172e"/></linearGradient>
<radialGradient id="neb"><stop stop-color="#8661d6" stop-opacity=".27"/><stop offset="1" stop-color="#8661d6" stop-opacity="0"/></radialGradient>
<linearGradient id="trail"><stop stop-color="#b9b1ff" stop-opacity="0"/><stop offset="1" stop-color="#ddd5ff" stop-opacity=".65"/></linearGradient>
</defs>
<rect x=".5" y=".5" width="959" height="279" rx="17" fill="url(#background)" stroke="#554d7c"/>
<ellipse cx="700" cy="155" rx="290" ry="110" fill="url(#neb)"/>
<g font-family="Arial, sans-serif">
<text x="28" y="35" fill="#f2eaff" font-size="18" font-weight="bold">✧  CONTRIBUTION CONSTELLATION</text>
<text x="930" y="35" text-anchor="end" font-size="15" font-weight="bold" fill="#d5c1ff">{escape(total)}</text>
<text x="28" y="54" font-size="12" fill="#b6add4">{escape(subtitle)}</text>
{''.join(month_labels)}{days}
{''.join(marks)}
<path d="M92 224 H875" stroke="#7b6ca9" stroke-opacity=".3" stroke-dasharray="3 7"/>
<g transform="translate(92 224)">
<g><path d="M-43 0 H-4" stroke="url(#trail)" stroke-width="2"/><path d="M-5 -5 L9 0 -5 5 -2 0Z" fill="#e5d9ff"/><circle cx="-8" cy="0" r="2.5" fill="#a7d7ff"/>
<animateTransform attributeName="transform" type="translate" values="0 0; 783 0; 783 0" keyTimes="0;.85;1" dur="16s" repeatCount="indefinite"/></g></g>
<text x="28" y="255" font-size="11" fill="#aea5cf">GITHUB ACTIVITY · STELLAR LOG</text>
<text x="740" y="255" font-size="11" text-anchor="end" fill="#aea5cf">Less</text>{legend}<text x="852" y="255" font-size="11" fill="#aea5cf">More</text>
</g></svg>'''


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--placeholder", action="store_true")
    args = parser.parse_args()
    result = draw(None if args.placeholder else fetch())
    OUTPUT.write_text(result, encoding="utf-8")


if __name__ == "__main__":
    main()
