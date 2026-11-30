# STUDY OS v0.1

A lightweight, privacy-first personal learning dashboard.

## Features
- Daily learning tasks with course, duration, priority and completion status
- Knowledge notes with L1–L4 mastery levels
- Mistake / weak-point tracker
- Daily reflection
- JSON backup export and import
- PWA manifest and offline cache

## Deploy with GitHub Pages
1. Extract this ZIP.
2. Upload the **contents** of this folder to the root of your GitHub repository (not the ZIP and not the parent folder).
3. Confirm `index.html`, `style.css`, `app.js`, `manifest.webmanifest`, and `service-worker.js` are all at repository root.
4. In repository Settings → Pages, choose Deploy from a branch, branch `main`, folder `/(root)`, then Save.
5. Open the published HTTPS URL. On iPhone Safari, use Share → Add to Home Screen.

## Data and privacy
All learning data is stored in this browser's localStorage. There is no account system, cloud database, or automatic cross-device sync. Export JSON backups regularly. Clearing browser website data can erase local records. Do not use this on a shared device for sensitive notes.

## Local preview
You can open `index.html` to preview the basic interface. For full PWA/service-worker behavior, serve the folder over localhost or HTTPS.
