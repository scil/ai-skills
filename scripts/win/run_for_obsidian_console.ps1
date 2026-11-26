# Console entry point for ai-skills (logseq-ops console panel).
# Every console button runs this one file with a key. Each key runs one fixed command, and an unknown key runs nothing.
# Logseq: the panel in the block "my AI coding workflow" on the page "ai-coding" sends  -Button <key>,
# plus  -PathB64 / -PageB64  (base64 of UTF-8 text) for 'ste-lint' and 'panel-check', and  -Registry <name>  for 'src-check'.
# A 'p-<name>' key copies the Espanso prompt ",,<name>" to the clipboard (copy_prompt.py). The other keys run checks;
# the 'ctx-<check>' keys run context-audit.ps1 (tab 上下文清理), which writes its reports only under data/ (git-ignored).
# 'call-docs' / 'call-skill' copy a skill call with arguments ("/project-docs <path> <job>", "$ai-skill-audit <job> <skill>"),
# from  -Job <job> -Agent claude|codex -TargetB64 <base64>.
# Every key only reads, reports, or copies. No key commits, installs, or rewrites a registry (check-sources -Update stays manual).
param(
    [Parameter(Mandatory = $true)][string]$Button,
    [string]$Path = '',
    [string]$PathB64 = '',
    [string]$Page = '',
    [string]$PageB64 = '',
    [string]$Registry = '',
    [string]$Job = '',
    [string]$Agent = 'claude',
    [string]$Target = '',
    [string]$TargetB64 = ''
)
$ErrorActionPreference = 'Stop'
if ($TargetB64) { $Target = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($TargetB64)) }
if ($PathB64) { $Path = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($PathB64)) }
if ($PageB64) { $Page = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($PageB64)) }
$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$skills = Join-Path $root 'skills'
$espansoMatch = 'D:\A\Scoop\persist\Espanso\.espanso\match'
$graphPages = 'E:\GitHub\scil-only-me\Logseq-scil\pages'
$registries = @{
    'audit'            = Join-Path $skills 'ai-skill-audit\references\sources.md'
    'docs-system'      = Join-Path $skills 'project-docs\references\refresh\sources-docs-system.md'
    'instruction-file' = Join-Path $skills 'project-docs\references\refresh\sources-instruction-file.md'
}

function Done {
    $code = if ($null -eq $LASTEXITCODE) { 0 } else { $LASTEXITCODE }
    exit $code
}

function Check-OneLine([string]$Text, [string]$Name) {
    $Text = $Text.Trim().Trim('"')
    if ($Text.Length -lt 1 -or $Text.Length -gt 300 -or $Text -match '[\x00-\x1f]' -or $Text.StartsWith('-')) {
        Write-Output "[X] $Name must be 1-300 characters on one line and must not start with '-'."
        exit 1
    }
    return $Text
}

# The simple-english plugin keeps its linter under a versioned folder. Take the newest version.
function Find-SteLint {
    $base = Join-Path $env:USERPROFILE '.claude\plugins\cache\simple-english\simple-english'
    if (-not (Test-Path -LiteralPath $base)) { $base = 'E:\A\backup\link\.claude\plugins\cache\simple-english\simple-english' }
    $lint = Get-ChildItem -LiteralPath $base -Directory -ErrorAction SilentlyContinue |
        Sort-Object { [version]($_.Name -replace '[^0-9.]', '') } -Descending |
        ForEach-Object { Join-Path $_.FullName 'evals\ste_lint.py' } |
        Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
    if (-not $lint) { Write-Output "[X] ste_lint.py not found under $base"; exit 1 }
    return $lint
}

