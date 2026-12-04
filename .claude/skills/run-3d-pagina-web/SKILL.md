---
name: run-3d-pagina-web
description: Run, build, start, test and screenshot the Filament Studio website on phone, tablet and desktop sizes. Use before and after any visual or JavaScript change, and to check the live GitHub Pages site.
---

# Run the Filament Studio site

Static multi-page site: `src/` + `js/` + `css/` are built into `_site/`. `driver.mjs` (next to this file)
builds, serves, opens it in headless Edge/Chrome over DevTools, checks each page and saves full-page screenshots.
Paths are relative to the repo root. Verified on Windows 11 with Git Bash, Node 24 and Edge.

## Prerequisites
Node 22 or newer (uses the built-in `WebSocket`) and Edge or Chrome. No npm install.
Other browser location: set `BROWSER_PATH`.

## Build and check
```bash
node scripts/check.mjs
```

## Run (agent path)
```bash
# every page in src/pages at phone (390), tablet (820) and desktop (1440)
node .claude/skills/run-3d-pagina-web/driver.mjs

# some pages, some sizes, clicking an element before the screenshot
node .claude/skills/run-3d-pagina-web/driver.mjs --pages contacto --sizes phone,desktop --click ".tarjeta"

# run JavaScript in the page and print the result (open the mobile menu, then read its state)
node .claude/skills/run-3d-pagina-web/driver.mjs --pages index --sizes phone --click ".menu" --eval "document.querySelector('#menu').matches(':popover-open')"

# the published site (skips the build)
node .claude/skills/run-3d-pagina-web/driver.mjs --url https://jeanixxx.github.io/3D-pagina-web/ --pages contacto
```
Each line prints `ok` or `FALLA` with the screenshot path (default: `fs-shots` in the system temp folder; change with `--out`).
It fails (exit 1) on horizontal overflow, broken images, uncaught JavaScript errors, an empty title, a `--click`
selector that does not exist or an `--eval` that throws. **Open the screenshots**: a green run does not judge how the page looks.

Extra sizes: `--sizes small,mid` (360 px narrow phone, 600 px between phone and tablet).

Product pages are not in the default list. Name them: `--pages producto-maceta`.

## Run (human path)
```bash
python -m http.server 8000 -d _site
```
Open http://localhost:8000, stop with Ctrl-C.

## Gotchas
- Full-page shots draw `position: fixed` things (WhatsApp button) at the first screen's height, in the middle of the image.
- `msedge --headless --screenshot` is not enough: lazy images come out blank at random. The driver forces them to load.
- Edge headless does not go as narrow as a phone with `--window-size`. The driver emulates the device instead.
- `scripts/check.mjs` treats any unknown link scheme as a broken file path. `https:` and `mailto:` are allowed; add others there.
- `404.html` has a fixed `<base>` for GitHub Pages, so it shows broken locally. Check it only with `--url`.
- The driver turns on focus emulation; without it headless pages fire no focus events.
- Never edit `_site/`; every build deletes it.
- Pushing to `main` publishes. Confirm the run in the GitHub **Actions** tab, then use `--url`.

## Not covered
Real phones, Safari, Firefox, and sending a real WhatsApp message.
