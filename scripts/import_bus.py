"""Filter the Czech JDF-derived GTFS locally. Python 3.10+."""

import csv, io, json, zipfile, sys, datetime as dt, collections, pathlib

P = pathlib.Path(__file__).resolve().parents[1] / "bus"
P.mkdir(exist_ok=True)
z = zipfile.ZipFile(sys.argv[1])


def rows(name):
    return csv.DictReader(
        io.TextIOWrapper(z.open(name + ".txt"), encoding="utf-8-sig", newline="")
    )


def table(name, key):
    return {r[key]: r for r in rows(name)}


S = table("stops", "stop_id")
R = table("routes", "route_id")
town = "Špindlerův Mlýn,"
ids = {i for i, v in S.items() if v["stop_name"].startswith(town)}
# scan all stop calls, including lines whose route names don't mention the town
targets = set()
for b in z.open("stop_times.txt"):
    if b.split(b",", 4)[3].strip(b'"').decode() in ids:
        targets.add(b.split(b",")[0].strip(b'"').decode())
T = {r["trip_id"]: r for r in rows("trips") if r["trip_id"] in targets}
calls = collections.defaultdict(list)
for b in z.open("stop_times.txt"):
    if b.split(b",")[0].strip(b'"').decode() in targets:
        r = next(csv.reader([b.decode()]))
        calls[r[0]].append(r[1:8])
for x in calls.values():
    x.sort(key=lambda c: int(c[3]))
C = table("calendar", "service_id")
E = collections.defaultdict(dict)
for r in rows("calendar_dates"):
    E[r["service_id"]][r["date"]] = int(r["exception_type"])

# GTFS has no representation for Czech pairwise tariff restrictions.

today = dt.date.fromisoformat(sys.argv[3])
if abs((today - dt.date(*z.getinfo("stop_times.txt").date_time[:3])).days) > 3:
    raise ValueError("Stale GTFS: check feed date")
previous = P / "data.json"
before = json.loads(previous.read_text("utf8")) if previous.exists() else {}
by_name = {s[0]: i for i, s in before.get("stops", {}).items()}
# GGU stop IDs may be renumbered. Preserve reviewed references by exact name.
stable = {
    i: by_name.get(s["stop_name"], ("new-" if before else "") + i[5:])
    for i, s in S.items()
}
inverse = {stable[i]: i for i in S if S[i]["stop_name"].startswith((town, "Vrchlabí,"))}


def date(d):
    return dt.datetime.strptime(d, "%Y%m%d").date()


def clock(v):
    h, m, s = map(int, v.split(":"))
    if m >= 60 or h >= 24 or s:
        raise ValueError(v)
    return h * 60 + m


def dayset(key):
    c = C.get(key)
    ex = E[key]
    days = set()
    if c:
        d = date(c["start_date"])
        end = date(c["end_date"])
        while d <= end:
            if (
                c[
                    "monday tuesday wednesday thursday friday saturday sunday".split()[
                        d.weekday()
                    ]
                ]
                == "1"
            ):
                days.add(d)
            d += dt.timedelta(days=1)
    for day, v in ex.items():
        if v not in (1, 2):
            raise ValueError(day)
        (days.add if v == 1 else days.discard)(date(day))
    return sorted(days)


def local(name):
    return name.startswith((town, "Vrchlabí,"))


nums = {R[t["route_id"]]["route_short_name"] for t in T.values()}
rules = collections.defaultdict(list)
raw = zipfile.ZipFile(sys.argv[2])
for fn in raw.namelist():
    with zipfile.ZipFile(io.BytesIO(raw.read(fn))) as j:
        files = {k.lower(): k for k in j.namelist()}

        def read(n):
            text = j.read(files[n + ".txt"]).decode("cp1250", errors="replace")
            return [
                row for row in csv.reader(text.replace('";', '"').splitlines()) if row
            ]

        if "linky.txt" not in files:
            continue
        line = read("linky")[0]
        if line[0] not in nums:
            continue
        codes = {r[0]: r[1] for r in read("pevnykod")}
        stops = {r[0]: r[1] for r in read("zastavky")}
        grouped = collections.defaultdict(list)
        for r in read("zasspoje"):
            if stops[r[3]].split(" [")[0] not in ["Špindlerův Mlýn", "Vrchlabí"]:
                continue
            times = [v for v in r[10:12] if v.isdigit()]
            if not times:
                continue
            flags = {codes[i] for i in r[6:9] if i}
            grouped[r[1]].append(
                (
                    int(r[2]),
                    int(times[0]),
                    int(times[-1]),
                    "".join(sorted(flags & set("§ABCDEFGHI"))),
                )
            )
        for trip, g in grouped.items():
            rules[line[0], trip].append((fn, sorted(g), line[-4:-2]))
