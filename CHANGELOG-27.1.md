# Haze 27.1.1 Graphine — Bugfix Update

2 January 2027 · Windows x64

## Haze updates

- Fixed a problem where Haze could close after downloading an update without opening Setup. Haze now waits for Windows to confirm that Setup has started.
- Setup waits for the updater to exit before replacing files. If Windows blocks the launch, you can retry from Haze without downloading the installer again.
- Haze checks the installer again before opening it. If the file has changed or disappeared, Haze asks you to download a fresh copy.

## Haze Originals

- Installed Originals now check their repository’s `version.json` at startup and every 15 minutes. Haze downloads and installs newer versions automatically. First installs still require your approval.
- Updates wait until you finish playing. Haze checks the ZIP size and SHA-256, extracts it to a temporary folder and keeps the previous installation as a recovery copy.
- Added **Auto-update Haze Originals** under **Settings → Updates**. Turn it off to update manually from the game page.
- Added download progress and update status to the library and game pages. Updated the bundled release information for **CinderTether: Reforged** to v2.0.0.

## Library

- Redesigned list view with sortable headings, aligned columns, quick favorites, clearer selection and a menu on every row. Less important columns hide as the window gets narrower.
- Fixed the banner shading the first rows and placeholder letters getting clipped when cover art is missing.
- Fixed large and grouped libraries losing games at the end of the list. Games in multiple collections appear once in grouped view. A collection named **Uncategorized** now works correctly.
- Large libraries render only the rows near the viewport to reduce work while scrolling.

## Navigation and panels

- Fixed News shifting sideways after opening with left navigation.
- **Show account name** is now exclusive to the top bar. Choosing the left sidebar turns it off and disables the setting.
- Friends and Notifications now slide and fade out smoothly when closed. Both respect reduced motion.
- Returning from a Store game page restores the previous scroll position, sort order and featured offer.
- Library backups now preserve the navigation layout, banner shading, notification position and activity chart colors.

# Haze 27.1.0 Graphine

