<div align="center">

<img src="docs/haze-banner.png" alt="Haze" width="100%"/>

[![Download](https://img.shields.io/badge/Download-stable%2026.12.5-3ddc97?style=for-the-badge&logo=windows&logoColor=062a1b&labelColor=1A1D2A)](https://github.com/imnotfisy/Haze/releases/latest)
[![Website](https://img.shields.io/badge/Website-Haze-8D99AE?style=for-the-badge&labelColor=1A1D2A)](https://imnotfisy.github.io/Haze/)
[![Discord](https://img.shields.io/badge/Discord-Community-5865F2?style=for-the-badge&logo=discord&logoColor=white&labelColor=1A1D2A)](https://discord.gg/kBzXWQevw5)

![Stable](https://img.shields.io/badge/stable-26.12.5-3ddc97?style=flat-square&labelColor=1A1D2A)
![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-8D99AE?style=flat-square&labelColor=1A1D2A)
![Licence](https://img.shields.io/badge/licence-Haze%20Personal%20Use-8D99AE?style=flat-square&labelColor=1A1D2A)

**Your games, in one lightweight Windows launcher.**

Browse your library, launch games, track play time and manage downloads from a clean desktop app.

[Download](#download) · [Features](#features) · [Screenshots](#screenshots) · [In development](#in-development) · [FAQ](#faq)

</div>

## Download

1. Download the Windows installer from the [latest release](https://github.com/imnotfisy/Haze/releases/latest).
2. Run the installer. It installs for your Windows user account.
3. Open the app and select **Sign in with Steam**.

**Requirements** · Windows 10 or 11 (64-bit), Microsoft Edge WebView2 Runtime, and a Steam account. Set your Steam profile's **Game details** to **Public** for library access.

## Features

| | |
|---|---|
| **Library** | Browse, search, sort and filter games. Organize collections, favorites and hidden games, and adjust cover sizes. |
| **Launch and track** | Launch games, follow running sessions and track play time. Add non-Steam games and configure launch options per game. |
| **Epic Games** | See installed Epic games. Connect an Epic account through the optional Legendary helper to browse, install and launch owned games. |
| **Downloads** | Follow Steam and Haze-managed Epic downloads, with progress, history and completion notifications. |
| **Game pages** | View game details, screenshots, achievements, news, collections and launch settings. |
| **Profiles and friends** | Customize your profile and see friends' activity in the Friends panel. Optionally connect Discord and enable Rich Presence. |
| **News and updates** | Read Haze and game news, view the roadmap, and install updates from within the app. |
| **Customisation** | Choose a theme or install a module from the Gallery, GitHub or a file. See [Modules](MODULES.md). |

## Latest release · 26.12.5

- A floating **Playing** pill opens the running game's page.
- Christmas snow settles along the bottom edge of the window.

Earlier 26.12 updates added Epic integration, collection editing, a rebuilt Friends panel and a Downloads page. See the [changelog](CHANGELOG.md) for details.

## In development

**Haze 27.1 is still in development and has not been released.** The new name and icon are planned for 27.1. Follow the [roadmap](roadmap.json) and [Haze website](https://imnotfisy.github.io/Haze/) for updates. The latest stable version is available on [Releases](https://github.com/imnotfisy/Haze/releases/latest).

## Screenshots

<div align="center">
<img src="docs/screenshots/home.png" alt="Home" width="49%"/> <img src="docs/screenshots/library.png" alt="Library" width="49%"/>
<img src="docs/screenshots/game.png" alt="Game page" width="49%"/> <img src="docs/screenshots/settings.png" alt="Settings" width="49%"/>
<img src="docs/screenshots/news.png" alt="News" width="49%"/> <img src="docs/screenshots/profile.png" alt="Profile" width="49%"/>
</div>

## FAQ

<details>
<summary>Does Haze see my Steam password?</summary>

Haze opens Steam's sign-in page in your browser. Your password stays with Steam.

</details>

<details>
<summary>Why is my library empty?</summary>

Set **Game details** to **Public** in Steam privacy settings, then refresh the library.

</details>

<details>
<summary>Where is my data stored?</summary>

Open **Settings → Data and help → Open the data folder**, to open the existing data folder. Existing installations retain their saved data when upgrading.

</details>

<details>
<summary>How do updates work?</summary>

Haze can install updates in place. Choose the stable or beta channel in Settings when available.

</details>

## Help and feedback

- [Report a bug or request a feature](https://github.com/imnotfisy/Haze/issues)
- [Join the Discord community](https://discord.gg/kBzXWQevw5)
- [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

<div align="center">
<sub>Haze is not affiliated with or endorsed by Valve. Steam and the Steam logo are trademarks of Valve Corporation.</sub><br/>
<sub>Licensed under the [Haze Personal Use Licence](LICENSE). See [third party notices](THIRD_PARTY_NOTICES.md) for dependency terms.</sub>
</div>


## Companion project

[Haze Capture](https://github.com/SillyCatty/Haze-Capture) is a separate local-first screen recorder and editor built in Rust and Tauri. It is currently an early development alpha.