types = {
    "696001": "hut",
    "696002": "city",
    "696003": "ski1",
    "695901": "ski2",
    "695902": "ski3",
}
sources = {
    "gtfs": "https://data.jr.ggu.cz/results/latest/JDF_merged_GTFS.zip",
    "jdf": "https://portal.cisjr.cz/pub/JDF/JDF.zip",
    "city": "https://smsm.cz/soubory_jizdni_add/000007.pdf",
    "hut": "https://smsm.cz/soubory_jizdni_add/000002.pdf",
    "ski1": "https://smsm.cz/soubory_jizdni/000003.pdf",
    "ski2": "https://www.skiareal.cz/fileadmin/user_upload/SKIBUS_L2_na_sirku.jpg",
    "ski3": "https://www.skiareal.cz/fileadmin/user_upload/SKIBUS_L3_na_sirku.jpg",
    "fares": "https://smsm.cz/soubory_cenik/000002.pdf",
}
stops = {}
lines = {}
trips = []
cal = {}
times = {}
excluded = []


def hh(m):
    return m // 60 * 100 + m % 60


for key, t in sorted(T.items()):
    rid = t["route_id"]
    route = R[rid]
    num = route["route_short_name"]
    ver = rid.split("-")[-1]
    k = num + "/" + ver
    days = dayset(t["service_id"])
    if not days or days[-1] < today:
        continue
    a = []
    for arr, dep, i, seq, head, pick, drop in calls[key]:
        name = S[i]["stop_name"]
        if not local(name):
            continue
        x, y = clock(arr), clock(dep)
        if x > y or a and x < a[-1][2]:
            raise ValueError(key)
        a.append([stable[i], x, y, int(pick != "0") + 2 * int(drop != "0"), ""])
    if len(a) < 2:
        continue
    patterns = {}
    for fn, points, span in rules[num, key.split("-")[-1]]:
        if (
            dt.datetime.strptime(span[0], "%d%m%Y").date() > days[-1]
            or dt.datetime.strptime(span[1], "%d%m%Y").date() < days[0]
        ):
            continue
        for pp in [points, points[::-1]]:
            if len(pp) == len(a) and all(
                (hh(x[1]), hh(x[2])) == p[1:3] for x, p in zip(a, pp)
            ):
                # Replaced versions can overlap in the national archive.
                stamp = lambda v: dt.datetime.strptime(v[0], "%d%m%Y")
                if patterns and stamp(next(iter(patterns.values()))) > stamp(span):
                    continue
                if patterns and stamp(next(iter(patterns.values()))) < stamp(span):
                    patterns.clear()
                patterns[tuple(p[3] for p in pp)] = span
    if len(patterns) != 1:
        print("unmatched", key)
        excluded.append(key)
        continue
    flags, span = next(iter(patterns.items()))
    for row, flag in zip(a, flags):
        row[4] = flag
    if not any(
        not x[3] & 1 and not y[3] & 2 and x[0] != y[0] and not set(x[4]) & set(y[4])
        for i, x in enumerate(a)
        for y in a[i + 1 :]
    ):
        print("restricted", key)
        continue
    kind = types.get(num, "coach" if route["route_type"] == "202" else "regional")
    for i, *_ in a:
        s = S[inverse[i]]
        lat, lon = map(float, [s["stop_lat"], s["stop_lon"]])
        if not (50.59 < lat < 50.79 and 15.54 < lon < 15.68):
            raise ValueError(s)
        stops[i] = [s["stop_name"], round(lat, 6), round(lon, 6)]
    line = lines.setdefault(
        k,
        dict(
            number=num,
            kind=kind,
            start="9999",
            end="",
            verified=today.isoformat(),
            source=sources.get(kind, sources["jdf"]),
        ),
    )
    if num in types and (
        days[0].isoformat() < "2026-12-12"
        or days[-1].isoformat()
        > ("2027-03-14" if num in {"695901", "695902"} else "2027-03-29")
    ):
        line["source"] = sources["jdf"]
    line["start"] = min(line["start"], days[0].isoformat())
    line["end"] = max(line["end"], days[-1].isoformat())
    cid = t["service_id"]
    cal[cid] = [d.isoformat() for d in days]
    times[key] = a
    trips.append([key, k, cid, S[calls[key][-1][2]]["stop_name"]])
print(len(lines), len(trips), len(stops), len(excluded))
if excluded or len(stops) < 30 or len(trips) < 80:
    raise ValueError("Incomplete import")
if before:
    if set(before["stops"]) - set(stops):
        raise ValueError("Review missing stops or renamed stops")
    if len(trips) < len(before["trips"]) * 0.85:
        raise ValueError("Unexpected fall in trip count")
    for i, s in stops.items():
        prior = before["stops"].get(i)
        if prior and (abs(s[1] - prior[1]) > 0.001 or abs(s[2] - prior[2]) > 0.0015):
            raise ValueError("Check moved stop " + s[0])
    if not set(
        v["number"] for v in before["lines"].values() if v["end"] >= today.isoformat()
    ) <= set(v["number"] for v in lines.values()):
        raise ValueError("Unexpired line missing")
data = dict(
    verified=today.isoformat(),
    sources=sources,
    stops=stops,
    lines=lines,
    trips=trips,
    calendars=cal,
    times=times,
)
out = P / "data.candidate.json"
out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), "utf8")
