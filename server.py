"""Local static server for ExamForge with persistent client error logging to logs/examforge.log."""

import json
import os
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("PORT", "8765"))
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOGS_DIR = os.path.join(BASE_DIR, "logs")
LOG_FILE = os.path.join(LOGS_DIR, "examforge.log")


class ExamForgeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_POST(self):
        if self.path != "/api/log":
            self.send_error(404, "Not Found")
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(raw.decode("utf-8", errors="replace"))
        except json.JSONDecodeError:
            payload = {"level": "error", "source": "client", "message": raw.decode("utf-8", errors="replace")}

        os.makedirs(LOGS_DIR, exist_ok=True)
        ts = payload.get("timestamp") or datetime.now(timezone.utc).isoformat()
        level = str(payload.get("level", "error")).upper()
        source = payload.get("source", "app")
        message = payload.get("message", "")
        details = payload.get("details")
        line = f"[{ts}] [{level}] [{source}] {message}"
        if details:
            line += f" | details={json.dumps(details, ensure_ascii=False)}"
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\n")

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(b'{"ok":true}')


def main():
    os.makedirs(LOGS_DIR, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), ExamForgeHandler)
    print(f"ExamForge running at http://127.0.0.1:{PORT} (logs: {LOG_FILE})", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
