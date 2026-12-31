param([string]$Dependencies,[string]$Destination)
$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$env:JAVA_HOME=Join-Path $root 'toolkit\jdk-17.0.21.1+2'
$bin=Join-Path $env:JAVA_HOME 'bin'
$java=Join-Path $bin 'java.exe'
$target=Join-Path $root 'android-build'
$android=Join-Path $root 'mobile\android'
$framework=Join-Path $Dependencies 'android-all-9-robolectric-4913185-2.jar'
$signer=Join-Path $Dependencies 'apksig-8.7.3.jar'
$d8=Join-Path $Dependencies 'r8.jar'
$aapt=Join-Path $root 'toolkit\aapt2.exe'
function Assert-Success {if ($LASTEXITCODE -ne 0){throw "Build tool exited with $LASTEXITCODE"}}
New-Item -ItemType Directory -Force -Path "$target\classes","$target\dex","$android\res\drawable-nodpi" | Out-Null
Set-Location -LiteralPath $target
Copy-Item -LiteralPath "$root\desktop\src\assets\icon.png" -Destination "$android\res\drawable-nodpi\icon.png"
& $aapt compile --dir "$android\res" -o res.zip
Assert-Success
& $aapt link -I $framework -o resources.apk --manifest "$android\AndroidManifest.xml" -A "$root\mobile\assets" res.zip
Assert-Success
& "$bin\javac.exe" -encoding UTF-8 --release 8 -classpath $framework -d classes "$android\MainActivity.java"
Assert-Success
& "$bin\jar.exe" --create --file app.jar -C classes .
Assert-Success
& $java -Xmx640m -cp $d8 com.android.tools.r8.D8 --release --min-api 28 --lib $env:JAVA_HOME --lib $framework --output dex app.jar
Assert-Success
& "$bin\javac.exe" -encoding UTF-8 -cp $signer -d . "$android\PackageApp.java"
Assert-Success
try{
    if(!(Test-Path -LiteralPath 'android-sign.p12')){
        $bytes=New-Object byte[] 30
        [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
        $env:OCEAN_SIGN_PASS=[Convert]::ToBase64String($bytes)
        ConvertTo-SecureString -String $env:OCEAN_SIGN_PASS -AsPlainText -Force | ConvertFrom-SecureString | Set-Content -LiteralPath 'signing.dpapi' -Encoding Ascii
        & "$bin\keytool.exe" -genkeypair -alias ocean -keyalg RSA -keysize 3072 -sigalg SHA256withRSA -validity 10000 -keystore android-sign.p12 -storetype PKCS12 -storepass:env OCEAN_SIGN_PASS -keypass:env OCEAN_SIGN_PASS -dname 'CN=Ocean Edition Personal Build, O=Independent Developer' -noprompt
        Assert-Success
    }else{
        $secret=Get-Content -LiteralPath 'signing.dpapi' | ConvertTo-SecureString
        $env:OCEAN_SIGN_PASS=[Net.NetworkCredential]::new('personal',$secret).Password
    }
    & $java -cp ".;$signer" PackageApp $Destination
    Assert-Success
}finally{
    Remove-Item Env:\OCEAN_SIGN_PASS -ErrorAction SilentlyContinue
}
& $aapt dump badging $Destination | Select-String 'package:|launchable-activity|SdkVersion|uses-permission|application-label'
Assert-Success
