#!/usr/bin/env python3
"""Send one Socket.IO chat request over WebSocket and print its final result.

Requires: python3 -m pip install websocket-client

Examples:
  python3 scripts/test-ai-chat-wss.py
  python3 scripts/test-ai-chat-wss.py --url ws://127.0.0.1:9999/api/ws
"""

from __future__ import annotations

import argparse
import json
import sys
import time
import uuid
from urllib.parse import urlsplit, urlunsplit

try:
    import websocket
except ImportError:
    print("Missing dependency: pip install websocket-client", file=sys.stderr)
    raise SystemExit(2)


def socket_io_url(value: str) -> tuple[str, str]:
    parts = urlsplit(value)
    if parts.scheme not in ("ws", "wss") or not parts.hostname:
        raise ValueError("URL must start with ws:// or wss://")

    path = parts.path.rstrip("/")
    if path.endswith("/api/ws"):
        path = path[: -len("/api/ws")]
    elif path.endswith("/ws"):
        path = path[: -len("/ws")]
    path = f"{path}/socket.io/" if path else "/socket.io/"

    origin_scheme = "https" if parts.scheme == "wss" else "http"
    origin = f"{origin_scheme}://{parts.netloc}"
    url = urlunsplit((parts.scheme, parts.netloc, path, "EIO=4&transport=websocket", ""))
    return url, origin


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--url",
        default="wss://neurosus.com/api/ws",
        help="Gateway URL; defaults to the public HTTPS site's WSS gateway",
    )
    parser.add_argument("--timeout", type=int, default=60, help="Request timeout in seconds")
    args = parser.parse_args()

    url, origin = socket_io_url(args.url)
    session_id = f"smoke-{uuid.uuid4().hex[:12]}"
    payload = {
        "version": "v1.0",
        "query": "Trả lời ngắn bằng tiếng Việt: xác nhận kết nối AI đang hoạt động.",
        "session_id": session_id,
        "user_id": "website-smoke-test",
        "channel_id": "dental_website",
        "available_files": [],
        "images": [],
        "llm_model": "neura-2.0-flash",
    }

    print(f"Connecting: {url}")
    try:
        ws = websocket.create_connection(url, timeout=10, origin=origin)
        try:
            engine_packet = ws.recv()
            if not isinstance(engine_packet, str) or not engine_packet.startswith("0"):
                raise RuntimeError(f"Unexpected Engine.IO handshake: {engine_packet!r}")

            ws.send("40")
            connected = False
            connect_deadline = time.monotonic() + 10
            while time.monotonic() < connect_deadline:
                packet = ws.recv()
                if packet == "2":
                    ws.send("3")
                elif isinstance(packet, str) and packet.startswith("42"):
                    event = json.loads(packet[2:])
                    if event and event[0] == "connected":
                        connected = True
                        break
                    if event and event[0] in ("error", "execution_error"):
                        raise RuntimeError(f"Gateway rejected connection: {event[1]}")

            if not connected:
                raise TimeoutError("Socket.IO namespace did not connect")

            ws.send("42" + json.dumps(["execute", payload], ensure_ascii=False))
            print(f"Request sent: session={session_id}")
            deadline = time.monotonic() + args.timeout
            chunks: list[str] = []

            while time.monotonic() < deadline:
                try:
                    packet = ws.recv()
                except websocket.WebSocketTimeoutException:
                    continue

                if packet == "2":
                    ws.send("3")
                    continue
                if not isinstance(packet, str) or not packet.startswith("42"):
                    continue

                event = json.loads(packet[2:])
                if not event or len(event) < 2:
                    continue
                name, data = event[0], event[1]
                if name == "response_chunk":
                    chunks.append(data.get("chunk", ""))
                elif name == "execution_complete":
                    answer = data.get("result", {}).get("llmOutput") or "".join(chunks)
                    print("AI request: PASS")
                    print("Response:")
                    print(answer or "(empty response)")
                    return 0
                elif name in ("execution_error", "error"):
                    print(f"AI request: FAIL — {data.get('message', data)}", file=sys.stderr)
                    return 1

            raise TimeoutError(f"No execution_complete event within {args.timeout}s")
        finally:
            ws.close()
    except Exception as exc:
        print(f"AI request: FAIL — {type(exc).__name__}: {exc}", file=sys.stderr)
        return 1

    return 1


if __name__ == "__main__":
    raise SystemExit(main())
