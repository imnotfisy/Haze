# SteamLite 27.1 development test

This separate project starts from the 26.12.6 WebView interface. The Slint experiment remains in its own directory.

## Changes

- Search games, pages and collections with Ctrl+K or the titlebar search button.
- Export and restore library preferences, favorites, hidden games, collections and notes from Settings → Data and help.
- Restore validates the backup and saves a recovery copy before applying it. Account credentials are excluded.

## Local test

The running Windows test was built in C:\Users\fisy\sl27-test with its executable in C:\Users\fisy\sl27-cargo\debug. Run Start-Test.ps1 from the short test directory to reopen it. It uses synthetic library data and a separate data directory. Game launches and updates are disabled in this test.

To rebuild, install Node.js and Rust, build the UI from ui-src with npm install and npm run build, then run cargo build from src-tauri. Windows may need a short directory path for npm. The test configuration omits installer resources.

The backup validation unit test runs with node --test tools/backup-test.js.

## Features test

The separate SteamLite 27.1 Features Test window includes Session Recap, Weekly Wrapped, Friends Activity, Notification Center and Theme Studio.

- Open the bell to view notifications or preview a sample session recap.
- Open Stats to see Weekly Wrapped and save a PNG locally.
- Open Friends → Activity for changes observed during refreshes, or Shared games for games you own.
- Open Customise → Theme Studio to choose a preset and edit colours with the existing live preview.

Run Start-Features-Test.ps1 from the short build directory to reopen this test. Its sample data is isolated in sl27-features-data. Game launches and updates remain disabled in test mode. Achievement changes require a successful Steam snapshot at session start and end.

Run the core tests with node --test tools/activity-test.js tools/backup-test.js.
