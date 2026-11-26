# Read-only checks of the AI context files on this machine, for the console tab "上下文清理".
# A context file is a file an agent loads or reaches at session start: the global CLAUDE.md (Codex reads it
# through ~/.codex/AGENTS.md), each repo's AGENTS.md / CLAUDE.md, Claude Code auto-memory, and project skill folders.
#
#   -Check size   bytes of global + each repo AGENTS.md against the Codex budget (project_doc_max_bytes, 32 KiB)
#   -Check mem    each auto-memory folder: broken index lines, files missing from MEMORY.md, old files, long index
#   -Check links  paths in backticks in instruction files and memories that no longer exist
#   -Check forks  project skill folders that are copies of a shared skill instead of junctions
#   -Check gate   days since each cleanup (dates in data/context/last-clean.json) plus one count line per check
#   -Mark <item>  record today as the last cleanup of mem | agents | load | garden (the clean prompts run this)
#
# Each check prints a short summary (each output chunk is one Logseq notification) and writes the full list to
# data/context/<check>.txt. Nothing here edits a context file. data/ is git-ignored: it names private repos.
param(
    [string]$Check = '',
    [string]$Mark = '',
    [switch]$Quiet
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)  # paths can hold Chinese

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$skills = Join-Path $root 'skills'
$dataDir = Join-Path $root 'data\context'
$stateFile = Join-Path $dataDir 'last-clean.json'
$repoRoots = 'E:\GitHub\scil', 'E:\GitHub\scil-only-me'
$claudeHome = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { 'E:\A\backup\link\.claude' }
$globalFile = Join-Path $claudeHome 'CLAUDE.md'
$codexConfig = Join-Path $env:USERPROFILE '.codex\config.toml'

# Cleanups and how often each is due (days). Keep in step with the card 多久清理一次 on the page ai-coding.
$cadence = [ordered]@{
    mem    = @{ Days = 30; What = 'memory cleanup (,,ctxmem)' }
    agents = @{ Days = 30; What = 'instruction file review (,,ctxagents)' }
    load   = @{ Days = 90; What = 'loading-system audit (,,ctxload)' }
    garden = @{ Days = 90; What = 'docs garden (,,ctxgarden)' }
}

New-Item -ItemType Directory -Force -Path $dataDir | Out-Null

function Get-Repos {
    foreach ($r in $repoRoots) {
        Get-ChildItem -LiteralPath $r -Directory -ErrorAction SilentlyContinue |
            Where-Object {
                $d = $_.FullName
                @('.git', 'AGENTS.md', 'CLAUDE.md' | Where-Object { Test-Path -LiteralPath (Join-Path $d $_) }).Count -gt 0
            }
    }
}

function Get-MemoryDirs {
    Get-ChildItem -LiteralPath (Join-Path $claudeHome 'projects') -Directory -ErrorAction SilentlyContinue |
        ForEach-Object { Join-Path $_.FullName 'memory' } |
        Where-Object { (Test-Path -LiteralPath $_) -and (Get-ChildItem -LiteralPath $_ -Filter '*.md' -File) }
}

function Write-Report([string]$Name, [string[]]$Lines) {
    $file = Join-Path $dataDir "$Name.txt"
    [IO.File]::WriteAllLines($file, [string[]]$Lines, [Text.UTF8Encoding]::new($false))
    return $file
}

function Show([string]$Summary, [string[]]$Flagged, [string]$Report, [int]$Max = 8) {
    if ($Quiet) { return $Summary }
    Write-Output $Summary
    $Flagged | Select-Object -First $Max | ForEach-Object { Write-Output "  $_" }
    if ($Flagged.Count -gt $Max) { Write-Output "  ... $($Flagged.Count - $Max) more" }
    Write-Output "Full list: $Report"
}

function Check-Size {
    $budget = 32768
    if (Test-Path -LiteralPath $codexConfig) {
        $m = Select-String -LiteralPath $codexConfig -Pattern '^\s*project_doc_max_bytes\s*=\s*(\d+)' | Select-Object -First 1
        if ($m) { $budget = [int]$m.Matches[0].Groups[1].Value }
    }
    $g = if (Test-Path -LiteralPath $globalFile) { (Get-Item -LiteralPath $globalFile).Length } else { 0 }
    $lines = @("Global CLAUDE.md: $g bytes (own limit 4096). Codex budget: $budget bytes for global + repo AGENTS.md.", '')
    $flag = @()
    if ($g -gt 4096) { $flag += "OVER  global CLAUDE.md $g > 4096" }
    foreach ($repo in Get-Repos) {
        foreach ($name in 'AGENTS.md', 'CLAUDE.md') {
            $f = Join-Path $repo.FullName $name
            if (-not (Test-Path -LiteralPath $f)) { continue }
            $item = Get-Item -LiteralPath $f
            $bytes = $item.Length
            if ($name -eq 'AGENTS.md') {
                $sum = $g + $bytes
                $state = if ($sum -gt $budget) { 'OVER' } elseif ($sum -gt $budget * 0.85) { 'NEAR' } else { 'ok' }
                $line = '{0,-5} {1,6} B  (+global {2,6})  {3}' -f $state, $bytes, $sum, $f
            } else {
                # Claude Code has no hard cap, but warns on a very large CLAUDE.md; 40 KB is its warning size.
                $state = if ($bytes -gt 40000) { 'LARGE' } else { 'ok' }
                $line = '{0,-5} {1,6} B                    {2}' -f $state, $bytes, $f
            }
            $lines += $line
            if ($state -ne 'ok') { $flag += $line }
        }
    }
    $report = Write-Report 'size' $lines
    $over = @($flag | Where-Object { $_ -like 'OVER*' }).Count
    $near = @($flag | Where-Object { $_ -like 'NEAR*' -or $_ -like 'LARGE*' }).Count
    Show "size: $over OVER, $near NEAR/LARGE. Codex cuts the end of an OVER file without a warning." $flag $report
}

