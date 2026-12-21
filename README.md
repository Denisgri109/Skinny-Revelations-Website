# Skinny Revelation Limited website

A plain static website: no build step, no cookies, and nothing loaded from other companies' servers (the fonts are served from this site too, which the Privacy Policy promises).

| Page | Purpose |
|---|---|
| `index.html` | Home page, at https://skinnyfatproductions.com/: the studio, QuietlyLoud and the four games on the way |
| `privacy.html` | Privacy Policy, at https://skinnyfatproductions.com/privacy (the URL for App Store Connect and Google Play Console; each game's section is `/privacy#soldier-rush`, `#spare-a-billion`, `#ovid` or `#boba-barista`) |
| `terms.html` | Terms of Use, at https://skinnyfatproductions.com/terms, including Apple's required end-user terms |
| `support.html` | Support page, at https://skinnyfatproductions.com/support (the Support URL for App Store Connect) |
| `site.js` | The site's only script, loaded by every page: keeps `.html`, `index.html` and `#section` out of the address bar, and makes the email buttons (Say hi, Email us, the home page's red address button) copy the address: each shows COPIED for a moment. A button copies when it has `data-copy` with the address. It runs only in the visitor's browser and sends nothing anywhere |
| `style.css` | Shared styles (the sticker look: thick outlines, hard shadows, bright colours) |
| `img/` | Game screenshots and app icons used on the home page |
| `fonts/` | Baloo 2 (headings) and Nunito (text), with their SIL Open Font License files |
| `favicon.svg` | The browser tab icon |
| `CNAME` | Tells GitHub Pages to serve the site at skinnyfatproductions.com |
| `ovid/` | Ovid's own Privacy Policy, Terms of Use and support pages (`/ovid/privacy/`, `/ovid/terms/`, `/ovid/support/`): the same text the app shows. Don't edit them here: they're made by `npm run site` in Ovid's project (`pip-app`) and copied in from its `site/ovid/` folder |
| `app-ads.txt` | Names the Google AdMob accounts allowed to sell ads in our games: publisher pub-2912096280736786, and pub-6708837943562070 for Boba Barista. AdMob reads it from the developer website listed on each store page |

Pages are linked by their clean addresses, with no `.html` or `index.html` (`/`, `/privacy`, `/terms`, `/support`): GitHub Pages serves `privacy.html` for `/privacy`. Links to a section (Games, Studio, the contents lists, an app's `/privacy#soldier-rush`) still use `#`, but `site.js` scrolls there and then shows the address without it. If someone opens an old `.html` address, `site.js` shows the clean one instead.

## Company details

Irish law (Companies Act 2014, section 151) wants the company's legal name and form, place of registration, number and registered office on its website. They are in the footer of all four pages, in "Who we are" on the privacy and terms pages, and the legal name is in the contact cards. Keep them, and change every copy together: search for `Skinny Revelation Limited`, `830576` and `Venture Hub`.

Always write the name in full, with "Limited": a company that uses any other name in public has to register it with the CRO. The site used the brand Skinny Fat Productions until 21 December 2026; only the web address and the mailbox still carry it, plus the `ovid/` pages until they are made again from Ovid's project.

## Domain and email

The site is live at https://skinnyfatproductions.com, hosted by GitHub Pages from the `main` branch. The domain and the business@skinnyfatproductions.com mailbox are with Hostinger. In Hostinger's DNS, the `@` A records point to GitHub Pages (185.199.108.153, .109, .110 and .111) and `www` is a CNAME to `denisgri109.github.io`. Leave the MX, SPF (TXT), DKIM and DMARC records alone: the email depends on them.

The `google-site-verification` tag in `index.html` proves to Google that the site is ours (Search Console and Play Console, 18 Dec 2026). Keep it: removing it undoes the proof.

## Game images

Each image in `img/` comes from the game's own project, so it shows the game as it is now:

| File | Taken from |
|---|---|
| `soldier-rush-screen.jpg`, `soldier-rush-icon.jpg` | Soldier Rush's splash screen and app icon (Unity project, `Assets/Art/UI`) |
| `spare-a-billion-screen.jpg` | A screenshot of the 1.1.0 build at phone size |
| `spare-a-billion-icon.jpg` | Spare a Billion's app icon (`mobile/assets/icon.png`) |
| `quietlyloud-screen.jpg`, `quietlyloud-icon.jpg` | `public/img/home-s.webp` from the quietlyloud.app website, and the app's icon. A Windows app, so the picture is 885 pixels wide and sits in a `.window` frame |
| `ovid-screen.jpg`, `ovid-icon.jpg` | Ovid's Catch the Glow warm-up from a test build, and its app icon |
| `boba-barista-screen.jpg`, `boba-barista-icon.jpg` | Level 23 from a test build and the app icon (Boba-Barista project, `docs/store/screenshots/app-store/2-level.jpg` and `docs/store/listing/app-store/icon-1024.png`). The screen has a little empty space added around it, most at the top where a phone shows its clock, so the frame's round corners cut nothing off |

Screenshots are 600 pixels wide and icons 256 to 320 pixels, saved as JPEG. Replace them when a game's look changes.

## Before publishing an app

1. In `index.html`, in the game's section, swap the two "Coming to" store labels for links to its App Store and Google Play pages, change "Coming soon" to "Out now", and remove its "Not released yet" note.
2. Add the app's own section to `privacy.html` under "App-by-app details": what it collects, why, who it's shared with, how long it's kept, and how to delete it. Update the dates at the top of the page.
3. Make the App Store "App Privacy" answers and the Google Play "Data safety" form match that section.
