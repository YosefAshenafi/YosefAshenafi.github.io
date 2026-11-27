# Store

Free apps for Windows and Android by Yosef Ashenafi, as a small website: a home page that lists the
apps, and one page per app with screenshots, a Download button and install steps.

It is plain HTML and CSS, with no build step. It lives in the website's `public/store/` folder, so
Next.js copies it as it is and GitHub Pages serves it at **https://yosefashenafi.github.io/store/**.
Pushing the website publishes the store too.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Home page: the app cards (with an All / Windows / Android filter) and "Why these apps" |
| `apps/<app>/index.html` | An app's page (`apps/kise/`, `apps/notes/`, `apps/snap/`) |
| `apps/<app>/icon.png`, screenshots | The app's icon and screenshots (WebP, `-light` and `-dark` pairs) |
| `downloads/` | The files people download: zips for Windows apps, APKs for Android apps |
| `assets/style.css` | Shared styles; light and dark follow the visitor's system setting |
| `assets/store.js` | Device hints (see below), the home page filter, and the offline cache |
| `assets/logo.svg` | The store logo and favicon |

Each page's `<body data-platform="windows|android|all">` tells `store.js` what the app runs on:

- **Windows app page**: phone visitors are told to send the page to their PC.
- **Android app page**: on a PC it shows "open this page on your phone"; on an iPhone it points to the
  iPhone setup; on Android, tapping Download shows what to do next. A link ending in `?get=1` starts
  the download as soon as the page opens, which is handy in a video description.
- **Home page**: phone visitors are told which apps install on the phone and which need a PC.

## Release a new version of an app

Windows (Notes, Snap):

1. In the app's repository, raise `$version` in `build.ps1` and run it.
2. Copy `dist\<App>-<version>.zip` into `downloads\` and delete the old zip.
3. In `apps/<app>/index.html`, update the version, size, the Download link and the zip name in the
   install steps. On `index.html` and in `src/app/components/Store/index.tsx`, update the size.

Android (Kise):

1. In the Kise repository, raise `version` in `app.json` and `package.json`, then build the APK:
   `npx eas-cli@latest build -p android --profile preview`.
2. Download the APK it prints into `downloads\` as `Kise-<version>.apk` and delete the old one.
3. In `apps/kise/index.html`, update the version, size, the Download link and the file name in the
   install steps. On `index.html` and in `src/app/components/Store/index.tsx`, update the size.

Small JavaScript-only changes to Kise don't need a new APK: `npx eas-cli@latest update --channel
preview` sends them to phones that already have this version.

Then commit and push the website. GitHub Pages updates in a minute or two.

## Add a new app

1. Copy `apps/snap/` (Windows) or `apps/kise/` (Android) to `apps/<new-app>/`, then replace the icon,
   screenshots and text.
2. Put the app's zip or APK in `downloads/`.
3. On `index.html`, add a card for it (copy an existing `<a class="card">` and set its
   `data-platform`), and add it to the website's Store section.

## Screenshots

Windows screenshots are 1280×800 at 2×, saved as 1400-wide WebP. Phone screenshots are 540 wide.
Pages show the `-light` or `-dark` one to match the visitor's light or dark mode.
