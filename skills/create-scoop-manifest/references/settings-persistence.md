# Settings: persist or not

Find where the app writes its settings before you decide. One code search over the upstream repository usually answers it. Search for `BaseDirectory`, `SpecialFolder`, `user.home`, `APPDATA` or the settings file name, then read the load and save code.

| Settings location | Action |
|---|---|
| Outside `$dir` (`%APPDATA%`, `%LOCALAPPDATA%`, `%USERPROFILE%\.app`) | No `persist`. Say in `notes` where the settings live and that uninstall keeps them. Name any cleanup tool that upstream ships. |
| A directory next to the exe | `"persist": "<dir>"`. Scoop creates an empty directory on first install, and that is safe. |
| A file next to the exe that ships in the archive | `"persist": "<file>"`. Scoop moves the shipped file into the persist folder, and that is safe. |
| A file next to the exe that the app creates at first run | Do not use `persist`. Use the copy pattern below. |

## Why `persist` fails for a file created at first run

If neither `$dir\<file>` nor `$persist_dir\<file>` exists, Scoop creates a directory with that name. The app's first save then fails.

Seeding a file in `pre_install` is also unsafe. Apps usually test whether the file exists. If it is absent, they build their defaults in code. An empty file fails to parse, and the app can show an error and exit. A file with `{}` deserializes to constructor defaults, which can differ from the code-built defaults.

## Copy pattern

`pre_uninstall` runs on `scoop update` against the old version folder and on `scoop uninstall`. Both runs set `$dir` and `$persist_dir`. `post_install` restores the files into the new folder.

```json
"post_install": [
    "'A.json', 'B.json' | ForEach-Object {",
    "    if (Test-Path \"$persist_dir\\$_\" -PathType Leaf) { Copy-Item \"$persist_dir\\$_\" \"$dir\\$_\" -Force }",
    "}"
],
"pre_uninstall": [
    "New-Item $persist_dir -ItemType Directory -Force | Out-Null",
    "'A.json', 'B.json' | ForEach-Object {",
    "    if (Test-Path \"$dir\\$_\" -PathType Leaf) { Copy-Item \"$dir\\$_\" \"$persist_dir\\$_\" -Force }",
    "    else { Remove-Item \"$persist_dir\\$_\" -Force -ErrorAction SilentlyContinue }",
    "}"
]
```

- Copy, do not hardlink. `Copy-Item` onto a hardlink of the same file truncates it.
- Mirror deletions with the `else Remove-Item` branch. Without it, a settings file that the user deleted to reset the app comes back from the old copy on the next update.
- List every settings file from the source code. A README can name fewer files than the code writes.
- `notes` can use `$dir` and `$persist_dir`. Scoop substitutes them.

## Round-trip test

If the user asked for a local install, run this test.

1. Install the app, and write a dummy settings file.
2. Uninstall, and make sure that the file is in `$persist_dir`.
3. Install again, and make sure that the file is restored.
4. Delete the file, then uninstall and install. Make sure that the file stays gone.
5. Remove the dummy file.
