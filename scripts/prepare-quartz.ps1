$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$Runtime = Join-Path $Root '.quartz-runtime'
$PinFile = Join-Path $Root 'QUARTZ_VERSION'
if (-not (Test-Path $PinFile)) { throw 'Missing QUARTZ_VERSION file' }
$PinnedQuartzVersion = (Get-Content $PinFile -Raw).Trim()
$QuartzVersion = if ($env:QUARTZ_VERSION) { $env:QUARTZ_VERSION } else { $PinnedQuartzVersion }
$VersionFile = Join-Path $Runtime '.template-quartz-version'

$NeedsClone = -not (Test-Path (Join-Path $Runtime '.git'))
if (-not $NeedsClone) {
    if (-not (Test-Path $VersionFile)) { $NeedsClone = $true }
    elseif ((Get-Content $VersionFile -Raw).Trim() -ne $QuartzVersion) { $NeedsClone = $true }
}

if ($NeedsClone) {
    if (Test-Path $Runtime) { Remove-Item $Runtime -Recurse -Force }
    git clone --depth 1 --branch $QuartzVersion https://github.com/jackyzha0/quartz.git $Runtime
    Set-Content -Path $VersionFile -Value $QuartzVersion -Encoding utf8
}

Copy-Item (Join-Path $Root 'quartz-overrides\*') $Runtime -Recurse -Force
Copy-Item (Join-Path $Root 'site.config.json') (Join-Path $Runtime 'site.config.json') -Force
Copy-Item (Join-Path $Root 'content-planning/audits/GEOGRAPHIC-RESEARCH/MY_JERUSALEM_GEOGRAPHIC_VERIFIED_PLACES.json') (Join-Path $Runtime 'city-map-data.json') -Force

# Apply the Hebrew UI fixes to the pinned upstream sources, including on repeat builds.
$HebrewUiPatch = Join-Path $Root 'quartz-overrides/patches/hebrew-ui.patch'
git -C $Runtime apply --reverse --check $HebrewUiPatch 2>$null
if ($LASTEXITCODE -ne 0) {
    git -C $Runtime apply $HebrewUiPatch
    if ($LASTEXITCODE -ne 0) { throw 'Could not apply the Quartz Hebrew UI patch' }
}

$Content = Join-Path $Runtime 'content'
if (Test-Path $Content) { Remove-Item $Content -Recurse -Force }
New-Item -ItemType Directory -Path $Content | Out-Null

Get-Content (Join-Path $Root 'scripts\content-paths.txt') | ForEach-Object {
    $Rel = $_.Trim()
    if ($Rel) {
        $Source = Join-Path $Root $Rel
        if (-not (Test-Path $Source)) { throw "Missing content path: $Rel" }
        Copy-Item $Source (Join-Path $Content $Rel) -Recurse -Force
    }
}
Move-Item (Join-Path $Content '00-Index\Home.md') (Join-Path $Content 'index.md') -Force

if (-not (Test-Path (Join-Path $Runtime 'node_modules'))) {
    Push-Location $Runtime
    try { npm ci } finally { Pop-Location }
}

Write-Host "Quartz runtime ready: $Runtime ($QuartzVersion)"
