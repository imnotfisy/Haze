---
title: "Haze 27.1 Graphine releases TODAY at 12:00GMT"
date: 2027-01-01T09:35:00Z
tag: Announcement
---

**Haze 27.1.0 Graphine releases today, 1 January 2027, at 12:00 GMT (12:00 UTC).**

SteamLite is now Haze. Graphine introduces a refreshed interface, smoother navigation, a new Store page, improved game pages and a lighter background experience. Your existing SteamLite and Haze data carries over when you update.

## Release times around the world

These times are for the same release instant. Dates are 1 January unless marked 2 January. Local daylight saving time is included where applicable.

| UTC offset | Local time | Examples |
| --- | --- | --- |
| UTC−12 | 00:00 | Baker and Howland islands |
| UTC−11 | 01:00 | American Samoa, Niue |
| UTC−10 | 02:00 | Hawaii, Tahiti |
| UTC−09:30 | 02:30 | Marquesas Islands |
| UTC−09 | 03:00 | Anchorage |
| UTC−08 | 04:00 | Los Angeles, Vancouver |
| UTC−07 | 05:00 | Denver, Phoenix |
| UTC−06 | 06:00 | Chicago, Mexico City |
| UTC−05 | 07:00 | New York, Toronto, Bogotá |
| UTC−04 | 08:00 | Halifax, Caracas |
| UTC−03:30 | 08:30 | St. John's |
| UTC−03 | 09:00 | São Paulo, Buenos Aires |
| UTC−02 | 10:00 | South Georgia |
| UTC−01 | 11:00 | Cape Verde, Azores |
| UTC±00 | 12:00 | UK, Ireland, Portugal, Ghana |
| UTC+01 | 13:00 | Central Europe, Nigeria |
| UTC+02 | 14:00 | Athens, Cairo, South Africa |
| UTC+03 | 15:00 | Istanbul, Moscow, Nairobi |
| UTC+03:30 | 15:30 | Tehran |
| UTC+04 | 16:00 | Dubai, Baku |
| UTC+04:30 | 16:30 | Kabul |
| UTC+05 | 17:00 | Pakistan, Maldives |
| UTC+05:30 | 17:30 | India, Sri Lanka |
| UTC+05:45 | 17:45 | Nepal |
| UTC+06 | 18:00 | Bangladesh, Bhutan |
| UTC+06:30 | 18:30 | Myanmar, Cocos Islands |
| UTC+07 | 19:00 | Bangkok, Jakarta |
| UTC+08 | 20:00 | Beijing, Singapore, Perth |
| UTC+08:45 | 20:45 | Eucla |
| UTC+09 | 21:00 | Tokyo, Seoul |
| UTC+09:30 | 21:30 | Darwin |
| UTC+10 | 22:00 | Brisbane |
| UTC+10:30 | 22:30 | Adelaide |
| UTC+11 | 23:00 | Sydney, Melbourne, Solomon Islands |
| UTC+12 | 00:00, 2 January | Fiji, Marshall Islands |
| UTC+13 | 01:00, 2 January | Auckland, Samoa, Tonga |
| UTC+13:45 | 01:45, 2 January | Chatham Islands |
| UTC+14 | 02:00, 2 January | Kiritimati |

## Final changelog

The following changes cover the move from SteamLite 26.12.5 to Haze 27.1.0 Graphine.

## Performance and polish

- Load pages and their styles on demand to reduce startup work.
- Reuse unchanged Steam manifest records during library scans.
- Reduce scrollbar processing and clean up resident memory after minimizing.
- Present the final Graphine version label in the app and installer.


## Settings and navigation

- Added a compact top-bar option and sticky, horizontally scrolling settings sections.
- Added playtime and bounded Steam achievement summaries, Haze performance presets, local launcher management and optional launcher shortcuts.
- Moved replay controls into Captures and added Home shelf, banner shading and chart palette preferences.
- Refined the Settings section strip with a moving selection pill, pointer-drag selection, keyboard navigation and automatic scrolling to the active section.
- Replaced native dropdowns across Settings, Captures and Store with accessible Haze-styled menus, including keyboard selection and Escape/outside dismissal.
- Fixed Settings launcher rows and backup grouping, the News transition artifact, and a tab-click issue caused by early pointer capture.
- Added a local SteamID64 and API-key setup path when Haze Online cannot be reached. Steam verifies the credentials directly, so the local library can still be used. Haze Online profile and friend features remain unavailable until the service is back.
- Connected game-card transitions now crossfade into the game page's wide hero artwork during the move, instead of swapping the cover after it lands. Reversing mid-transition keeps the currently dominant artwork.
- Launcher shortcuts open installed applications on request. Windows system tuning, automatic capture and external uploads are not included.


