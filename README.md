# Skinny Fat Productions website

A plain static website: no build step, no scripts, no cookies.

| Page | Purpose |
|---|---|
| `index.html` | Home page and the list of apps |
| `privacy.html` | Privacy Policy (the URL for App Store Connect and Google Play Console) |
| `terms.html` | Terms of Use, including Apple's required end-user terms |
| `support.html` | Support page (the Support URL for App Store Connect) |
| `style.css` | Shared styles |

## Before publishing an app

1. Add the app to `index.html` (a ready-made block is in a comment there).
2. Add the app's own section to `privacy.html` under "App-by-app details": what it collects, why, who it's shared with, how long it's kept, and how to delete it. Update the dates at the top of the page.
3. Make the App Store "App Privacy" answers and the Google Play "Data safety" form match that section.

## Still to add

- The company email address. It goes in the contact sections of `privacy.html`, `terms.html` and `support.html`.
