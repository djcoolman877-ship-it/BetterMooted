# Contributing

Please keep each change focused. For a bug report, include the platform and version, how to reproduce it, what happened and what you expected. Use sample messages and remove identifying information from screenshots. See [Security](SECURITY.md) before filing a sensitive report.

## Run the desktop client

Use Windows x64 and Node.js 24. The desktop dependency lock pins Electron and the native push-to-talk package. From the project root run the following in PowerShell.

```powershell
Set-Location desktop
npm ci
npm test
npm start
```

To create a local gallery without connecting to a server, run `node scripts/preview.cjs Midnight-Ocean.html` in the desktop folder. Open the resulting file in a current Chromium browser.

The release installer uses `node -e "require('./scripts/portable.cjs').setup()"` followed by `node scripts/build-windows.cjs` in the desktop directory. Use a fresh staging folder. This route downloads and verifies the pinned runtime and dependencies, then runs Windows tar and the .NET Framework C# compiler. The separate electron-builder configuration produces a different installer.

## Check a change

Run these commands from the repository root. Only the simulated interface tests need jsdom.

```sh
npm install --no-save --package-lock=false --ignore-scripts jsdom@20.0.3
node desktop/test/themes.cjs
node assemble-mobile.cjs
node tests/motion.cjs
node tests/playlist.cjs
node test-mobile.cjs
```

- Edit the themes under `desktop/src/themes`. Treat existing IDs as saved user preferences. Rebuild with `node desktop/scripts/build.cjs`.
- Desktop playback runs in `desktop/src/titlebar-preload.js`. The settings interface lives in `desktop/src/music-panel.js`. The main process owns the file dialog and saved file references.
- Keep the native mobile wrappers separate from the shared chat and music interfaces. Edit the inputs in `mobile`, then rebuild the generated files with `node assemble-mobile.cjs`.
- See [mobile build instructions](docs/MOBILE.md) for Android and iOS. Keep all signing files outside version control.

## Before opening a pull request

1. Include the checks you ran and any platform you could not test.
2. For a visible change, include a screenshot made with sample content. Check narrow screens, keyboard focus and reduced motion.
3. Preserve upstream notices and the AGPL-3.0-only license. Keep build products, profile folders and secrets out of commits.
