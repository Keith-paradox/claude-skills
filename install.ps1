# Links every skill domain in modes\ into ~\.claude\skills\<domain> on Windows (junctions: no admin rights needed).
#
#   .\install.ps1                link the domains (safe to re-run; `git pull` then updates everything in place)
#   .\install.ps1 -WithClaudeMd  also add the "Team skills" rules block to ~\.claude\CLAUDE.md (replaced on re-run)
#   .\install.ps1 -WithHook      also add the one-line skill-reminder hook to ~\.claude\settings.json (needs node)
#   .\install.ps1 -All           all of the above
#
# If scripts are blocked: powershell -ExecutionPolicy Bypass -File .\install.ps1 -All
param([switch]$WithClaudeMd, [switch]$WithHook, [switch]$All)
$ErrorActionPreference = 'Stop'
if ($All) { $WithClaudeMd = $true; $WithHook = $true }

$repo = $PSScriptRoot
$claudeDir = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME '.claude' }
$dest = Join-Path $claudeDir 'skills'
New-Item -ItemType Directory -Force -Path $dest | Out-Null

foreach ($dir in Get-ChildItem -Directory (Join-Path $repo 'modes')) {
    $target = Join-Path $dest $dir.Name
    if (Test-Path $target) {
        $item = Get-Item $target -Force
        if ($item.LinkType -eq 'Junction' -or $item.LinkType -eq 'SymbolicLink') {
            if ((@($item.Target)[0]).TrimEnd('\') -eq $dir.FullName.TrimEnd('\')) { Write-Output "ok      $($dir.Name)"; continue }
            Write-Output "skip    $($dir.Name): $target already links to $(@($item.Target)[0])"; continue
        }
        Write-Output "skip    $($dir.Name): $target exists and is not a link. Move it away, then re-run to use this repo's $($dir.Name)."
        continue
    }
    New-Item -ItemType Junction -Path $target -Target $dir.FullName | Out-Null
    Write-Output "linked  $($dir.Name)"
}

# Personal files, created once from their templates and never committed.
$envFile = Join-Path $repo '.env'
if (-not (Test-Path $envFile)) { Copy-Item (Join-Path $repo '.env.example') $envFile; Write-Output 'created .env (fill in only the keys you need)' }
$taste = Join-Path $repo 'modes\frontend\design-options\taste.md'
if (-not (Test-Path $taste)) { Copy-Item (Join-Path $repo 'modes\frontend\design-options\taste.template.md') $taste; Write-Output 'created your design taste file' }

if ($WithClaudeMd) {
    $md = Join-Path $claudeDir 'CLAUDE.md'
    $start = '<!-- team-skills:start -->'; $end = '<!-- team-skills:end -->'
    $text = if (Test-Path $md) { [IO.File]::ReadAllText($md) } else { '' }
    $pattern = '(?s)\r?\n?' + [regex]::Escape($start) + '.*?' + [regex]::Escape($end) + '\r?\n?'
    $text = [regex]::Replace($text, $pattern, '')
    $block = [IO.File]::ReadAllText((Join-Path $repo 'templates\CLAUDE.md'))
    $text = $text.TrimEnd() + "`n`n$start`n$block$end`n"
    [IO.File]::WriteAllText($md, $text, (New-Object Text.UTF8Encoding $false))
    Write-Output "updated the Team skills block in $md"
}

if ($WithHook) {
    $node = Get-Command node -ErrorAction SilentlyContinue
    if (-not $node) {
        Write-Output 'skip hook: node not found (install Node.js, then re-run with -WithHook)'
    } else {
        $hooks = Join-Path $claudeDir 'hooks'
        New-Item -ItemType Directory -Force -Path $hooks | Out-Null
        $hook = Join-Path $hooks 'team-skill-reminder.js'
        Copy-Item (Join-Path $repo 'hooks\skill-reminder.js') $hook -Force
        # Passed through the environment: PowerShell 5.1 strips the inner quotes from native-command arguments.
        $env:TEAM_HOOK_CMD = "`"$($node.Source)`" `"$hook`""
        & $node.Source (Join-Path $repo 'hooks\merge-settings.mjs') (Join-Path $claudeDir 'settings.json')
        Remove-Item Env:TEAM_HOOK_CMD
    }
}

Write-Output ''
Write-Output 'Done. Restart Claude Code, then type / to see the domains (frontend, media, engineering, ...).'
Write-Output "Next: install the companion plugins and CLIs you need (README, 'Companion tools')."
