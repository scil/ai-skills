"""Write the text of one Espanso prompt trigger to a file, for the console's copy buttons.

Usage: python -X utf8 copy_prompt.py <match-dir> <trigger> <out-file>
  e.g. copy_prompt.py D:\\A\\Scoop\\persist\\Espanso\\.espanso\\match ,,research out.txt

The Espanso files in <match-dir>/_prompts/*.yml stay the only source of each prompt.
The script resolves {{var}} echo variables (local first, then global), removes the $|$ cursor
mark, and writes UTF-8 text without a trailing newline. Needs PyYAML (run it through uv).
Exit 1 when the trigger is not found or a variable cannot be resolved.
"""
import glob
import os
import re
import sys

import yaml

VAR = re.compile(r'\{\{\s*([A-Za-z0-9_]+)\s*\}\}')


def load(match_dir):
    globals_, matches = {}, []
    for path in sorted(glob.glob(os.path.join(match_dir, '_prompts', '*.yml'))):
        with open(path, encoding='utf-8') as f:
            data = yaml.safe_load(f) or {}
        for g in data.get('global_vars') or []:
            if g.get('type') == 'echo':
                globals_[g['name']] = (g.get('params') or {}).get('echo', '')
        matches.extend(data.get('matches') or [])
    return globals_, matches


def resolve(text, scope):
    for _ in range(10):
        new = VAR.sub(lambda m: scope.get(m.group(1), m.group(0)), text)
        if new == text:
            break
        text = new
    left = VAR.findall(text)
    if left:
        raise KeyError(', '.join(sorted(set(left))))
    return text


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        return 1
    match_dir, trigger, out = sys.argv[1:]
    globals_, matches = load(match_dir)
    for m in matches:
        triggers = m.get('triggers') or [m.get('trigger')]
        if trigger not in triggers:
            continue
        scope = dict(globals_)
        for v in m.get('vars') or []:
            if v.get('type') == 'echo':
                scope[v['name']] = resolve((v.get('params') or {}).get('echo', ''), scope)
        try:
            text = resolve(m.get('replace') or '', scope)
        except KeyError as e:
            print(f'[X] {trigger}: unresolved variable {e}')
            return 1
        text = text.replace('$|$', '').rstrip(' ')
        with open(out, 'w', encoding='utf-8', newline='') as f:
            f.write(text)
        print(f'{trigger}: {len(text)} characters')
        return 0
    print(f'[X] Trigger not found: {trigger}')
    return 1


if __name__ == '__main__':
    sys.exit(main())
