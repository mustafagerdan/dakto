# Dakto

A mobile typewriter notes app that runs in the browser. Single file, no build step, no backend, no account.

- `index.html` — the whole app (HTML, CSS, vanilla JS). Open it in a browser or host it as a static file.
- `dakto-logo.svg` — the logo.
- `fonts/` — Courier Prime and IBM Plex Sans (Latin and Latin Extended, so Turkish letters render in the same typeface), served from the site itself.
- `manifest.webmanifest`, `sw.js`, `icons/` — home-screen install and offline use.
- `Dockerfile`, `nginx.conf`, `fly.toml` — hosting at https://dakto.fly.dev (`fly deploy --ha=false`).
- `design/` — the screen designs the app was built from (design-canvas source files, reference only).

## How it works
- Letters are stored in `localStorage` under the key `dakto.v1` (keep this key and the note shape `{id,t,x,c,u,f,d,del}` so saved letters keep loading; `t` is the text including struck characters, `x` marks each character `0` visible / `1` struck).
- Typing goes through a hidden `<textarea id="ta">`; `applyEdit()` diffs it against the note, `drawInk()` renders per-character ink, `place()` positions the sheet, type head and lamp beam.
- Export (`renderCanvas`) draws the letter on a canvas: Instagram Story 1080x1920, square, page, keepsake as PNG; A4, US Letter, A5 as PDF through jsPDF.
- Saving files uses the Claude artifact `downloads` capability when present and falls back to a normal `<a download>` elsewhere.

## Not built yet
- UI languages other than English
- Custom charm requests (needs a backend)
- 120 first lines (40 today)
