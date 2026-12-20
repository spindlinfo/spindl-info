"""Local preview with a same-origin parking feed. Run from the project root."""
import json
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

from fetch_parking import fetch

lock = threading.Lock()
snapshot = None
expires = 0


def parking():
    global snapshot, expires
    with lock:
        if time.monotonic() >= expires:
            snapshot = json.dumps(fetch()).encode()
            expires = time.monotonic() + 120
        return snapshot


class Preview(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlsplit(self.path).path != "/parking.json":
            return super().do_GET()
        try:
            payload = parking()
        except (OSError, ValueError):
            return self.send_error(503, "Parking unavailable")
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 8080), Preview).serve_forever()
