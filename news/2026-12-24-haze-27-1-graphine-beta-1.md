---
title: Haze 27.1 Graphine Beta 1 is out
date: 2026-12-24T08:42:21Z
tag: Release
release: v27.1.0-beta.1
---

Haze 27.1 **Graphine Beta 1** is available now as a prerelease. This is the first Haze beta following SteamLite 26.12.5, with the new interface, navigation options, Store page and a lighter background experience.

[Download Graphine Beta 1 on GitHub](https://github.com/imnotfisy/Haze/releases/tag/v27.1.0-beta.1)

## Installer help

If Haze Setup shows **Error opening file for writing** for `Haze\core\account.js`, the following worked on the affected PC.

![Haze Setup error opening core/account.js](https://raw.githubusercontent.com/imnotfisy/Haze/main/news/assets/2026-12-24-haze-27-1-graphine-beta-1-installer.png)

1. Leave the error dialog open, or close Setup if it is already gone.
2. Press **Win + R**, enter `%LOCALAPPDATA%\Haze`, and press Enter.
3. If the **core** folder is missing, create a folder named `core` there. If Haze is installed in a different location, use its installation folder instead.
4. Return to Setup and click **Retry**, or run the installer again.

If the folder already exists and the error persists, close Haze and its installer, restart Windows, then try again. Avoid clicking **Ignore**, since that can leave the installation incomplete. If it still fails, report the exact path and error on [GitHub Issues](https://github.com/imnotfisy/Haze/issues).

## Changelog

The complete 27.1 changes and bug fixes are shown below from the beta release notes.
