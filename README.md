# Skinny Fat Productions website

A plain static website: no build step, no scripts, no cookies.

| Page | Purpose |
|---|---|
| `index.html` | Home page and the list of apps |
| `privacy.html` | Privacy Policy (the URL for App Store Connect and Google Play Console) |
| `terms.html` | Terms of Use, including Apple's required end-user terms |
| `support.html` | Support page (the Support URL for App Store Connect) |
| `style.css` | Shared styles |
| `CNAME` | Tells GitHub Pages to serve the site at skinnyfatproductions.com |

## Domain and email

The site is live at https://skinnyfatproductions.com, hosted by GitHub Pages from the `main` branch. The domain and the business@skinnyfatproductions.com mailbox are with Hostinger. In Hostinger's DNS, the `@` A records point to GitHub Pages (185.199.108.153, .109, .110 and .111) and `www` is a CNAME to `denisgri109.github.io`. Leave the MX, SPF (TXT), DKIM and DMARC records alone: the email depends on them.

## Before publishing an app

1. Add the app to `index.html` (a ready-made block is in a comment there).
2. Add the app's own section to `privacy.html` under "App-by-app details": what it collects, why, who it's shared with, how long it's kept, and how to delete it. Update the dates at the top of the page.
3. Make the App Store "App Privacy" answers and the Google Play "Data safety" form match that section.
