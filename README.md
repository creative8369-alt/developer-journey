# Developer Journey — 90 Days (PWA)

A responsive, installable learning tracker for the 90-day Full Stack + Automation Developer roadmap.

## Features
- All 90 days, grouped into 7 phases
- Start / End learning session timer for each day
- Timer survives refresh, tab close, and browser restart (elapsed time is calculated from saved timestamps)
- Completed, In Progress, and Not Started statuses
- Overall and phase-wise progress
- Total learning time and daily streak
- Search and filters
- Light/dark theme
- Export/import JSON backup
- Offline app shell through a service worker
- Responsive desktop and mobile layout

## Publish on GitHub Pages
1. Create a new GitHub repository, for example `developer-journey`.
2. Upload **all files and folders** from this project. Keep `index.html` at the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Open the URL shown in Settings → Pages.
7. Open the URL in Chrome. Use the browser's Install app option, or the in-app Install button when available.

## Important: where progress is saved
Progress is stored in the browser's local storage on the device where you use the app. It is not automatically synced between devices or browsers. Use **Export backup** regularly and **Import backup** on another device if needed. Do not clear site data unless you have exported a backup.

## Timer behavior
Only one day can have an active session at a time. Start a day to begin timing. End session to save the session duration and mark that day completed. If the page is refreshed or closed while a timer is running, the saved start timestamp allows the timer to continue accurately when reopened. Do not leave a session running when you are not studying.

## Updating the app
After changing files, commit and push them to GitHub. If an older version remains cached, close and reopen the app; a service worker update will replace the cached app shell.

## Note
The Google Fonts import requires internet access; the app itself and its core functions work offline after the first successful load. Icons and all application assets are local.
