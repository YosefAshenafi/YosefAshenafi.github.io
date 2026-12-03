# Store

Free apps for Windows, Mac and Android by Yosef Ashenafi, as a small website: a home page that lists the
apps, and one page per app with screenshots, a Download button and install steps.

It is plain HTML and CSS, with no build step. It lives in the website's `public/store/` folder, so
Next.js copies it as it is and GitHub Pages serves it at **https://yosefashenafi.github.io/store/**.
Pushing the website publishes the store too.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Home page: the app cards (with an All / Windows / Mac / Android filter) and "Why these apps" |
| `apps/<app>/index.html` | An app's page (`apps/kise/`, `apps/jreader/`, `apps/jterm/`, `apps/glassnotes/`, `apps/jnotes/`, `apps/jsnap/`, `apps/jbrowser/`) |
| `apps/<app>/icon.png`, screenshots | The app's icon and screenshots (WebP; `-light` and `-dark` pairs where the app has both) |
| `downloads/` | The files people download: installers or zips for Windows, zips for Mac, APKs for Android |
| `assets/style.css` | Shared styles; light and dark follow the visitor's system setting |
| `assets/store.js` | Device hints (see below), the home page filter, and the offline cache |
| `assets/logo.svg` | The store logo and favicon |

Each page's `<body data-platform="windows|mac|android|all">` tells `store.js` what the app runs on:

- **Windows app page**: phone visitors are told to send the page to their PC.
- **Mac app page**: phone visitors are told to send the page to their Mac; PC visitors that it's a Mac app.
- **Android app page**: on a PC it shows "open this page on your phone"; on an iPhone it points to the
  iPhone setup; on Android, tapping Download shows what to do next. A link ending in `?get=1` starts
  the download as soon as the page opens, which is handy in a video description.
- **Home page**: phone visitors are told which apps install on the phone and which need a PC.

## Release a new version of an app

Windows (JNotes, JSnap, JBrowser):

1. In the app's repository, raise `$version` in `build.ps1` and run it.
2. Copy `dist\<App>-<version>.zip` into `downloads\` and delete the old zip.
3. In `apps/<app>/index.html`, update the version, size, the Download link and the zip name in the
   install steps. On `index.html` and in `src/app/components/Store/index.tsx`, update the size.

For JBrowser, the version is `Version` in `JBrowserApp.cs` rather than `build.ps1`, and `build.ps1` also
makes `dist\jbrowser.json`: copy it into `downloads\` with the zip, replacing the old one. Installed copies
of JBrowser read it to update themselves, so the zip it names must be in `downloads\` too.

jterm (Windows):

1. In the jterm repository, raise the version (see its CONTRIBUTING) and push a `vX.Y.Z` tag. Its
   Release workflow builds the installers into a draft GitHub release; publish it.
2. Download `jterm_<version>_x64-setup.exe` from the release into `downloads\` as
   `jterm-<version>-setup.exe`, and delete the old one.
3. Update `apps/jterm/index.html`, `index.html` and `src/app/components/Store/index.tsx` as above.

JReader (Windows):

The installer is over 100 MB, more than GitHub allows in a repository, so it is not in `downloads\`.
It is attached to a release of this website's repository, tagged `jreader-<version>`.

1. In the windows-reader folder, raise `version` in `package.json` and run `npm run dist:signed` (or
   `npm run dist` for an unsigned build). The installer is `out\JReader-Setup-<version>.exe`.
2. On GitHub, in this repository, open **Releases > Draft a new release**, make the tag
   `jreader-<version>`, attach the installer, and publish.
3. In `apps/jreader/index.html`, update the version, size, the Download link and the file name in the
   install steps. On `index.html` and in `src/app/components/Store/index.tsx`, update the size.

Mac (Glass Notes):

1. In the GlassNotes repository, raise `CFBundleShortVersionString` in `Resources/Info.plist` and push
   a `vX.Y.Z` tag. Its Build workflow builds the app on a Mac and commits the zip to the `dist` branch.
2. `git fetch origin dist`, then save `git show origin/dist:Glass-Notes-<version>.zip` into
   `downloads\`, and delete the old zip.
3. Update `apps/glassnotes/index.html`, `index.html` and `src/app/components/Store/index.tsx` as above.

The Mac app is ad-hoc signed but not notarized, so its install steps include Privacy & Security ›
Open Anyway. The GlassNotes repository is private: don't link to it from the Store.

Android (Kise):

1. In the Kise repository, raise `version` in `app.json` and `package.json`, then build the APK:
   `npx eas-cli@latest build -p android --profile preview`.
2. Download the APK it prints into `downloads\` as `Kise-<version>.apk` and delete the old one.
3. In `apps/kise/index.html`, update the version, size, the Download link and the file name in the
   install steps. On `index.html` and in `src/app/components/Store/index.tsx`, update the size.

Small JavaScript-only changes to Kise don't need a new APK: `npx eas-cli@latest update --channel
preview` sends them to phones that already have this version.

Then commit and push the website. GitHub Pages updates in a minute or two.

Fair is not listed yet: `apps/fair/` exists but nothing links to it, and it is marked `noindex`,
because its APK isn't built. The Fair repository's "Build APK" workflow commits it to the `dist`
branch (it needs the `FAIR_STORE_PASSWORD` and `FAIR_KEY_PASSWORD` secrets). To list it:

1. `git fetch origin dist && git show origin/dist:Fair-0.1.0.apk > Fair-0.1.0.apk` in the Fair
   repository, then move the file into `downloads/`.
2. In `apps/fair/index.html`, replace `__SIZE__` with the size and remove the `noindex` line.
3. Add a card for it on `index.html` and in `src/app/components/Store/index.tsx`.

## Add a new app

1. Copy `apps/jsnap/` (Windows) or `apps/kise/` (Android) to `apps/<new-app>/`, then replace the icon,
   screenshots and text.
2. Put the app's zip or APK in `downloads/`.
3. On `index.html`, add a card for it (copy an existing `<a class="card">` and set its
   `data-platform`), and add it to the website's Store section.

## Screenshots

Windows screenshots are 1280×800 at 2×, saved as 1400-wide WebP. Phone screenshots are 540 wide.
Pages show the `-light` or `-dark` one to match the visitor's light or dark mode.