function Check-Mem {
    $oldDays = 60
    $lines = @(); $flag = @()
    foreach ($dir in Get-MemoryDirs) {
        $project = Split-Path -Leaf (Split-Path -Parent $dir)
        $index = Join-Path $dir 'MEMORY.md'
        $files = @(Get-ChildItem -LiteralPath $dir -Filter '*.md' -File | Where-Object Name -ne 'MEMORY.md')
        $issues = @()
        if (-not (Test-Path -LiteralPath $index)) {
            $issues += 'no MEMORY.md'
            $linked = @()
        } else {
            $text = Get-Content -LiteralPath $index -Raw -Encoding utf8
            $linked = @([regex]::Matches($text, '\]\(([^)\s]+\.md)\)') | ForEach-Object { $_.Groups[1].Value })
            $broken = @($linked | Where-Object { -not (Test-Path -LiteralPath (Join-Path $dir $_)) })
            if ($broken) { $issues += "index points to missing: $($broken -join ', ')" }
            $n = @(Get-Content -LiteralPath $index -Encoding utf8).Count
            if ($n -gt 200) { $issues += "index has $n lines (Claude Code loads the first 200)" }
        }
        $unlisted = @($files | Where-Object { $linked -notcontains $_.Name } | ForEach-Object Name)
        if ($unlisted) { $issues += "not in index: $($unlisted -join ', ')" }
        $old = @($files | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-$oldDays) })
        if ($old) { $issues += "$($old.Count) file(s) unchanged for $oldDays+ days" }
        $line = '{0,3} files  {1}' -f $files.Count, $project
        $lines += $line
        foreach ($i in $issues) { $lines += "      $i"; $flag += "$project : $i" }
    }
    # Broken or unlisted index entries first: they mislead an agent. Old files are only candidates.
    $flag = @($flag | Where-Object { $_ -notmatch 'unchanged for' }) + @($flag | Where-Object { $_ -match 'unchanged for' })
    $report = Write-Report 'mem' $lines
    $projects = @($flag | ForEach-Object { ($_ -split ' : ')[0] } | Sort-Object -Unique).Count
    Show "mem: $(@(Get-MemoryDirs).Count) memory folders, $projects with issues. Old files are only candidates: check each before you delete it." $flag $report
}

function Get-InstructionFiles {
    if (Test-Path -LiteralPath $globalFile) { [pscustomobject]@{ File = $globalFile; Base = $null } }
    foreach ($repo in Get-Repos) {
        foreach ($name in 'AGENTS.md', 'CLAUDE.md') {
            $f = Join-Path $repo.FullName $name
            if (Test-Path -LiteralPath $f) { [pscustomobject]@{ File = $f; Base = $repo.FullName } }
        }
    }
    foreach ($dir in Get-MemoryDirs) {
        Get-ChildItem -LiteralPath $dir -Filter '*.md' -File | ForEach-Object { [pscustomobject]@{ File = $_.FullName; Base = $null } }
    }
}

