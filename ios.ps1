param([string]$Destination)
$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$zig='.\toolkit\zig-windows-x86_64-0.11.0\zig.exe'
$env:ZIG_GLOBAL_CACHE_DIR=Join-Path (Get-Location) 'zig-cache'
$env:ZIG_LOCAL_CACHE_DIR=Join-Path (Get-Location) 'zig-local'
& $zig clang -target arm64-apple-ios16.4 -fblocks -fno-objc-arc -O2 -fno-objc-exceptions -c mobile\ios\Mooted.m -o Mooted.o
if($LASTEXITCODE -ne 0){throw 'Compile failed'}
node mobile/ios/link-api.cjs
if($LASTEXITCODE -ne 0){throw 'System library declaration step failed'}
& $zig build-exe -target aarch64-ios.16.4 -O ReleaseFast -fno-compiler-rt -fno-strip -headerpad 1000 -femit-bin=MootedIOS Mooted.o -Lioslib -lSystem -lobjc -lUIKit -lWebKit -lFoundation -lCoreFoundation
if($LASTEXITCODE -ne 0){throw 'Link failed'}
node mobile\ios\package.cjs MootedIOS $Destination
if($LASTEXITCODE -ne 0){throw 'IPA packaging failed'}
