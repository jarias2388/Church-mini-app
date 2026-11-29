# Iglesia Pentecostal de Broward – Mini App

A simple mobile-friendly website people open by scanning a QR code. Nothing to download.

## Files
- `index.html`: all the content (Visitantes, Anuncios, Horario de Servicios, Nuestra Misión, Ofrendas y Diezmos, Redes Sociales). Edit the text here.
- `styles.css`: colors and layout. Change `--primary` and `--accent` at the top to match the church colors.
- `app.js`: switches between the menu and each section.
- `logo.png`: the church logo (transparent background).
- `header-photo.jpg`: the photo behind the header (shown blurred). Replace it to change the background.
- `visitantes-photo.jpg`: the header photo shown on the Visitantes page.
- `horarios-photo.jpg`: the header photo shown on the Horario de Servicios page.
- `ofrendas-photo.jpg`: the header photo shown on the Ofrendas y Diezmos page.
- `redes-photo.jpg`: the header photo shown on the Redes Sociales page.
- `anuncios-photo.jpg`: the header image shown on the Anuncios page.

## Updating styles.css or app.js
`index.html` loads them as `styles.css?v=...` and `app.js?v=...`. When either file changes, change that version tag (for example to today's date) so phones don't keep an old saved copy.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Publishing (free)
The site is hosted with GitHub Pages at **https://jarias2388.github.io/Church-mini-app/**

To turn it on (one time): repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `claude/pensive-cori-37ojkw` / `(root)` → Save**. It goes live in a minute or two, and every later update to that branch goes live automatically.

`qr-code.png` opens that address. Print it as large as you like; it stays sharp.
