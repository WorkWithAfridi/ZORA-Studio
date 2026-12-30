"""Exercise the distributed CLI in disposable project directories."""
import json
import os
import re
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
CLI = ROOT / "scripts/studio.py"
SKILL = Path(".agents/skills/zora-studio")
AGENT_ENTRIES = (
    SKILL / "SKILL.md",
    Path(".claude/skills/zora-studio/SKILL.md"),
    Path(".cursor/rules/zora-studio.mdc"),
    Path(".github/instructions/zora-studio.instructions.md"),
    Path(".windsurf/rules/zora-studio.md"),
    Path(".clinerules/zora-studio.md"),
    Path("GEMINI.md"),
)


def run(script, *args, directory, expect=0):
    result = subprocess.run(
        [sys.executable, str(script), *map(str, args)],
        cwd=directory,
        capture_output=True,
        text=True,
        encoding="utf-8",
        env={**os.environ, "PYTHONUTF8": "1"},
    )
    if result.returncode != expect:
        raise AssertionError(f"{args}: expected {expect}, got {result.returncode}\n{result.stdout}{result.stderr}")
    return result.stdout


def main():
    with TemporaryDirectory(prefix="studio-smoke-") as folder:
        project = Path(folder) / "Project with spaces"
        project.mkdir()
        run(CLI, "install", ".", "--agents", "all", "--dry-run", directory=project)
        assert not list(project.iterdir()), "dry run wrote files"
        run(CLI, "install", ".", "--agents", "all", directory=project)
        assert all((project / path).is_file() for path in AGENT_ENTRIES)
        installed = project / SKILL / "scripts/studio.py"
        run(installed, "doctor", directory=project)
        run(installed, "init", ".", directory=project)
        run(installed, "init", ".", directory=project)
        run(installed, "check", ".", "--strict", directory=project)

        product_tokens = project / "docs/design/tokens.json"
        baseline = product_tokens.read_text(encoding="utf-8")
        assert baseline == (ROOT / "tokens/tokens.json").read_text(encoding="utf-8")
        data = json.loads(baseline)
        run(installed, "tokens", "--tokens", product_tokens, "--out", "export", directory=project)
        expected = {
            p.name: p.read_bytes().replace(b"\r\n", b"\n")
            for p in (ROOT / "tokens/dist").iterdir()
            if p.is_file()
        }
        assert len(expected) == 6
        assert {p.name: p.read_bytes() for p in (project / "export").iterdir()} == expected

        data["themes"]["light"]["text"] = data["themes"]["light"]["canvas"]
        product_tokens.write_text(json.dumps(data), encoding="utf-8")
        run(installed, "contrast", "--tokens", product_tokens, directory=project, expect=1)
        run(installed, "check", ".", "--strict", directory=project, expect=1)
        del data["themes"]["light"]["text"]
        product_tokens.write_text(json.dumps(data), encoding="utf-8")
        run(installed, "contrast", "--tokens", product_tokens, directory=project, expect=1)

        data = json.loads(baseline)
        data["themes"]["light"]["infoSoft"] = "#000000FF"
        product_tokens.write_text(json.dumps(data), encoding="utf-8")
        audit = run(installed, "contrast", "--tokens", product_tokens, directory=project, expect=1)
        assert any("infoSoft over surface" in row and "FAIL" in row for row in audit.splitlines())

        data["themes"]["light"]["selection"] = "#00FF001F"
        product_tokens.write_text(json.dumps(data), encoding="utf-8")
        audit = run(installed, "check", ".", "--strict", directory=project, expect=1)
        assert "light/selection must be grayscale" in audit
        run(installed, "tokens", "--tokens", product_tokens, "--out", "invalid", directory=project, expect=1)
        assert not (project / "invalid").exists()

        agents = project / "AGENTS.md"
        agents.write_text("Project-owned instructions\n", encoding="utf-8")
        run(installed, "init", ".", "--stage-conflicts", directory=project, expect=1)
        assert agents.read_text(encoding="utf-8") == "Project-owned instructions\n"
        staged = project / "AGENTS.md.studio-new"
        assert staged.is_file()
        staged.write_text("Local merge in progress", encoding="utf-8")
        run(installed, "init", ".", "--stage-conflicts", directory=project, expect=1)
        assert staged.read_text(encoding="utf-8") == "Local merge in progress"

        offline = Path(folder) / "Offline"
        offline.mkdir()
        (offline / "GEMINI.md").write_text("Local Gemini instructions", encoding="utf-8")
        run(ROOT / "install-zora-studio.py", "--agents", "all", directory=offline, expect=1)
        assert not (offline / SKILL).exists(), "install with conflicts wrote payload files"
        (offline / "GEMINI.md").unlink()
        run(ROOT / "install-zora-studio.py", "--agents", "all", directory=offline)
        assert all((offline / path).is_file() for path in AGENT_ENTRIES)
        run(offline / SKILL / "scripts/studio.py", "doctor", directory=offline)
    check_showcase_theme()
    print("ZORA smoke checks passed.")


def check_showcase_theme():
    """The showcase boards copy theme values into CSS; keep them in step with the token source."""
    css = (ROOT / "docs/images/source/showcase.css").read_text(encoding="utf-8")
    themes = json.loads((ROOT / "tokens/tokens.json").read_text(encoding="utf-8"))["themes"]
    aliases = {"soft": "positiveSoft", "fill": "positiveFill"}
    for name, roles in themes.items():
        marker = f':root[data-theme="{name}"] {{'
        assert marker in css, f"showcase.css has no {name} theme block"
        block = css.split(marker, 1)[1].split("}", 1)[0]
        for decl in filter(None, (d.strip() for d in block.split(";"))):
            var, value = (part.strip() for part in decl.split(":", 1))
            key = var.removeprefix("--")
            key = aliases.get(key, re.sub(r"-(\w)", lambda m: m.group(1).upper(), key))
            assert key in roles, f"showcase.css {name}: unknown role {var}"
            assert value.upper() == roles[key].upper(), (
                f"showcase.css {name} {var} is {value}; tokens.json {key} is {roles[key]}"
            )


if __name__ == "__main__":
    main()
