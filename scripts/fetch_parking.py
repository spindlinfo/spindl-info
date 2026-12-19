"""Read public parking availability from the municipal operator."""
import datetime as dt
import json
import re
import sys
import urllib.request
from html.parser import HTMLParser

SOURCE = "https://www.sluzbyspindleruvmlyn.cz/parkoviste/"
CAPS = {"p1": 110, "p2": 250, "p3": 280}

class PageText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.parts = []
    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "noscript", "template"}:
            self.skip += 1
    def handle_endtag(self, tag):
        if tag in {"script", "style", "noscript", "template"}:
            self.skip = max(0, self.skip - 1)
    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)

def parse(html):
    parser = PageText()
    parser.feed(html)
    text = " ".join(" ".join(parser.parts).split())
    lots = {}
    for key, cap in CAPS.items():
        n = key[-1]
        m = re.search(
            rf"Parking Lot P{n}\s*/\s*Parkplatz P{n}\s*/\s*Parking P{n}\s+(\d{{1,3}})\s+volných míst.{{0,200}}?Kapacita:\s*(\d{{1,3}})\s*míst",
            text, re.I,
        )
        if not m:
            raise ValueError(f"Missing count for {key}")
        free, capacity = map(int, m.groups())
        if capacity != cap or not 0 <= free <= capacity:
            raise ValueError(f"Invalid count for {key}")
        lots[key] = {"free": free, "capacity": capacity}
    return lots

if __name__ == "__main__":
    if "--test" in sys.argv:
        sample = "".join(f"<h3>Parking Lot P{i} / Parkplatz P{i} / Parking P{i}</h3><div>{count}</div><span>volných míst</span><p>Kapacita: {cap} míst</p>" for i, count, cap in [(1, 52, 110), (2, 153, 250), (3, 231, 280)])
        assert parse(sample)["p2"] == {"free": 153, "capacity": 250}
        print("Parser test passed.")
    else:
        req = urllib.request.Request(SOURCE, headers={"User-Agent": "Spindl.info parking availability (public visitor guide)", "Cache-Control": "no-cache"})
        with urllib.request.urlopen(req, timeout=20) as response:
            html = response.read().decode(response.headers.get_content_charset() or "utf-8")
        lots = parse(html)
        print(json.dumps({"retrievedAt": dt.datetime.now(dt.timezone.utc).isoformat(), "lots": lots}, ensure_ascii=False))