## Navigation and interaction

- Added opaque artwork transitions between cards and details, and bounded matching-card motion between Home and Library. Top and left navigation support directional page transitions and drag-controlled previews.
- Added an adaptive top navigation that collapses to labeled-by-accessibility icons while scrolling. Social shortcuts return at the top. Search and side navigation remain available.
- Added reversible notification, friends and search motion, with reduced-motion and Performance Mode fallbacks.
- Simplified Home and game banners to the primary Play action. Right-click or use Shift+F10 for favorites, collections, options and other game actions. Home spotlight cards open details.
- Locked ongoing vertical wheel gestures to the page when crossing the Home shelf. A new gesture over the shelf can scroll it horizontally.
- Added subtle frosted control surfaces to the top bar, with opaque fallbacks in performance and forced-colors modes.
- Fixed the clipped shadow beside the Discord and TikTok controls while keeping their compact-scroll animation.

## Store coverage

- Steam has native details. Epic, GOG and Ubisoft offers open native pages using the data supplied by their feeds. GOG and Ubisoft currently show limited CheapShark offers.
- EA, Xbox and Battle.net currently hand off to their official stores. Purchases and free claims remain with the official provider. No account is automatically linked or modified.

## Home and Store

- Fixed the Home artwork seam during elastic overscroll by fading the artwork out before the section boundary.
- Connected game and Steam Store artwork to their detail pages and back. Navigation layout changes move the existing controls into place.
- Removed full-page fades and reduced work during library navigation and scrolling.

- Removed the separate Home banner paint containment and moved the opaque backing to the scrolling page to prevent a seam during elastic overscroll.
- Strengthened static shadows behind top-bar controls and icons for readability over artwork. Decorative shadows are omitted in forced-colors mode.
- Steam Store cards and search results now open game details inside Haze. Use the Steam store button to visit the official page.
- Added loading, retry and back navigation for Steam game details.


## Game pages

- Redesigned game pages with a full artwork header, readable titles, and clearer play, favorite, collection and folder controls.
- Added an overview with play statistics, game details and personal notes. Sections remain available for installed games.
- Improved the layout on smaller windows and kept screenshot galleries accessible from the overview.

## Setup and updates

- Release builds now require the Haze Setup wrapper, preventing an unintended plain installer from being packaged.
- Setup falls back to the native installer if its WebView cannot start. Automatic updates still run in update mode.
- Fixed installer process monitoring when Windows reports a process error.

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

## Activity, friends, profiles and notifications

- **Activity dashboard.** View playtime widgets and monthly recaps, with an account selector to view other saved accounts separately. Weekly Wrapped remains accessible from Notifications.
- **Refreshed Account and Profile pages.** Account details, profile controls and sharing settings use the updated interface.
- **Improved Friends drawer.** Search friends, switch between Online, All, Haze, Shared and Activity, and see games your friends are playing. The refresh button is round and the drawer closes with a complete fade.
- **Friend profiles and activity.** View shared games and available Haze profiles. Activity records changes observed during friend-list refreshes.
- **Notification Center.** Notifications and Weekly Wrapped live together behind the bell. Weekly Wrapped summarizes recorded play time and top games and can be saved as a PNG.
- **Session recaps.** Completed sessions can show a recap, with related activity available in notifications.

## News and settings

- **Refreshed News.** Browse featured announcements and the roadmap in the updated layout. News uses the global search where applicable.
- **Simpler appearance settings.** The default theme remains available, with navigation layout and motion options in Settings.
- **A simpler navigation list.** The separate Stats tab and Activity settings section are gone. Activity remains available as its own page, and Weekly Wrapped is in Notifications.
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

## Final polish and fixes

- **Haze branding.** SteamLite becomes Haze, with a new icon, updated Discord presence branding and a refreshed introduction.
- **Account name.** The Show account name setting works in both navigation layouts, with an animated expand and collapse.
- **Navigation transitions.** Fixed the dark strip behind the title bar while switching tabs. The controls remain above the moving page artwork.
- **Account isolation.** Activity and online profile caches are scoped to the active Steam account. Late responses cannot overwrite another account's profile or local edits.
- **News layout.** Fixed the News header covering the tab controls after scrolling.
- **Maintenance.** Resolved Rust lint findings and updated regression checks for account navigation and the removed Activity settings section.

