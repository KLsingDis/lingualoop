param([switch]$CreateKey, [switch]$Smoke)
$ErrorActionPreference = 'Stop'
if (!$env:ANDROID_HOME) { throw '请设置 ANDROID_HOME' }
$folder = Join-Path $env:LOCALAPPDATA 'LinguaLoop/signing'
$key = Join-Path $folder 'release.p12'
$vault = Join-Path $folder 'password.dpapi'
if (!(Test-Path $folder)) {
    New-Item -ItemType Directory -Path $folder -Force | Out-Null
    $sid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
    icacls.exe $folder /inheritance:r /grant:r "*$($sid):(OI)(CI)F" | Out-Null
    if ($LASTEXITCODE) { throw '无法限制密钥目录访问' }
}
if ((Test-Path $key) -ne (Test-Path $vault)) { throw '签名文件不完整，请从备份恢复' }
try {
    if (!(Test-Path $key)) {
        if (!$CreateKey) { throw '首次发版需显式指定 -CreateKey，更新时请恢复原密钥' }
        $bytes = New-Object byte[] 36
        [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
        $env:LL_SIGN_PASSWORD = [Convert]::ToBase64String($bytes)
        ConvertTo-SecureString $env:LL_SIGN_PASSWORD -AsPlainText -Force | ConvertFrom-SecureString | Set-Content $vault
        keytool -genkeypair -keystore $key -storetype PKCS12 -storepass:env LL_SIGN_PASSWORD -keypass:env LL_SIGN_PASSWORD -alias lingualoop -keyalg RSA -keysize 3072 -validity 12000 -dname 'CN=LinguaLoop, O=LinguaLoop'
        if ($LASTEXITCODE) { throw '密钥生成失败' }
    } else {
        $secure = Get-Content $vault | ConvertTo-SecureString
        $env:LL_SIGN_PASSWORD = [Net.NetworkCredential]::new('', $secure).Password
    }
    $options = @()
    if ($Smoke) { $options += "--smoke" }
    python -X utf8 "$PSScriptRoot/build.py" $key @options
    if ($LASTEXITCODE) { throw '构建或验证失败' }
} finally {
    Remove-Item Env:LL_SIGN_PASSWORD -ErrorAction SilentlyContinue
}
