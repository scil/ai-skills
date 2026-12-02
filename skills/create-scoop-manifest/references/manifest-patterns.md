# Scoop manifest patterns

Use these patterns as starting points. Inspect the actual release asset and neighboring manifests before you choose one.

## Package selection

| Asset | Preferred handling | Required evidence |
| --- | --- | --- |
| `.zip`, `.7z`, portable archive | Direct `url` and `hash`. If the archive has one top folder, add `extract_dir` | Archive listing and executable path |
| Squirrel `.nupkg` | Extract the package, commonly from `lib\\net45`. Never assume that directory | Archive listing, executable path, nested root |
| Inno Setup `.exe` | Set `"innosetup": true`. If `innounp -v` cannot read it, use the [Inno Setup silent fallback](#inno-setup-silent-fallback) | Installer positively identified as Inno Setup, and `innounp -v` output |
| NSIS `.exe` | If the 7-Zip listing is one clean app folder, use the [NSIS archive](#nsis-archive). Otherwise run the [Silent NSIS setup](#silent-nsis-setup) | `7z l -ba` listing. For a silent setup, upstream's own silent flags and a tested round trip |
| MSI | Scoop extracts it with lessmsi. Set `extract_dir` from a test install | Test install layout |
| MSIX or appx | Not suited to Scoop. Tell the user | Asset type |
| Raw portable `.exe` | Direct `url`, `hash`, `bin` and `shortcuts`. If the app needs a folder name, set `extract_to` | The file is the runnable application, not an installer |

Prefer portable assets. They leave no registry state and need no external uninstaller. Do not invent silent flags.

A URL fragment such as `#/dl.7z` changes the cached filename. If Scoop cannot infer the type, the fragment forces archive handling. If you use it, keep it in `autoupdate` too.

Detect the installer type from ASCII strings in the whole `.exe`: `Inno Setup`, `Nullsoft`, `Squirrel`, `WixToolset`, `Velopack`. `Inno Setup` can appear after the first 300 KB, so scan the whole file. `scripts/probe.ps1` does this scan.

## Portable archive

```json
{
  "version": "1.2.3",
  "description": "Short factual description",
  "homepage": "https://example.com",
  "license": "MIT",
  "architecture": {
    "64bit": {
      "url": "https://example.com/app-1.2.3-windows-x64.zip",
      "hash": "<sha256>"
    }
  },
  "extract_dir": "app-1.2.3",
  "bin": "app.exe",
  "shortcuts": [
    [
      "app.exe",
      "App"
    ]
  ],
  "checkver": {
    "github": "https://github.com/owner/repo"
  },
  "autoupdate": {
    "architecture": {
      "64bit": {
        "url": "https://example.com/app-$version-windows-x64.zip"
      }
    }
  }
}
```

If the executable is already at the archive root, omit `extract_dir`. For a GUI-only application, omit `bin` unless a command on `PATH` is useful.

## Squirrel package

```json
{
  "version": "1.2.3",
  "description": "Short factual description",
  "homepage": "https://github.com/owner/repo",
  "license": "MIT",
  "architecture": {
    "64bit": {
      "url": "https://github.com/owner/repo/releases/download/v1.2.3/App-1.2.3-full.nupkg#/dl.7z",
      "hash": "<sha256>"
    }
  },
  "extract_dir": "lib\\net45",
  "shortcuts": [
    [
      "app.exe",
      "App"
    ]
  ],
  "checkver": {
    "github": "https://github.com/owner/repo"
  },
  "autoupdate": {
    "architecture": {
      "64bit": {
        "url": "https://github.com/owner/repo/releases/download/v$version/App-$version-full.nupkg#/dl.7z"
      }
    }
  }
}
```

`lib\\net45` is a common Squirrel layout, not a rule. Verify the package. If the local Scoop extractor already recognizes `.nupkg`, the `#/dl.7z` fragment is optional.

## NSIS archive

If the `7z l -ba` listing shows one app folder, use this pattern. Append `#/dl.7z` to the URL so that Scoop extracts the setup with 7-Zip. Remove the `$PLUGINSDIR` folder in `pre_install`, and add `shortcuts`.

7-Zip ignores the setup's logic. It puts every section into one folder, whatever `$INSTDIR` each section uses. These signs in the listing or the `.nsi` script mean the archive will not work:

- The same path appears more than once, for example `$PLUGINSDIR\new.txt` once per section.
- Several apps or a shared runtime land in one root folder.
- The script sets `$INSTDIR` per section, creates junctions (`mklink /J`), or writes registry keys that the app reads.

If you see any of these, use the Silent NSIS setup.

## Silent NSIS setup

Run the real setup in `installer.script`, and run its uninstaller in `uninstaller.script`. Take the flags from upstream: its tests, CI scripts, or winget manifest. NSIS installs with `/S /D=<dir>`. `/D=` must come last, without quotes.

```json
"installer": {
    "script": [
        "$setup = Get-ChildItem \"$dir\\App-*-setup.exe\" | Select-Object -First 1",
        "# WaitForExit, not -Wait: -Wait also waits for every process the setup leaves running",
        "$p = Start-Process $setup.FullName -ArgumentList \"/S /D=$dir\" -PassThru",
        "$p.WaitForExit()",
        "Remove-Item $setup.FullName -Force",
        "if ($p.ExitCode -ne 0) { throw \"Setup failed with exit code $($p.ExitCode)\" }"
    ]
},
"uninstaller": {
    "script": [
        "if (Test-Path \"$dir\\uninstall.exe\") {",
        "    # A copy run with _?= stays in the foreground and can delete the original",
        "    $un = Join-Path $env:TEMP 'app-uninstall.exe'",
        "    Copy-Item \"$dir\\uninstall.exe\" $un -Force",
        "    $p = Start-Process $un -ArgumentList \"/S _?=$dir\" -PassThru",
        "    $p.WaitForExit()",
        "    Remove-Item $un -Force -ErrorAction SilentlyContinue",
        "    if ($p.ExitCode -ne 0) { warn \"Uninstaller exited with code $($p.ExitCode)\" }",
        "}"
    ]
}
```

Three traps, each found in a real round trip:

- `Start-Process -Wait` waits for the whole process tree. If the setup starts background processes, such as engines or tray helpers, `scoop install` hangs after the setup is done. `$p.WaitForExit()` waits for the setup process only.
- An NSIS uninstaller started without `_?=` copies itself to `%TEMP%`, starts the copy, and exits at once. Scoop then deletes the folder while the copy still runs. If you run it with `_?=` from its own folder, it cannot delete `uninstall.exe`, and its last cleanup steps can fail. So run a copy from `%TEMP%` with `_?=<dir>`.
- If a process runs from the app folder, Scoop refuses `scoop uninstall` and `scoop update`. Scoop looks for such processes before `pre_uninstall` and before the uninstaller, so no manifest script can stop the process. If the app leaves background processes, find upstream's stop command and name it in `notes`.

## Inno Setup silent fallback

If `innounp -v` says "corrupted or incompatible version", use this pattern. innounp 2.64 cannot read Inno Setup 6.4 and later.

```json
"installer": {
    "script": [
        "$setup = Get-ChildItem \"$dir\\<Prefix>_*.exe\" | Select-Object -First 1",
        "Start-Process $setup.FullName -ArgumentList @('/VERYSILENT', '/SUPPRESSMSGBOXES', '/NORESTART', '/NOICONS', \"/DIR=`\"$dir`\"\") -Wait -Verb RunAs",
        "Remove-Item $setup.FullName -ErrorAction SilentlyContinue"
    ]
},
"uninstaller": {
    "script": [
        "$unins = Get-ChildItem \"$dir\\unins*.exe\" | Select-Object -First 1",
        "if ($unins) { Start-Process $unins.FullName -ArgumentList @('/VERYSILENT', '/SUPPRESSMSGBOXES', '/NORESTART') -Wait -Verb RunAs }"
    ]
}
```

- If the `.iss` file has `PrivilegesRequired=admin`, keep `-Verb RunAs`. Then say in `notes` that a UAC prompt appears.
- The silent install writes `unins000.exe` into `$dir`.
- `/NOICONS` prevents duplicate Start Menu entries, because Scoop creates its own from `shortcuts`.
- If the setup leaves processes running, replace `-Wait` with `-PassThru` and `$p.WaitForExit()`, as in the Silent NSIS setup.

## A GUI app with a command line

Read the PE subsystem of each `.exe` you plan to put in `bin`. Subsystem 2 is a GUI program, and subsystem 3 is a console program.

For a GUI program, Scoop creates a GUI shim. A GUI shim has no console. Some GUI apps print by attaching to the parent console (`AttachConsole(ATTACH_PARENT_PROCESS)`). If a user types such a command in a terminal, its output is lost. Piped output still works, so a test from Bash with a pipe does not show the problem.

If the app has a command line, write a batch wrapper in `installer.script` and point `bin` at it. A batch file waits for a GUI program and shares its console, so the output arrives in order and the exit code comes back.

```json
"installer": {
    "script": [
        "New-Item \"$dir\\bin\" -ItemType Directory -Force | Out-Null",
        "foreach ($exe in 'AppFolder\\app-cli') {",
        "    Set-Content \"$dir\\bin\\$(Split-Path $exe -Leaf).cmd\" \"@`\"%~dp0..\\$exe.exe`\" %*\" -Encoding Ascii",
        "}"
    ]
},
"bin": "bin\\app-cli.cmd"
```

Test the command in an interactive terminal, not only through a pipe. Use a read-only command from the app's own CLI documentation. A guessed flag can start the GUI.

## Hash handling

- If a release API gives a SHA-256 digest for the exact asset URL, prefer it.
- If the bucket convention stores bare SHA-256 values, strip an API label such as `sha256:`.
- Otherwise download once and run `Get-FileHash -Algorithm SHA256`.
- If upstream publishes a stable, machine-readable digest file, use it as the `autoupdate.hash` URL. For a `<asset>.sha256` file, use `"hash": { "url": "$url.sha256" }`. For a JSON file that holds the digest, add `"jsonpath"`, for example `"$.assets['windows-x86_64'].sha256"`.
- When the selected asset URL changes, recompute the hash. Never copy an installer hash to a portable archive or to another architecture.

## checkver and autoupdate

- Use `"checkver": { "github": "<repo url>" }` for GitHub releases.
- In `autoupdate.url`, replace the version with `$version`. If a `_` or a word character follows it, write `${version}`, for example `App_Setup_${version}_x64.exe`.
- If an `arm64` asset exists, add the `arm64` architecture.
- `checkver.ps1 -ForceUpdate` rewrites the manifest with CRLF line endings. If the bucket uses LF, convert the file back.

## Persistence and install behavior

- Find where the app writes its settings before you add `persist`. Follow [settings-persistence.md](settings-persistence.md).
- Keep install scripts idempotent, and quote `$dir` paths.
- If the manifest performs an external installation, add an uninstaller. A pure archive install normally needs no uninstaller.
- For a framework-dependent app (WinUI 3, the .NET runtime, WebView2), name the runtime in `notes`.

## Common failures

- The URL and the hash refer to different assets.
- `innosetup` remains after the URL changed to `.zip`, `.7z` or `.nupkg`.
- A shortcut or `bin` entry points to an executable that is absent after `extract_dir` is applied.
- `autoupdate` drops a tag prefix, an architecture suffix, a URL fragment or a filename component.
- The manifest tracks stable releases, but GitHub `checkver` selects a prerelease.
- A local installation runs without explicit authorization.
