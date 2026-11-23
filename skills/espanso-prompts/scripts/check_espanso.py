"""Check Espanso prompt match files before asking the user to try them.

Reports: YAML that fails to parse; a trigger that ends with another trigger while lacking
left_word (typing the long one fires both); a trigger that is a prefix of another (the long
one never fires); more than one $|$ cursor marker in a match;
an underscore-prefixed file that no other match file imports (Espanso skips it); a line of
DUP_MIN or more characters repeated across matches (shared text belongs in a global var);
more than TAIL_MAX characters after $|$ once echo global vars are expanded (Espanso reaches
the marker by pressing Left once per character).

Usage: python -I -X utf8 check_espanso.py <match-dir> [<prompt-subdir-glob>]
  e.g. check_espanso.py D:\\A\\Scoop\\persist\\Espanso\\.espanso\\match "_prompts/*.yml"
"""
import re
import sys
from pathlib import Path

import yaml

DUP_MIN = 80
TAIL_MAX = 5


def main():
    match_dir = Path(sys.argv[1])
    pattern = sys.argv[2] if len(sys.argv) > 2 else "**/*.yml"
    files = sorted(match_dir.glob(pattern))
    all_yml = [p for p in match_dir.rglob("*.yml") if "packages" not in p.parts]
    config_dir = match_dir.parent / "config"
    importers = all_yml + (sorted(config_dir.glob("*.yml")) if config_dir.exists() else [])
    problems, matches, echo_vars = [], [], {}

    for f in files:
        try:
            doc = yaml.safe_load(f.read_text(encoding="utf-8")) or {}
        except yaml.YAMLError as e:
            problems.append(f"{f.name}: YAML error: {e}")
            continue
        for v in doc.get("global_vars") or []:
            if v.get("type") == "echo":
                echo_vars[v["name"]] = str(v.get("params", {}).get("echo", ""))
        for m in doc.get("matches", []):
            triggers = m.get("triggers") or [m.get("trigger")]
            for t in filter(None, triggers):
                matches.append((t, f.name, m))
            if str(m.get("replace", "")).count("$|$") > 1:
                problems.append(f"{f.name}: {triggers}: more than one $|$")
        if f.name.startswith("_"):
            imported = any(f.name in p.read_text(encoding="utf-8", errors="replace") for p in importers if p != f)
            if not imported:
                problems.append(f"{f.name}: underscore file imported by nothing, so Espanso never loads it")

    for short, sf, sm in matches:
        for long_, lf, lm in matches:
            if long_ != short and long_.endswith(short) and not (sm.get("left_word") or sm.get("word")):
                problems.append(f"typing {long_!r} ({lf}) also fires {short!r} ({sf}); add left_word: true to {short!r}")
    for short in sorted({t for t, _, _ in matches}):
        for long_ in sorted({t for t, _, _ in matches}):
            if long_ != short and long_.startswith(short):
                problems.append(f"{short!r} is a prefix of {long_!r}: Espanso fires {short!r} first, so {long_!r} never fires; rename one")

    seen = {}
    for t, f, m in {id(m): (t, f, m) for t, f, m in matches}.values():  # once per match, not per trigger
        expanded = re.sub(r"\{\{(\w+)\}\}", lambda x: echo_vars.get(x.group(1), x.group(0)), str(m.get("replace", "")))
        if "$|$" in expanded and len(tail := expanded.split("$|$", 1)[1]) > TAIL_MAX:
            problems.append(f"{t!r} ({f}): {len(tail)} characters after $|$, so Espanso presses Left {len(tail)} times; end the replace with $|$ (block style |-)")
        for line in str(m.get("replace", "")).splitlines():
            line = line.strip()
            if len(line) >= DUP_MIN:
                seen.setdefault(line, []).append(f"{t!r} ({f})")
    for line, where in seen.items():
        if len(where) > 1:
            problems.append(f"repeated in {', '.join(where)}: {line[:60]}...; move it into a global var, or merge whole duplicates with triggers: [...]")

    print(f"{len(matches)} triggers in {len(files)} files; {len({t for t, _, _ in matches})} distinct")
    missing = sorted({t for t, _, m in matches if not (m.get("left_word") or m.get("word"))})
    if missing:
        print("without left_word:", ", ".join(missing))
    print("\n".join(problems) if problems else "no problems")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
