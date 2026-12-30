"""Render the ZORA showcase boards to docs/images with headless Chrome.

Usage: python docs/images/source/render.py [board ...]

Each board is rendered at 1200 x 900 CSS pixels and a 2x device scale, once per
theme. Fonts load from Google Fonts, so rendering needs a network connection.
Set CHROME to the browser binary when it is not in the default macOS location.
"""
import os
from pathlib import Path
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
OUT = HERE.parent
BOARDS = ["foundations", "media", "portfolio", "finance", "commerce", "components", "soft", "daily", "connect", "travel"]
THEMES = {"light": "", "dark": "-dark"}


def chrome() -> str:
    candidates = [
        os.environ.get("CHROME"),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        shutil.which("google-chrome"),
        shutil.which("chromium"),
        shutil.which("chrome"),
    ]
    for c in candidates:
        if c and Path(c).exists():
            return c
    raise SystemExit("Chrome not found; set CHROME to the browser binary.")


def main() -> int:
    boards = sys.argv[1:] or BOARDS
    binary = chrome()
    for board in boards:
        page = HERE / f"{board}.html"
        if not page.exists():
            raise SystemExit(f"unknown board: {board}")
        for theme, suffix in THEMES.items():
            target = OUT / f"zora-{board}{suffix}.png"
            subprocess.run([
                binary, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                "--force-device-scale-factor=2", "--window-size=1200,900",
                "--virtual-time-budget=6000", f"--screenshot={target}",
                f"{page.as_uri()}?theme={theme}",
            ], check=True, capture_output=True)
            print(f"wrote {target.relative_to(OUT.parent.parent)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
