<p align="center"><img src="docs/header.svg" width="100%" alt="BetterMooted · Ocean Edition. Midnight Ocean under a moonlit sky."></p>

<p align="center">
  <strong>An unofficial Mooted client with 101 themes, a local playlist and Long Messages.</strong>
</p>
<p align="center">
  <a href="https://github.com/djcoolman877-ship-it/BetterMooted/releases/tag/v1.2.0"><b>Download v1.2.0</b></a> &nbsp; · &nbsp;
  <a href="docs/INSTALL.md">Install guide</a> &nbsp; · &nbsp;
  <a href="CHANGELOG.md">What's new</a> &nbsp; · &nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

## Get the app

| Platform | File | What to expect |
| --- | --- | --- |
| Windows x64 | [Full installer](https://github.com/djcoolman877-ship-it/BetterMooted/releases/download/v1.2.0/Mooted-1.2.0.exe) | Includes the desktop runtime, themes, performance improvements, Long Messages and Playlist. Unsigned. |
| Android 9+ | [APK](https://github.com/djcoolman877-ship-it/BetterMooted/releases/download/v1.2.0/Mooted-1.2.0.apk) | Experimental. Signed with a project key. Use an up-to-date Android System WebView. |
| iPhone, iOS 16.4+ | [Unsigned IPA](https://github.com/djcoolman877-ship-it/BetterMooted/releases/download/v1.2.0/Mooted-1.2.0-unsigned.ipa) · [Xcode project](mobile/ios/Mooted.xcodeproj) | Experimental. Requires Apple signing and provisioning before installation. |

The phone builds use the system web view. Both passed simulated interface tests. They still need testing on physical devices. See [installation and verification](docs/INSTALL.md) for platform details and [SHA-256 checksums](docs/SHA256SUMS.txt).

## Find your theme

Download the [offline theme gallery](https://github.com/djcoolman877-ship-it/BetterMooted/releases/download/v1.2.0/Midnight-Ocean.html) and open the HTML file in a browser. Try all 101 palettes against a sample conversation without signing in.

![Midnight Ocean, Night Rider, Arctic Tide and Peach Fizz palette samples](docs/palettes.svg)

On Windows, click **Themes** or press **Ctrl+Shift+Y**. Search by name, heart a favorite, or select **Reset** to restore your account colors. Midnight Ocean includes a motion switch. The waves pause while you're typing or scrolling and respect reduced motion.

## Make it yours

| Feature | Windows | Android and iPhone |
| --- | --- | --- |
| Themes and Long Messages | Settings → Windows settings | Customize |
| Music player | Settings → Windows settings → Playlist | Playlist tab |
| Split a long draft | Press **Ctrl+Shift+L** or use **Split message** | Tap **Split message** |

**Playlist** starts empty and off. Choose **Add music**, select your own audio, then switch it on. Reorder tracks, adjust the volume, seek, skip or repeat. Removing a track keeps your original file. Windows saves file locations. The phone player stores local copies when storage is available.

**Long Messages** lets you review a draft in smaller parts. You send each part yourself through the regular composer. Mooted’s limits and server permissions still apply.

## Build and test

Start with the [development guide](CONTRIBUTING.md). The [desktop folder](desktop) contains the Electron client and Windows installer. The [mobile folder](mobile) holds the native Android and iPhone wrappers, shared UI and Xcode project. See [mobile build instructions](docs/MOBILE.md) for the toolchains.

[Report a bug](https://github.com/djcoolman877-ship-it/BetterMooted/issues/new/choose) · [Privacy](PRIVACY.md) · [Security](SECURITY.md) · [License](LICENSE)

BetterMooted is an independent modification of [Mooted Desktop](https://github.com/MootedAPP/Mooted/tree/b02c8284d603bb555196e5b5c7d4b317e18b420b/Mooted-Desktop). It connects to the existing Mooted service. The project is unaffiliated with Mooted. Code is licensed under AGPL-3.0-only. See [credits](NOTICE.md).
