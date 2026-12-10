# Vanity download site

The public download site for the Vanity apps: Vanity Launcher, Vanity Player,
VanityTV and Vanity Wallpaper. It is a pure download site. There is no login,
no database and no backend: every download button points at a file in the
product's latest GitHub release.

Built with Next.js and Tailwind CSS.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

Import this repository in Vercel and press Deploy. No environment variables
are needed.

Two optional ones exist:

| Variable | What it does |
|---|---|
| `GITHUB_TOKEN` | Raises GitHub's API rate limit for the server. Not needed in normal use. |
| `SITE_URL` | Forces the address used in social previews and the sitemap. Vercel fills this in by itself. |

## Add or edit a product

Everything about a product lives in one file: [`products.config.ts`](products.config.ts).
Name, tagline, description, GitHub repository, colour, icon, feature list and
screenshots are all there. The home page card, header link, product page,
download buttons and social preview image are built from it.

To add a product, copy an entry, give it a new `slug`, and add its icon to
`public/icons/` and its screenshots to `public/screenshots/<slug>/`.

## How downloads work

- Each product page reads `https://api.github.com/repos/OWNER/REPO/releases/latest`.
  No version number or file address is written anywhere in this project.
- Release files are matched to platforms by file type:
  `.exe` `.msi` → Windows, `.dmg` `.pkg` → macOS, `.AppImage` `.deb` `.rpm` → Linux,
  `.apk` → Android, `.ipa` → iOS.
- A platform with no file in the latest release shows a disabled button
  labelled "Coming soon".
- When a release has several files for one platform, the button gets the one
  most people should use (an `Installer`, then `Setup`; a universal Mac build,
  then Apple silicon). The rest are listed under "Other files for this version".
  The rules are in [`lib/platforms.ts`](lib/platforms.ts).
- The visitor's operating system is detected in the browser and its button is
  highlighted.
- The server caches each release for 10 minutes, so each product costs at most
  6 GitHub requests an hour however many people visit (GitHub allows 60 an hour
  without a token).
- If the server cannot reach GitHub, the visitor's browser asks GitHub directly
  and keeps the answer for 10 minutes. If that fails too, the page shows a link
  to the repository's releases page.

## Replace the example screenshots

The images in `public/screenshots/` are examples drawn to look like each app,
not captures of the real apps. To use real ones, save them over the existing
files (same names), or change the `src` values in `products.config.ts`.
The device frames are drawn by the site, so a screenshot is only the screen
itself. Frames crop from the top to these shapes: `desktop` 16:10, `tv` 16:9,
`phone` 9:19.5.

`scripts/mock-screenshots/` is the generator for the examples. The site does
not use it, and it can be deleted once real screenshots are in place.

## Where things are

| Path | What |
|---|---|
| `products.config.ts` | All product content |
| `app/page.tsx` | Home page |
| `app/[slug]/page.tsx` | Product page |
| `components/download-section.tsx` | Download buttons |
| `lib/platforms.ts` | File-to-platform matching |
| `lib/releases.ts` | GitHub request and cache |
| `public/icons/` | App icons (SVG) |
