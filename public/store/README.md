# Store

Free apps for Windows by Yosef Ashenafi, as a small website: a home page that lists the apps, and
one page per app with screenshots, a Download button and install steps.

It is plain HTML and CSS, with no build step, so GitHub Pages can serve it as it is. As a repository
named `store`, it is served at **https://yosefashenafi.github.io/store/**.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Home page: the app cards and "Why these apps" |
| `apps/<app>/index.html` | An app's page (`apps/notes/`, `apps/snap/`) |
| `apps/<app>/icon.png`, `screen-*.png` | The app's icon and screenshots |
| `downloads/` | The zip files people download (made by each app's `build.ps1`) |
| `assets/style.css` | Shared styles; light and dark follow the visitor's system setting |
| `assets/store.js` | Tells phone visitors to open the page on their PC, with a share button |
| `assets/logo.svg` | The store logo and favicon |

## Release a new version of an app

1. In the app's repository, raise `$version` in `build.ps1` and run it.
2. Copy `dist\<App>-<version>.zip` into `downloads\` and delete the old zip.
3. In `apps/<app>/index.html`, update the version, size, the Download link and the zip name in the
   install steps. On `index.html`, update the card's version and size.
4. Commit and push. GitHub Pages updates the site in a minute or two.

## Add a new app

1. Copy `apps/snap/` to `apps/<new-app>/`, then replace the icon and edit the page.
2. Put the app's zip in `downloads/`.
3. On `index.html`, add a card for it (copy an existing `<a class="card">`), or turn the
   "Coming soon" card into a real one.

## Screenshots

Screenshots are 1280×800 at 2× (2560×1600 PNG). Pages show `screen-light.png` or `screen-dark.png`
to match the visitor's light or dark mode.
