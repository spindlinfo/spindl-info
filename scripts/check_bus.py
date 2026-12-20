"""Download both public archives, validate and compare. Never publish or replace data."""
import datetime
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import urllib.request

root = Path(__file__).resolve().parents[1]
old = json.loads((root / "bus/data.json").read_text("utf8"))
today = datetime.date.today().isoformat()
with tempfile.TemporaryDirectory() as work:
    inputs = []
    for key in ["gtfs", "jdf"]:
        target = Path(work) / (key + ".zip")
        with urllib.request.urlopen(old["sources"][key], timeout=120) as src, target.open("wb") as out:
            shutil.copyfileobj(src, out)
        inputs.append(str(target))
    subprocess.run([sys.executable, str(root / "scripts/import_bus.py"), *inputs, today], check=True)
candidate = root / "bus/data.candidate.json"
subprocess.run(["node", str(root / "scripts/bus_test.mjs"), str(candidate)], check=True)
new = json.loads(candidate.read_text("utf8"))

def service(db):
    result = {}
    for trip, line, cal, end in db["trips"]:
        for date in db["calendars"][cal]:
            if date >= today:
                result[trip, date] = (end, db["times"][trip], db["lines"][line]["kind"])
    return result

a, b = map(service, (old, new))
changed = sum(a.get(k) != b.get(k) for k in a.keys() | b.keys())
print(f"Changed service days per trip: {changed}. Stops changed: {old['stops'] != new['stops']}.")
print("Review bus/data.candidate.json, source validity and fares before replacement.")
