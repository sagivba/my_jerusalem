$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
& (Join-Path $PSScriptRoot 'prepare-quartz.ps1')
Push-Location (Join-Path $Root '.quartz-runtime')
try {
    $BuildArgs = @($args)
    if (-not ($BuildArgs | Where-Object { $_ -eq '--concurrency' -or $_ -like '--concurrency=*' })) {
        $BuildArgs += @('--concurrency', '1')
    }
    npx quartz build @BuildArgs
} finally { Pop-Location }
