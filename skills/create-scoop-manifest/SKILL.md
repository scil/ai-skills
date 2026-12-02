---
name: create-scoop-manifest
disable-model-invocation: true
description: Create, update, and validate Scoop package manifests (`.json`) for Windows applications. Use it to add an app to a Scoop bucket, or to package a GitHub release or other Windows download for Scoop. Use it also to repair a manifest's URL, hash or extraction rules, or to add `checkver` and `autoupdate`.
---

# Create Scoop Manifest

Create a maintainable manifest from verified release facts, then validate the JSON, package layout, hash, and update rules. Origin: [`readme.md`](readme.md).

## Workflow

1. Inspect the target.
   - Read the bucket's instructions (`AGENTS.md`, `README.md`) and neighboring manifests before you edit. The bucket's instructions own its style, key order, line endings and commit messages.
   - Read `git status`, and preserve unrelated worktree changes.
   - Derive the app ID and filename from bucket conventions. Use lowercase unless the bucket consistently does otherwise.
   - Manifest creation authorizes you to research releases, download assets for inspection or hashing, and write the requested JSON. Do not install, uninstall, launch or replace an existing app unless the user also requests it.

2. Resolve release facts from primary sources.
   - For a GitHub release, run `pwsh -NoProfile -File <skill-dir>/scripts/probe.ps1 <owner>/<repo>`. In one run it prints the tag, the assets, the repository license and any `.sha256` assets. It also prints the installer type and the SHA-256 of the primary Windows asset. Pass `-Asset <substring>` to pick a different asset.
   - Prefer the vendor's release page, API, digests, license and source repository.
   - Select the latest stable release unless the user requests a prerelease, nightly or pinned version.
   - Record the exact version, tag, asset name, architecture, download URL, size and upstream digest.
   - Map `x64`, `x86_64` and `amd64` to Scoop `64bit`. Map `x86` and `ia32` to `32bit`. Map `aarch64` and `arm64` to `arm64`.

3. Choose and inspect the package.
   - If upstream provides a portable archive, prefer it.
   - Otherwise inspect the `.nupkg`, Inno Setup, MSI, NSIS or other installer. Do not guess its internal layout or silent flags. For an installer, read upstream's packaging script, tests or winget manifest for the flags.
   - List archive contents, and make sure that you know the executable, `extract_dir`, shortcut target, CLI entry points and portable data directory.
   - Choose the pattern from [references/manifest-patterns.md](references/manifest-patterns.md).
   - Find where the app writes its settings, and decide on `persist` with [references/settings-persistence.md](references/settings-persistence.md).

4. Build the manifest.
   - Match the target bucket's indentation, field ordering and architecture structure.
   - Use the version without a leading release-tag `v` unless the upstream version genuinely includes it.
   - If the upstream SHA-256 digest belongs to the exact selected asset, use it. Otherwise download the asset and compute its hash.
   - Include an accurate `description`, `homepage` and SPDX `license`.
   - Add only verified `bin`, `shortcuts`, `persist`, extraction and install or uninstall behavior.
   - Add `checkver` and `autoupdate` whenever releases are discoverable. Make sure that the autoupdate URL reproduces the selected asset name for a different version.
   - After a change to an incompatible asset type, remove the old hash, `innosetup`, `extract_dir` and install script.

5. Validate before you report completion.
   - Parse the JSON, and run the bundled validator:

     ```powershell
     pwsh -File <skill-dir>/scripts/validate_manifest.ps1 -Path <manifest-path> -Checkver
     ```

   - If the manifest intentionally has no `checkver`, or Scoop is unavailable, omit `-Checkver`.
   - Compare archive paths with the real extracted package, especially for nested `.nupkg` layouts.
   - For a manifest that runs an installer or uninstaller script, offer the user a local round trip: install, inspect, uninstall, inspect again. The validator does not catch a hung install, a silent shim or a refused uninstall.
   - If the user explicitly requested a local install, run `scoop install <absolute-manifest-path>`. Pipe its output to `Select-Object -Last 15`, because the Scoop update log is long. Then make sure that:
     - The installed version, the executable and the shortcuts exist.
     - Each `bin` command prints its output in an interactive terminal, not only through a pipe.
     - `scoop uninstall` leaves no app folder, shim, registry key, Start Menu entry or running process.
   - Do not launch the GUI unless asked.
   - Review the final Git diff, and make sure that only intended files changed.

## Completion report

Report the manifest path, packaged version and architecture, selected upstream asset, validation performed, and installation state. Name any upstream limitation, unverified silent installer behavior, external application-data path, or pre-existing dirty bucket state.
