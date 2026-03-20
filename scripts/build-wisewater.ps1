param(
    [switch]$SkipUi,
    [switch]$SkipTests
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot

function Resolve-Tool {
    param(
        [string]$Name,
        [string[]]$Candidates
    )

    $cmd = Get-Command $Name -ErrorAction SilentlyContinue
    if ($cmd) {
        return $cmd.Source
    }

    foreach ($candidate in $Candidates) {
        if ($candidate -and (Test-Path $candidate)) {
            return $candidate
        }
    }

    throw "Unable to find $Name."
}

$go = Resolve-Tool -Name "go.exe" -Candidates @(
    "D:\tools\go\bin\go.exe"
)

$mingwBin = Resolve-Tool -Name "gcc.exe" -Candidates @(
    "D:\tools\msys64\mingw64\bin\gcc.exe",
    "C:\msys64\mingw64\bin\gcc.exe"
)

$mingwRoot = Split-Path -Parent $mingwBin
$pkgConfig = Resolve-Tool -Name "pkg-config.exe" -Candidates @(
    (Join-Path $mingwRoot "pkg-config.exe")
)

$env:Path = "$mingwRoot;$env:Path"
$env:CC = $mingwBin
$env:CGO_ENABLED = "1"
$env:PKG_CONFIG = $pkgConfig
$env:PKG_CONFIG_PATH = Join-Path (Split-Path $mingwRoot -Parent) "lib\pkgconfig"

Push-Location $repoRoot
try {
    if (-not $SkipUi) {
        Push-Location (Join-Path $repoRoot "modules\ui\web-src")
        try {
            npm run build
        }
        finally {
            Pop-Location
        }
    }

    if (-not $SkipTests) {
        & $go test ./core ./caplets ./tls ./modules/update ./modules/c2 ./modules/ui ./modules/api_rest ./modules/hid ./modules/bt_backend ./modules/bt_br ./modules/bt_le ./modules/bt_android ./modules/bt_plugin ./modules/bt_spoof ./modules/wifi_audit ./modules/ble_audit ./session
    }

    & $go build -o (Join-Path $repoRoot "WiseWater.exe") .
    Write-Host "Built $(Join-Path $repoRoot 'WiseWater.exe')"
}
finally {
    Pop-Location
}
