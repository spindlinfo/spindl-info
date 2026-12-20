"""Refresh the reviewed directional stop pairs from PID and an OSM extract.
Usage: python platforms.py PID_GTFS.zip nodes.json
nodes.json is a map of OSM node ids to [lat,lon,tags] (see BUS.md).
"""

import csv, io, json, zipfile, sys, pathlib
from pathlib import Path

out = Path(__file__).resolve().parents[1] / "bus" / "platforms.mjs"
data = json.loads(out.with_name("data.json").read_text("utf8"))
z = zipfile.ZipFile(sys.argv[1])


def read(k):
    return list(
        csv.DictReader(io.TextIOWrapper(z.open(k + ".txt"), encoding="utf-8-sig"))
    )


stops = {s["stop_id"]: s for s in read("stops")}
mapping = {s[0]: i for i, s in data["stops"].items()}
pairs = {}
for r in read("route_stops"):
    if r["route_id"] != "L405":
        continue
    s = stops[r["stop_id"]]
    i = mapping.get(s["stop_name"])
    if not i:
        continue
    p = pairs.setdefault(i, [])
    p.append(
        [s["platform_code"], float(s["stop_lat"]), float(s["stop_lon"]), s["stop_id"]]
    )
if len(pairs) != 14 or any(len(v) != 2 for v in pairs.values()):
    raise ValueError("Check L405 platforms")
nodes = json.loads(Path(sys.argv[2]).read_text("utf8"))
# Matched in travel order against both OSM bus route relations, not by nearest centroid.
for i, u, d in [
    (2153, 73313081, 6807575796),
    (2154, 5824033246, 5824033247),
    (2155, 458807685, 324243507),
    (21332, 458807689, 1495661470),
    (21333, 8025088013, 458807692),
    (21334, 8025088012, 458807695),
    (21335, 8025088009, 458807698),
    (35625, 8025088011, 458807701),
    (21336, 458807708, 8025088010),
    (21337, 8025088007, 458807711),
    (23377, 324243534, 8025088002),
    (2152, 8025087997, 4726324522),
    (23372, 8025088005, 8025088006),
    (23373, 8025088003, 8025088004),
    (23374, 8025088000, 4726324524),
    (23375, 8025087999, 4726324523),
    (23376, 8025087998, 7284196485),
]:
    pairs[str(i)] = [["", *nodes[str(x)][:2], str(x)] for x in [u, d]]
out.write_text(
    "// PID L405 + OSM (ODbL), 2026-12-20. Each point: platform, lat, lon, source id.\nexport const platforms="
    + json.dumps(pairs, indent=1)
    + "\n",
    "utf8",
)
