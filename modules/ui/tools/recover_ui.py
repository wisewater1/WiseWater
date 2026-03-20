#!/usr/bin/env python3

from __future__ import annotations

import json
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MAP_ROOT = ROOT / "source-maps"
if not MAP_ROOT.exists():
    MAP_ROOT = ROOT / "ui"
WEB_SRC_ROOT = ROOT / "web-src" / "src"


def extract_js_string(content: str) -> str | None:
    start = content.find('"')
    if start == -1:
        return None

    escaped = False
    for index in range(start + 1, len(content)):
        char = content[index]
        if escaped:
            escaped = False
            continue
        if char == "\\":
            escaped = True
            continue
        if char == '"':
            return content[start : index + 1]
    return None


def decode_loader_module(content: str) -> str:
    prefix = "module.exports = "
    stripped = content.strip()
    if not stripped.startswith(prefix):
        return content

    literal = extract_js_string(stripped)
    if literal is None:
        return content
    return json.loads(literal)


def target_path(source_name: str) -> Path | None:
    prefix = "webpack:///./src/"
    if not source_name.startswith(prefix) or "?" in source_name:
        return None
    relative = source_name[len(prefix) :]
    return WEB_SRC_ROOT / relative


def recover_map(path: Path, force: bool) -> int:
    obj = json.loads(path.read_text(encoding="utf-8"))
    recovered = 0
    for source_name, source_content in zip(obj.get("sources", []), obj.get("sourcesContent", [])):
        target = target_path(source_name)
        if target is None or source_content is None:
            continue

        decoded = decode_loader_module(source_content)
        if target.exists() and not force:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(decoded, encoding="utf-8")
        recovered += 1

    return recovered


def main() -> int:
    force = "--force" in sys.argv[1:]
    total = 0
    for filename in ("main.js.map", "styles.js.map"):
        total += recover_map(MAP_ROOT / filename, force)

    print(f"recovered {total} UI source files into {WEB_SRC_ROOT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