1 January 2027 · [Full changelog since SteamLite 26.12.5](https://github.com/imnotfisy/Haze/releases/download/v27.1.0/CHANGELOG-27.1.0-FINAL.md)

# Haze 27.1.0-beta.3

## Game pages

- Redesigned game pages with a full artwork header, readable titles, and clearer play, favorite, collection and folder controls.
- Added an overview with play statistics, game details and personal notes. Sections remain available for installed games.
- Improved the layout on smaller windows and kept screenshot galleries accessible from the overview.

## Setup and updates

- Release builds now require the Haze Setup wrapper, preventing an unintended plain installer from being packaged.
- Setup falls back to the native installer if its WebView cannot start. Automatic updates still run in update mode.
- Fixed installer process monitoring when Windows reports a process error.

# Haze 27.1 Graphine — Beta 2

Beta 2 brings back Steam account switching on Windows and gives Haze a new update window. If you’re on Beta 1, you’ll see the new window the next time Haze finds an update after installing Beta 2.

## Steam accounts

- **Switch in Steam** is back in Account and the profile menu. Haze shows which account is active in Steam and which profiles are available only in Haze.
- The confirmation window now has a solid background and explains what happens when Steam restarts. Close any running Steam game first. Downloads may pause, and Steam may ask you to sign in or enter a Steam Guard code.
- Haze waits for Steam to confirm the new account before switching the linked Haze profile. Steam starts quietly, and switching focus between Haze and other apps leaves Steam’s windows alone.

## Update window

- Compare your installed version with the new build, including the beta number and download size when available.
- Open individual sections of long release notes or expand them all. The update buttons stay visible while you scroll.
- Hide a download and follow its progress from a compact indicator. Select it to reopen the window.

## Fixes

- A failed download now shows an error and a retry button. If the installer fails to open, you can try opening it again without downloading it twice.
- Repeated clicks no longer start duplicate downloads. Progress uses the signed installer size when the server omits the file length.
- Closing the update window with Escape returns focus to **Check now** when you opened it from Settings.
- Fixed the post-update link for numbered beta releases so it opens the correct GitHub release.

# Haze 27.1 Graphine — Beta 1

The next Haze update brings a redesigned interface, a choice of navigation layouts, a new Store page and a smoother way to explore your library. These notes describe the development build and may change before release.

## Interface and navigation

- **A redesigned interface.** Home, Library, game pages, News, Downloads, Store, Settings, Account and Profile have a refreshed look with cleaner surfaces and more consistent controls.
- **Custom window chrome.** Haze keeps its own title bar, window controls and draggable areas without the native Windows title bar.
- **Top or left navigation.** Choose a top bar or a compact left sidebar in Settings. The sidebar reveals labels on hover or keyboard focus, and the selection moves smoothly between tabs.
- **Smoother navigation motion.** The dock animates when switching layouts. Selection movement, dragging, page changes, menus and drawers have more relaxed easing and spring motion.
- **A custom search pill.** Open search from the title bar or press Ctrl+K to find games, pages and collections. The search expands without squeezing the top navigation.
- **Headers that follow your scroll.** On supported pages, the title moves into a compact pill as you scroll. The description fades away, and the pill takes you back to the top.
- **Better Back navigation.** Back appears when there is a previous page. In sidebar mode it sits below the logo, and it returns to the previous view.
- **Social shortcuts.** Open the Haze Discord and TikTok from the navigation area.
- **New loading screens.** A graphite backdrop, Haze mark and subtle activity bar appear on startup and while applying changes. The logo stays still.
- **New vertical scrollbars.** Side scrollbars have slim rounded rails, textured grips and brighter hover states. Horizontal scrollers retain their existing controls.
- **A guided introduction.** An interactive first-run tour opens with “New year? New me”, introduces the new layout and lets you try both navigation positions. It can be replayed from Settings.

## Library and game pages

- **Refreshed Home and Library.** Browse game artwork in updated shelves and grids, with side arrows for horizontal shelves and smooth scrolling.
- **Improved game pages.** Updated banners blend into the page, with clearer game information, launch controls and navigation.
- **Screenshot galleries.** Scroll through up to ten recent local screenshots on a game page with a custom horizontal bar. Open the Screenshots heading to browse the full gallery and choose an additional screenshot folder.
- **Image viewing.** Screenshots and store previews open in an animated viewer with zoom, pan, reset and previous/next controls.
- **More launcher support.** Haze can detect installed Riot Games, Battle.net and Xbox titles and launch them through their respective clients where supported.
- **Haze Originals.** CinderTether: Reforged appears in its own library section with its artwork and creator name. Haze can download, verify, extract, install and update the release, keeping the previous installation as a recovery copy.
- **Artwork and profile fixes.** Game covers try alternative Steam artwork addresses and resolve missing assets. Steam profile names and pictures refresh periodically while the app is active.

## Stores

- **A dedicated Store page.** Switch between Steam, Epic Games, GOG, Ubisoft, EA, Xbox and Battle.net using a custom expanding selector with monochrome logos.
- **Store-specific search.** The top search searches the selected store while you are on the Store page. Featured offers and store changes animate between views.
- **Steam deals first.** Steam shows discounted games. Epic shows currently free games followed by discounted titles when its feeds are available.
- **Store availability.** Some stores use a limited third-party deals feed or open their own search in the browser. Offers and availability depend on the provider.

## Friends, profiles and notifications

- **Refreshed Account and Profile pages.** Account details, profile controls and sharing settings use the updated interface.
- **Improved Friends drawer.** Search friends, switch between Online, All, Haze, Shared and Activity, and see games your friends are playing. The refresh button is round and the drawer closes with a complete fade.
- **Friend profiles and activity.** View shared games and available Haze profiles. Activity records changes observed during friend-list refreshes.
- **Notification Center.** Notifications and Weekly Wrapped live together behind the bell. Weekly Wrapped summarizes recorded play time and top games and can be saved as a PNG.
- **Session recaps.** Completed sessions can show a recap, with related activity available in notifications.

## News and settings

- **Refreshed News.** Browse featured announcements, searchable posts and the roadmap in the updated layout.
- **Simpler appearance settings.** The current interface uses the default theme. The navigation layout and motion options are available in Settings.
- **A simpler navigation list.** The separate Stats tab is gone. Weekly Wrapped is available from Notifications.
- **Library backups.** Export and restore favorites, hidden games, collections, notes and preferences. Restore validates the backup and saves a recovery copy first. Account credentials are excluded.

## Performance and fixes

- **Performance mode.** Disable motion, visual effects and background decoration while keeping core library and launch controls available.
- **Lighter background behavior.** Motion and blur are reduced while games run, with less frequent background polling. Reduced Motion also follows the Windows preference.
- **Smoother scrolling and dragging.** Scroll targets and draggable controls ease toward their destinations, with responsive feedback during interaction.

## Bug fixes

### Navigation and layout

- Fixed the Settings scrollbar jumping as the header collapsed. Settings now uses a stable page scroll range in both navigation layouts.

- Fixed the search pill compressing the top navigation when it expands.
- Fixed missing sidebar labels and labels appearing as detached pills beside their icons.
- Fixed hover highlighting that obscured the sidebar’s selected state.
- Fixed the sidebar outline leaving square corners or stray lines when the pointer leaves the first or last button.
- Fixed the outline cutting across the selected button during hover and shrink animations.
- Fixed the sidebar selection snapping back before moving to the next button. Its position and shape now follow the pointer smoothly.
- Fixed selection dragging on the top bar and sidebar, including delayed movement and releasing the selection.
- Fixed Back doing nothing on game pages. In left navigation mode, Back appears below the logo only when there is a previous page.
- Fixed page-title transitions that showed a second blurred title in the corner. The heading now moves toward the compact pill as you scroll.
- Fixed the unwanted blur along the top of the window and improved the home banner’s fade into the page.
- Fixed horizontal clipping on the BeamNG.drive card and replaced the visible shelf scrollbar with side arrows.
- Fixed scrolling from a previous page continuing after navigation.

### Drawers, controls and motion

- Fixed Friends and Notifications drawers disappearing before their closing fade reached zero opacity.
- Made the Friends refresh button round and centred its icon.
- Fixed abrupt changes when switching between top and left navigation.
- Improved interrupted animations so a new interaction can proceed while an earlier transition settles.
- Fixed stiff toggle movement during dragging. The thumb follows the pointer with a small delay and stretches while pulled.
- Corrected scroll and drag easing so movement settles smoothly and stops when a new interaction takes over.
- Removed the spinning ring around the loading logo. Only the activity bar animates.

### Stores and game pages

- Fixed the store selector opening as a separate menu. The pill now expands in place to reveal the other stores.
- Fixed the store arrow rotating incorrectly and replaced the square-backed store icons with monochrome logos.
- Fixed missing transitions when switching stores and featured offers.
- Fixed store search using library results while browsing a store.
- Prevented outdated store responses from replacing results after switching stores or search terms.
- Fixed screenshot strips stopping after the first few images. The custom bar scrolls through the ten most recent captures.
- Fixed screenshot and store-preview headings lacking access to the full gallery. The viewer now opens with an animation and supports zooming and panning.
- Fixed missing game covers by trying alternate artwork addresses and requesting exact Steam assets when needed.
- Fixed non-Steam game artwork mapping on game pages.

### Accounts, data and runtime

- Fixed the title-bar avatar remaining stale after a Steam profile picture change. Account details refresh on focus and periodically while the app is active.
- Fixed overlapping account refreshes and preserved cached profile details when Steam is unavailable.
- Fixed duplicate artwork resolution requests for the same game.
- Fixed WebView2 discovery when the Edge browser was removed and a separate WebView2 Runtime remained installed. Haze also checks standard system and user runtime locations.
- Reduced rendering and background work when the window is inactive. Minimized or hidden windows can suspend the WebView while the core continues tracking games and downloads.

## Security and licensing

- **Signed updates.** Haze verifies release manifests with an embedded Ed25519 public key. Installer downloads are restricted to the Haze repository, checked against the signed size and SHA-256, and checked again before launch.
- **Signed interface previews.** Preview scripts and styles require a signed manifest and matching file hashes. Previously downloaded unsigned previews are no longer loaded.
- **Dependency updates.** Updated Vite, serde_json, url and cookie to versions containing the reported security fixes.
- **Haze Personal Use Licence.** Haze source can be inspected, run and modified for personal local use. Redistribution and public sharing of Haze copies require permission. Third-party components retain their own terms, with notices included in the installer.
