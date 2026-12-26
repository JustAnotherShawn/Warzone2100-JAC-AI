"""Build a reproducible Warzone 2100 .wz file from this checkout. No game installation needed."""
import argparse
import hashlib
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "pack"
LIMITS = {"wave": (2, 16), "trucks": (2, 10), "factories": (1, 5), "labs": (1, 5),
          "towers": (0, 8), "reserve": (0, 400), "recover": (5, 85), "pace": (40, 150)}
STYLES = set(("general warlord industrialist engineer scientist opportunist strategist wildcard "
              "spearhead pincer vanguard marshal sentinel warden ranger saboteur quartermaster "
              "prospector mechanic architect rocketeer gunner firebrand armorer").split())
SHARED = {"jac/controller.js", "jac/runtime.js", "jac/LICENSE.txt",
          "jac/models/opening.json", "jac/models/tactics.json", "jac/roster.json"}

def require(valid, message):
    if not valid:
        raise ValueError(message)

def unique_keys(pairs):
    result = {}
    for k, v in pairs:
        require(k not in result, "duplicate JSON key " + k)
        result[k] = v
    return result

def read_json(path):
    return json.loads(path.read_bytes(), object_pairs_hook=unique_keys)

def validate(root):
    sub = root / "multiplay/skirmish"
    roster = read_json(sub / "jac/roster.json")
    require(bool(roster) and "random" not in roster, "Random is a selector, not a roster profile")
    expected = set(SHARED)
    seen = set()
    for key in sorted(set(roster) | {"random"}):
        require(re.fullmatch("[a-z]{3,20}", key) and key not in ("constructor","prototype"), "bad id " + key)
        base = "jac_" + key
        expected.update((base + ".js", base + ".json"))
        ai = read_json(sub / (base + ".json"))["AI"]
        name = ai["name"].casefold()
        require(name not in seen and ai["js"] == base + ".js", "conflicting entry " + key)
        seen.add(name)
        script = (sub / ai["js"]).read_text(encoding="utf-8").strip()
        require(script == 'const JAC_ID = "' + key + '";\ninclude("/multiplay/skirmish/jac/controller.js");', "wrong entry script " + key)
        if key == "random":
            continue
        c = roster[key]
        require(c["style"] in STYLES, "unknown style " + key)
        require(c["profile"] in ("general","aggressor","strategist","gambler","survivor","rival"), "unknown profile " + key)
        require(c["plan"] in ("MC","MR","FC","FR"), "unknown opening " + key)
        require(ai["name"] == "JAC " + c["name"] and ai["tip"] == c["tip"], "descriptor differs " + key)
        for k, (low, high) in LIMITS.items():
            require(type(c[k]) is int and low <= c[k] <= high, f"{key}.{k} must be {low} to {high}")
    actual = {f.relative_to(sub).as_posix() for f in sub.rglob("*") if f.is_file() and not f.name.startswith(".")}
    require(actual == expected, f"check missing or unexpected files {actual ^ expected}")
    return [sub / k for k in sorted(expected)]

def build(destination):
    files = {}
    for f in validate(ROOT):
        require(not f.is_symlink() and f.resolve().is_relative_to(ROOT.resolve()), "non-local file")
        files[f.relative_to(ROOT).as_posix()] = f.read_bytes()
    destination.parent.mkdir(exist_ok=True, parents=True)
    with zipfile.ZipFile(destination, "x") as z:
        for n, data in files.items():
            info = zipfile.ZipInfo(n, (2026, 1, 1, 0, 0, 0))
            z.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(destination) as z:
        require(z.testzip() is None and {p: z.read(p) for p in z.namelist()} == files, "archive verification failed")
    print(hashlib.sha256(destination.read_bytes()).hexdigest(), destination.name, destination.stat().st_size, "bytes")

if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("output", type=Path, help="New .wz path")
    build(cli.parse_args().output)
