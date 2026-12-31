# Privacy and local storage

BetterMooted opens the existing [Mooted service](https://mooted.app/). Signing in, sending messages, uploading files and joining calls interact with that service. Its own policies apply. This project is an independent client modification.

## On this device

- The desktop profile stores theme preferences, favorites and player settings. Playlist entries reference local audio paths in `desktop-settings.json`. Removing a track removes the playlist reference, leaving the original file alone.
- Mobile playback uses a separate web view. The player saves local copies of chosen audio in device storage when available. Removing a track deletes that copy. The operating system may clear web-view storage.
- The playlist starts off. It does not send songs to a channel or call. Sharing an attachment in chat is a separate action.
- Local preferences may be shared by different Mooted accounts using the same desktop profile or app installation. Signing out does not necessarily clear them.
- Long Messages prepares a draft locally. Each part is sent using Mooted's regular composer when you choose to send it.

## Sharing a bug report

Remove names, messages, tokens, invite links, local paths, song names, email addresses and other personal information. Never attach a browser profile, settings file or signing key.
