# =============================================================================
#  VietVerify - Script Dong Goi Deploy Tu Dong
#  Su dung: Chay script nay SAU KHI da chay "npm run build" thanh cong
# =============================================================================
#
#  CACH SU DUNG:
#  1. Mo PowerShell tai thu muc: d:\ProjectAnhKhoa\vietverify
#  2. Chay lenh: .\package-deploy.ps1
#  (Neu bi loi quyen, chay: Set-ExecutionPolicy RemoteSigned -Scope CurrentUser)
#
# =============================================================================

$ErrorActionPreference = "Stop"

function Write-Success { param($msg) Write-Host "  OK $msg" -ForegroundColor Green }
function Write-Info    { param($msg) Write-Host "  -- $msg" -ForegroundColor Cyan }
function Write-Step    { param($msg) Write-Host "`n>> $msg" -ForegroundColor Yellow }
function Write-Fail    { param($msg) Write-Host "  ERR $msg" -ForegroundColor Red; exit 1 }

# -- Cau hinh duong dan -------------------------------------------------------
$ProjectRoot   = $PSScriptRoot
$StandaloneDir = Join-Path $ProjectRoot ".next\standalone"
$StaticDir     = Join-Path $ProjectRoot ".next\static"
$PublicDir     = Join-Path $ProjectRoot "public"
$PrismaDir     = Join-Path $ProjectRoot "prisma"
$EnvFile       = Join-Path $ProjectRoot ".env"

$Timestamp     = Get-Date -Format "yyyyMMdd_HHmmss"
$OutputDir     = Join-Path $env:USERPROFILE "Desktop\deploy_vietverify"
$ZipFile       = Join-Path $env:USERPROFILE "Desktop\deploy_vietverify_$Timestamp.zip"

Write-Host ""
Write-Host "============================================" -ForegroundColor Magenta
Write-Host "   VIETVERIFY - DONG GOI DEPLOY TU DONG   " -ForegroundColor Magenta
Write-Host "============================================" -ForegroundColor Magenta
Write-Host ""

# -- Buoc 0: Kiem tra dieu kien -----------------------------------------------
Write-Step "Buoc 0: Kiem tra dieu kien..."

if (-not (Test-Path $StandaloneDir)) {
    Write-Fail "Khong tim thay .next\standalone. Ban can chay 'npm run build' truoc!"
}
if (-not (Test-Path $StaticDir)) {
    Write-Fail "Khong tim thay .next\static. Build co the bi loi."
}
if (-not (Test-Path $EnvFile)) {
    Write-Fail "Khong tim thay file .env"
}

Write-Success ".next\standalone : $StandaloneDir"
Write-Success ".next\static     : $StaticDir"
Write-Success ".env             : $EnvFile"

# -- Buoc 1: Don dep thu muc deploy cu ----------------------------------------
Write-Step "Buoc 1: Don dep thu muc deploy cu..."

if (Test-Path $OutputDir) {
    Write-Info "Dang xoa thu muc cu: $OutputDir"
    Remove-Item -Recurse -Force $OutputDir
}
New-Item -ItemType Directory -Path $OutputDir | Out-Null
Write-Success "Da tao thu muc deploy moi: $OutputDir"

# -- Buoc 2: Copy .next\standalone --------------------------------------------
Write-Step "Buoc 2: Copy standalone (server chinh)..."
Write-Info "Nguon: $StandaloneDir"
Write-Info "Dich:  $OutputDir"
Copy-Item -Path "$StandaloneDir\*" -Destination $OutputDir -Recurse -Force
Write-Success "Da copy standalone xong."

# -- Buoc 3: Copy .next\static ------------------------------------------------
Write-Step "Buoc 3: Copy static (CSS/JS Frontend)..."
$DestNextDir = Join-Path $OutputDir ".next"
Write-Info "Nguon: $StaticDir"
Write-Info "Dich:  $DestNextDir\static"
if (-not (Test-Path $DestNextDir)) { New-Item -ItemType Directory -Path $DestNextDir | Out-Null }
Copy-Item -Path $StaticDir -Destination $DestNextDir -Recurse -Force
Write-Success "Da copy static xong."

# -- Buoc 4: Copy public ------------------------------------------------------
Write-Step "Buoc 4: Copy public (hinh anh, favicon)..."
if (Test-Path $PublicDir) {
    Write-Info "Nguon: $PublicDir"
    Copy-Item -Path $PublicDir -Destination $OutputDir -Recurse -Force
    Write-Success "Da copy public xong."
} else {
    Write-Host "  WARN Thu muc public khong ton tai, bo qua." -ForegroundColor DarkYellow
}

# -- Buoc 5: Copy prisma ------------------------------------------------------
Write-Step "Buoc 5: Copy prisma (schema database)..."
if (Test-Path $PrismaDir) {
    Write-Info "Nguon: $PrismaDir"
    Copy-Item -Path $PrismaDir -Destination $OutputDir -Recurse -Force
    Write-Success "Da copy prisma xong."
} else {
    Write-Host "  WARN Thu muc prisma khong ton tai, bo qua." -ForegroundColor DarkYellow
}

# -- Buoc 6: Copy .env --------------------------------------------------------
Write-Step "Buoc 6: Copy file .env..."
Write-Info "Nguon: $EnvFile"
Copy-Item -Path $EnvFile -Destination $OutputDir -Force
Write-Success "Da copy .env xong."
Write-Host "  WARN Nho chinh sua DATABASE_URL trong file .env cho dung moi truong server!" -ForegroundColor DarkYellow

# -- Buoc 7: Tao file ZIP -----------------------------------------------------
Write-Step "Buoc 7: Nen thanh file ZIP..."
Write-Info "Dang nen... (co the mat vai giay)"
Compress-Archive -Path "$OutputDir\*" -DestinationPath $ZipFile -Force
$ZipSize = [math]::Round((Get-Item $ZipFile).Length / 1MB, 2)
Write-Success "Da tao file ZIP: $ZipFile ($ZipSize MB)"

# -- Hoan tat -----------------------------------------------------------------
Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "           HOAN TAT THANH CONG!            " -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host "  File ZIP can gui cho ben server:" -ForegroundColor White
Write-Host "  $ZipFile" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Thu muc deploy (truoc khi zip):" -ForegroundColor White
Write-Host "  $OutputDir" -ForegroundColor Cyan
Write-Host ""

Start-Process explorer.exe -ArgumentList "$env:USERPROFILE\Desktop"
