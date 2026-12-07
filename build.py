#!/usr/bin/env python3
"""Собирает index.html из шаблона src/index.template.html и секций src/sections/.

Зависимостей нет: нужен только Python 3.
Запуск: python build.py
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
TEMPLATE = ROOT / "src" / "index.template.html"
INCLUDE = re.compile(r"[ \t]*<!--\s*@include:\s*([^\s>]+)\s*-->")


def main() -> None:
    if not TEMPLATE.exists():
        sys.exit("Не найден шаблон: src/index.template.html")

    html = TEMPLATE.read_text(encoding="utf-8")
    missing: list[str] = []

    def replace(match: re.Match[str]) -> str:
        relative = match.group(1)
        path = ROOT / "src" / relative
        if not path.exists():
            missing.append(relative)
            return match.group(0)
        return path.read_text(encoding="utf-8").rstrip("\n")

    result = INCLUDE.sub(replace, html)
    if missing:
        sys.exit("Не найдены секции: " + ", ".join(missing))

    (ROOT / "index.html").write_text(result, encoding="utf-8")
    count = len(INCLUDE.findall(html))
    print(f"index.html собран из {count} секций src/")


if __name__ == "__main__":
    main()