switch ($Button) {
    { $_ -in 'p-newapp', 'p-borrow', 'p-research', 'p-planopt', 'p-naming', 'p-planpolish', 'p-planreview', 'p-proto', 'p-fix', 'p-go', 'p-review', 'p-codexloop', 'p-gcb', 'p-gca', 'p-commitskip', 'p-main', 'p-clean', 'p-archive', 'p-harvest', 'p-doc-update', 'p-doc-rebuild', 'p-agents', 'p-readme', 'p-note', 'p-logbtn', 'p-skrev', 'p-skgrow', 'p-skrebuild', 'p-skfold', 'p-skrefresh', 'p-hnset', 'p-hnrev', 'p-pmtrev', 'p-pmtmine', 'p-pmtsess', 'p-pmtadd', 'p-handoff', 'p-cclean', 'p-mkscoop', 'p-exanalogy', 'p-exganalogy', 'p-exlayers', 'p-extrace', 'p-exlocate', 'p-exdraw', 'p-exseq', 'p-exfulldraw', 'p-exsocratic', 'p-exteachback', 'p-cn', 'p-exterm', 'p-anki', 'p-akse', 'p-aken', 'p-akmd', 'p-aktsv', 'p-akterm', 'p-ctxmem', 'p-ctxagents', 'p-ctxload', 'p-ctxgarden' } {
        # Copy the Espanso prompt of the trigger ",,<name>" to the clipboard. The Espanso file stays the only source.
        $trigger = ',,' + $Button.Substring(2)
        $out = Join-Path ([IO.Path]::GetTempPath()) "ai-skills-prompt-$PID.txt"
        & uv run --quiet --no-project --with pyyaml python -X utf8 (Join-Path $PSScriptRoot 'copy_prompt.py') $espansoMatch $trigger $out
        if ($LASTEXITCODE) { exit $LASTEXITCODE }
        Set-Clipboard -Value ([IO.File]::ReadAllText($out, [Text.Encoding]::UTF8))
        Remove-Item -LiteralPath $out
        Write-Output 'Copied. Paste it into Claude Code or Codex, then type the subject at the end.'
        exit 0
    }
    'espanso-check' {  # check_espanso.py over the prompt files; PyYAML comes from uv
        Set-Location -LiteralPath (Split-Path -Parent $espansoMatch)
        & uv run --quiet --no-project --with pyyaml python -X utf8 (Join-Path $skills 'espanso-prompts\scripts\check_espanso.py') $espansoMatch '_prompts/*.yml'
        Done
    }
    'ste-lint' {  # simple-english linter on one file or every .md in a folder; prints the total per file
        $Path = Check-OneLine $Path 'Path'
        if (-not (Test-Path -LiteralPath $Path)) { Write-Output "[X] Not found: $Path"; exit 1 }
        $lint = Find-SteLint
        $files = if ((Get-Item -LiteralPath $Path).PSIsContainer) {
            Get-ChildItem -LiteralPath $Path -Filter '*.md' -File -Recurse | Select-Object -ExpandProperty FullName
        } else { @((Resolve-Path -LiteralPath $Path).Path) }
        foreach ($f in $files) {
            $json = & python -X utf8 $lint $f | Out-String
            $total = if ($json -match '"violations_total":\s*(\d+)') { $Matches[1] } else { '?' }
            Write-Output ("{0,4}  {1}" -f $total, $f)
        }
        exit 0
    }
    'panel-check' {  # logseq-ops check-panel.py on one page; takes a page name (a/b) or a page file path
        $Page = Check-OneLine $Page 'Page'
        $file = if ($Page -match '\.md$') { $Page } else { Join-Path $graphPages (($Page -replace '/', '___') + '.md') }
        if (-not (Test-Path -LiteralPath $file)) { Write-Output "[X] Page file not found: $file"; exit 1 }
        & python -I (Join-Path $skills 'logseq-ops\scripts\check-panel.py') $file
        Done
    }
    'skills-status' {  # uncommitted changes in ai-skills, per file
        & git -C $root status --short
        & git -C $root diff --no-ext-diff --stat
        Done
    }
    'src-gate' {  # days since the last refresh of each sources registry; offline
        $due = 0
        foreach ($name in 'audit', 'docs-system', 'instruction-file') {
            $line = & pwsh -NoProfile -File (Join-Path $skills 'project-docs\scripts\check-sources.ps1') -Path $registries[$name] -GateOnly
            if ($LASTEXITCODE -eq 1) { $due++ }
            Write-Output ("{0,-17} {1}" -f $name, $line)
        }
        Write-Output "$due registr(y/ies) due for a refresh."
        exit 0
    }
    { $_ -in 'call-docs', 'call-skill' } {  # copy a skill call with arguments; the argument tables live in each SKILL.md
        $skill, $jobs = if ($Button -eq 'call-docs') { 'project-docs', @('create', 'review', 'update', 'audit', 'adopt', 'garden', 'refresh') }
                        else { 'ai-skill-audit', @('review', 'grow', 'rebuild', 'fold', 'vet', 'eval', 'refresh') }
        if ($Job -and $jobs -notcontains $Job) { Write-Output "[X] Job must be one of: $($jobs -join ', ')"; exit 1 }
        if ($Agent -notin 'claude', 'codex') { Write-Output '[X] Agent must be claude or codex'; exit 1 }
        $Target = $Target.Trim()
        if ($Target.Length -gt 1000 -or $Target -match '[\x00-\x1f]') { Write-Output '[X] Target must be one line of at most 1000 characters.'; exit 1 }
        if ($Button -eq 'call-skill' -and -not $Target -and $Job -ne 'refresh') { Write-Output '[X] Name the skill (and, for grow, the incident after it).'; exit 1 }
        # project-docs takes [<path>] [<job>]; ai-skill-audit takes [<job>] <skill> [incident].
        $words = if ($Button -eq 'call-docs') { @($Target, $Job) } else { @($Job, $Target) }
        $prefix = if ($Agent -eq 'codex') { '$' } else { '/' }
        $text = (@("$prefix$skill") + ($words | Where-Object { $_ })) -join ' '
        Set-Clipboard -Value $text
        Write-Output "Copied: $text"
        exit 0
    }
    { $_ -in 'ctx-gate', 'ctx-size', 'ctx-mem', 'ctx-links', 'ctx-forks' } {  # context-audit.ps1: read-only checks of the AI context files
        & (Join-Path $PSScriptRoot 'context-audit.ps1') -Check $Button.Substring(4)
        Done
    }
    'src-check' {  # fingerprint one registry's sources; reads the network, rewrites nothing
        if (-not $registries.ContainsKey($Registry)) { Write-Output "[X] Registry must be one of: $($registries.Keys -join ', ')"; exit 1 }
        & pwsh -NoProfile -File (Join-Path $skills 'project-docs\scripts\check-sources.ps1') -Path $registries[$Registry]
        Done
    }
    default { Write-Output "Unknown console button: $Button"; exit 2 }
}
if ($LASTEXITCODE) { exit $LASTEXITCODE }
