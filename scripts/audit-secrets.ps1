$ErrorActionPreference = 'Stop'

$patterns = @(
  'mailto:[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+',
  'wa\.me/[0-9]{10,}',
  'account_id\s*[:=]\s*["'']?[a-f0-9]{16,}',
  'ghp_[A-Za-z0-9]{20,}',
  'github_pat_[A-Za-z0-9_]{20,}',
  'CLOUDFLARE_API_TOKEN\s*=\s*\S+'
)

$regex = ($patterns -join '|')
$tracked = git ls-files
if (-not $tracked) {
  $tracked = Get-ChildItem -Recurse -File |
    Where-Object {
      $_.FullName -notmatch '\\(node_modules|target|build|dist|\.git|\.astro|\.wrangler)\\' -and
      $_.Name -ne '.dev.vars' -and
      $_.Name -ne 'audit-secrets.ps1' -and
      $_.Extension -notin @('.wasm', '.woff', '.woff2', '.png', '.jpg', '.lock')
    } |
    ForEach-Object { $_.FullName }
}

$matches = $tracked |
  Where-Object { $_ -notmatch 'audit-secrets\.ps1$' -and (Test-Path $_) } |
  ForEach-Object { Select-String -Path $_ -Pattern $regex -ErrorAction SilentlyContinue }

if ($matches) {
  Write-Error "Sensitive data pattern detected in repository files:"
  $matches | ForEach-Object { Write-Output "$($_.Path):$($_.LineNumber): $($_.Line.Trim())" }
  exit 1
}

Write-Output "OK: 0 sensitive patterns found across checked repository files."
