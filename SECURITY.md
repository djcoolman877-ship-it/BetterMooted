# Security

Please keep sensitive reports out of public issues and pull requests. If the repository's **Security** tab offers **Report a vulnerability**, use that private channel. Otherwise, open an issue requesting private contact without describing the vulnerability or sharing account data.

For problems in the hosted service, follow the [upstream security policy](https://github.com/MootedAPP/Mooted/security/policy).

## Release integrity

Use the [GitHub Releases page](https://github.com/djcoolman877-ship-it/BetterMooted/releases) and compare downloads with [the v1.2.0 checksums](docs/SHA256SUMS.txt). Windows is unsigned. Android uses a project signing certificate. iPhone requires signing and provisioning through your own Apple development team.

Never commit keystores, certificates with private keys, account secrets, provisioning profiles or local application data. Keep packaged apps in Releases.