function Check-Links {
    # A span counts as a path when it is absolute (X:\ or X:/), or relative with a folder separator and a file
    # extension. Spans with placeholders, wildcards, variables or spaces are skipped: they are examples, not paths.
    $abs = '^[A-Za-z]:[\\/]'
    $rel = '^[\w.-]+([\\/][\w.@-]+)+\.[A-Za-z0-9]{1,6}$'
    $skip = '[<>*?$%{}|]|\s|^https?:|^~'
    $lines = @(); $flag = @(); $checked = 0
    $tracked = @{}  # repo -> its tracked files, '/'-separated; a relative path may name a file below any folder
    foreach ($entry in Get-InstructionFiles) {
        $text = Get-Content -LiteralPath $entry.File -Raw -Encoding utf8
        foreach ($m in [regex]::Matches($text, '`([^`\r\n]{3,200})`')) {
            $p = $m.Groups[1].Value.Trim()
            if ($p -match $skip) { continue }
            if ($p -match $abs) { $full = $p }
            elseif ($entry.Base -and $p -match $rel) { $full = Join-Path $entry.Base $p }
            else { continue }
            $checked++
            if (-not (Test-Path -LiteralPath $full) -and -not ($p -match $abs)) {
                if (-not $tracked.ContainsKey($entry.Base)) {
                    $tracked[$entry.Base] = @(& git -C $entry.Base ls-files 2>$null)
                }
                $suffix = '/' + (($p -replace '\\', '/') -replace '^\./', '')
                if ($tracked[$entry.Base] | Where-Object { ('/' + $_).EndsWith($suffix) } | Select-Object -First 1) { continue }
            }
            if (-not (Test-Path -LiteralPath $full)) {
                $line = "{0}  ->  {1}" -f $entry.File, $p
                $lines += $line; $flag += $line
            }
        }
    }
    $flag = @($flag | Sort-Object -Unique)
    $report = Write-Report 'links' (@("Checked $checked path(s); missing:") + $flag)
    Show "links: $($flag.Count) missing of $checked path(s). Some are paths in examples; fix only the real ones." $flag $report
}

function Check-Forks {
    $shared = @{}
    Get-ChildItem -LiteralPath $skills -Directory | ForEach-Object { $shared[$_.Name] = $_.FullName }
    $lines = @(); $flag = @(); $linked = 0
    foreach ($repo in Get-Repos) {
        foreach ($sub in '.claude\skills', '.agents\skills', '.codex\skills') {
            $dir = Join-Path $repo.FullName $sub
            if (-not (Test-Path -LiteralPath $dir)) { continue }
            foreach ($s in Get-ChildItem -LiteralPath $dir -Directory -Force) {
                if (-not $shared.ContainsKey($s.Name)) { continue }
                if ($s.LinkType) { $linked++; continue }
                $mine = Join-Path $s.FullName 'SKILL.md'
                $theirs = Join-Path $shared[$s.Name] 'SKILL.md'
                $same = (Test-Path -LiteralPath $mine) -and
                    ((Get-FileHash -LiteralPath $mine).Hash -eq (Get-FileHash -LiteralPath $theirs).Hash)
                $state = if ($same) { 'COPY-SAME' } else { 'COPY-DIFFERS' }
                $line = '{0,-12} {1}' -f $state, $s.FullName
                $lines += $line; $flag += $line
            }
        }
    }
    $report = Write-Report 'forks' (@("$linked shared skill(s) reached through a junction (ok). Copies:") + $lines)
    $differs = @($flag | Where-Object { $_ -like 'COPY-DIFFERS*' }).Count
    Show "forks: $linked junctions ok, $($flag.Count) copies, $differs differ from the shared skill (fold them back with ,,skfold)." $flag $report
}

function Read-State {
    if (Test-Path -LiteralPath $stateFile) { Get-Content -LiteralPath $stateFile -Raw | ConvertFrom-Json -AsHashtable } else { @{} }
}

function Check-Gate {
    $state = Read-State
    $due = 0
    foreach ($k in $cadence.Keys) {
        $c = $cadence[$k]
        if ($state.ContainsKey($k)) {
            $days = [int]((Get-Date).Date - [datetime]::ParseExact($state[$k], 'yyyy-MM-dd', $null)).TotalDays
            $word = if ($days -ge $c.Days) { $due++; 'DUE' } else { 'ok' }
            Write-Output ('{0,-4} {1,-40} {2} days ago (every {3})' -f $word, $c.What, $days, $c.Days)
        } else {
            $due++
            Write-Output ('{0,-4} {1,-40} never recorded (every {2})' -f 'DUE', $c.What, $c.Days)
        }
    }
    $script:Quiet = $true
    foreach ($c in 'size', 'mem', 'links', 'forks') {
        $summary = & "Check-$c"
        Write-Output ($summary -replace '\. .*$', '.')
    }
    Write-Output "$due cleanup(s) due. Details: the buttons in this tab."
}

if ($Mark) {
    if (-not $cadence.Contains($Mark)) { Write-Output "[X] -Mark must be one of: $($cadence.Keys -join ', ')"; exit 1 }
    $state = Read-State
    $state[$Mark] = (Get-Date).ToString('yyyy-MM-dd')
    $tmp = "$stateFile.tmp"
    [IO.File]::WriteAllText($tmp, ($state | ConvertTo-Json), [Text.UTF8Encoding]::new($false))
    Move-Item -LiteralPath $tmp -Destination $stateFile -Force
    Write-Output "Recorded $Mark = $($state[$Mark]) in $stateFile"
    exit 0
}

switch ($Check) {
    'size'  { Check-Size }
    'mem'   { Check-Mem }
    'links' { Check-Links }
    'forks' { Check-Forks }
    'gate'  { Check-Gate }
    default { Write-Output '[X] -Check must be one of: gate, size, mem, links, forks (or use -Mark <item>)'; exit 1 }
}
exit 0
