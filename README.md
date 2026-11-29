# IPB Songs

A single-file app (`index.html`) for organizing worship songs.

- **Rápidas** (fast) and **Lentas** (slow) tabs
- Songs grouped by key (C, C#/Db, D … B), alphabetized within each key
- Add songs, remove them (✕), or **Edit** to rename, change the key, or move between Rápidas/Lentas
- **Service** tab: build one service playlist, automatically split into Rápidas and Lentas sections (name + date) by clicking "+ Add" or dragging songs in; reorder by drag or ▲▼, remove with ✕, copy as text
- Search, jump-to-key chips, and Backup/Restore (JSON file)
- Saves automatically in the browser (localStorage) — no server needed

Open `index.html` in any browser (or host it, e.g. GitHub Pages). Note that data lives per device/browser, so use Backup/Restore to move it.

## Install on a phone (PWA)

The app is an installable web app. Once it is hosted at an https address (see below):

- **iPhone (Safari):** open the link → Share → **Add to Home Screen**.
- **Android (Chrome):** open the link → ⋮ menu → **Install app** / **Add to Home screen**.

It then opens full-screen like a normal app and works offline.

## Hosting (you control it)

Only people with write access to this GitHub repository can change or publish the app.
Easiest host: GitHub Pages — repo **Settings → Pages → Deploy from a branch**, pick the branch and `/ (root)`.
When you change any file, bump `CACHE` in `sw.js` (e.g. `worship-songs-v2`) so phones pick up the update.

## Shared, live songs (Firebase)

Songs and the service playlist are stored in a Firebase Firestore database (project `ipb-songs`),
so a change on one device shows up on every device automatically.

- **Viewers** (anyone with the link) can **add** songs (title, key, Rápidas/Lentas) and can **edit or delete the songs their own device added**. They cannot touch other songs or the Service playlist.
- **Host** (signs in with the "Host sign-in" link at the bottom) can edit, move, delete, build the Service playlist and Restore backups.
- The rules that enforce this live in the Firebase console (Firestore Database → Rules); `firestore.rules` is the copy to paste there.
  Replace `YOUR_EMAIL` with the host email (lowercase) before publishing.
- Authentication → Sign-in method → **Email/Password** and **Anonymous** must both be enabled, and the host account created under Authentication → Users.
