# RSR Creative Studio — Digital Visiting Card & Installable PWA

A production-ready, mobile-first **Digital Business Visiting Card** (`index.html`) paired with a connected **Full Static Business Website** (`website.html`), engineered for **GitHub Pages** and **Progressive Web App (PWA)** installation on mobile and desktop devices.

---

## Folder Structure

```text
rsr-creative-studio-pwa/
├── index.html                  # Digital Visiting Card (Root Landing Page & PWA start_url)
├── website.html                # Connected Full Static Business Website (7 sections)
├── manifest.webmanifest        # W3C Web App Manifest (standalone, relative GitHub Pages paths)
├── service-worker.js           # Versioned offline-first Service Worker (scope-safe)
├── README.md                   # Configuration, deployment & QA documentation
├── css/
│   └── style.css               # Mobile-first dark charcoal + warm gold design system
├── js/
│   ├── config.js               # Single-file master config (reusable for client cards)
│   └── app.js                  # Interactive actions, Web Share, PWA install & offline guard
├── assets/
│   └── logo-rsr.svg            # Scalable RSR Creative Studio monogram logo
└── icons/
    ├── favicon-32.png          # 32x32 browser favicon
    ├── apple-touch-icon.png    # 180x180 iOS Home Screen icon
    ├── icon-192.png            # 192x192 PWA icon
    ├── icon-512.png            # 512x512 PWA icon
    └── icon-maskable-512.png   # 512x512 maskable safe-zone PWA icon
```

---

## Configuration (`js/config.js`)

All contact details, social URLs, and branding paths live in **`js/config.js`**.

### Already Pre-Filled (Verified RSR Creative Studio Details)
- **Phone / Call**: `+91 98159 63771` (`tel:+919815963771`)
- **WhatsApp**: `919815963771` (with pre-filled enquiry message)
- **Email**: `thersrstudio@gmail.com` (`Subject: Enquiry for RSR Creative Studio Services`)
- **Service Area**: `Borivali & Western Suburbs, Mumbai, Maharashtra, India`
- **Google Forms**: RSR Lite Application & Pro Campaign Enquiry links on `website.html`

### Fields Ready for You to Fill In (`js/config.js`)
These are intentionally left as empty strings (`""`) so no placeholder or random URLs ever go live:
1. **`mapsUrl`**: Paste your verified Google Maps link or Google Business Profile share URL (e.g. `https://maps.google.com/?q=19.2307,72.8567`).
2. **`instagramUrl` & `instagramHandle`**: Paste your official Instagram profile URL and `@handle`.
3. **`facebookUrl` & `facebookLabel`**: Paste your official Facebook business page URL (optional).
4. **`hideUnconfiguredButtons`**:
   - `false` (default): Shows unconfigured buttons in a clearly labelled `"Coming soon"` state with a helpful toast on click (no dead links).
   - `true`: Automatically hides any button whose URL is empty `""`.

> **Client Template Reuse**: Duplicate this folder, replace `icons/` + `assets/logo-rsr.svg`, and update `js/config.js` + `manifest.webmanifest` to launch a custom Digital Visiting Card PWA for any RSR Creative Studio client.

---

## GitHub Pages Deployment Instructions

1. Create a new public GitHub repository (for example, `rsr-digital-card` or `rsrcreativestudio.github.io`).
2. Upload all files and folders from `rsr-creative-studio-pwa/` to the root of your repository's `main` branch (so `index.html`, `manifest.webmanifest`, and `service-worker.js` sit at the repository root).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish your HTTPS URL (e.g., `https://<username>.github.io/<repo-name>/`).
7. **Updating Deployed Files Later**: Whenever you edit HTML/CSS/JS, bump `CACHE_VERSION` (e.g., `"v1.0.0"` → `"v1.0.1"`) at the top of `service-worker.js` so returning visitors receive the fresh version immediately.

---

## Browser & Device Feature Support Notes

- **HTTPS Required for PWA & Service Worker**: PWA installation (`beforeinstallprompt`), offline caching (`service-worker.js`), and Clipboard API require HTTPS (provided automatically by GitHub Pages) or `http://localhost`. Opening `index.html` directly via `file://` will not register the service worker.
- **Android (Chrome / Edge / Samsung Internet)**: Supports the native `beforeinstallprompt` install dialog when tapping **ADD TO HOME SCREEN**. If the browser has not yet fired the prompt (or in Firefox/in-app browsers), the app shows clear manual Android installation steps.
- **iOS (iPhone / iPad Safari)**: Apple does not expose `beforeinstallprompt`. Tapping **ADD TO HOME SCREEN** automatically detects iOS Safari and opens a step-by-step bottom sheet (`Share → Add to Home Screen → Add`).
- **Web Share API**: Supported natively on Android Chrome, iOS Safari, and modern Edge/Safari desktop. On unsupported desktop browsers, **SHARE CARD** automatically falls back to copying the URL to the clipboard (with confirmation toast) or a manual copy input modal.
- **Offline Support**: After the first successful online visit over HTTPS, both `index.html` and `website.html` load offline from the service worker cache. External services (`WhatsApp`, `Google Maps`, `Instagram`, `Facebook`) require an active internet connection; tapping them offline displays an honest offline notification.

---

## Functional QA Checklist (19 Points)

| # | Check | Status / Notes |
|---|-------|----------------|
| 1 | Call button opens `tel:+919815963771` | Verified in code & automated DOM test |
| 2 | WhatsApp button opens `wa.me/919815963771` with exact URL-encoded message | Verified in code & automated test |
| 3 | Maps button opens configured `mapsUrl` or shows safe unavailable state | Verified (configure `mapsUrl` in `js/config.js`) |
| 4 | Email button opens `mailto:thersrstudio@gmail.com` with exact subject | Verified in code & automated DOM test |
| 5 | Instagram opens configured `instagramUrl` or shows safe unavailable state | Verified (configure `instagramUrl` in `js/config.js`) |
| 6 | Facebook opens configured `facebookUrl` or shows safe unavailable state | Verified (configure `facebookUrl` in `js/config.js`) |
| 7 | Share button invokes `navigator.share` on supported devices | Verified in `js/app.js` (test on live mobile HTTPS) |
| 8 | Clipboard & manual copy fallback works when Web Share unavailable | Verified in `js/app.js` |
| 9 | Add to Home Screen uses `beforeinstallprompt` on supported Android browsers | Verified in `js/app.js` (test on live Android Chrome HTTPS) |
| 10 | iOS Safari detection displays tailored iOS Add to Home Screen modal | Verified in `js/app.js` (test on live iOS Safari) |
| 11 | `manifest.webmanifest` is valid JSON with standalone mode & 192/512 icons | Verified programmatically |
| 12 | `service-worker.js` registers cleanly with `./` relative scope | Verified syntax & scope logic (test on live HTTPS) |
| 13 | Offline app shell caches all relative assets & guards external links | Verified asset manifest & offline handler (test live on GH Pages) |
| 14 | Visit Website navigates to `./website.html` and Back to Digital Card returns to `./index.html` | Verified |
| 15 | All internal anchors (`#home`, `#about`, `#services`, `#packages`, `#why-us`, `#contact`) match IDs | Verified programmatically |
| 16 | Zero broken images or missing local asset files | Verified programmatically |
| 17 | Zero JavaScript syntax errors (`node --check`) | Verified programmatically |
| 18 | All buttons/links are keyboard accessible with visible focus states & Escape modal close | Verified in HTML/CSS/JS |
| 19 | All paths use relative `./` URLs compatible with GitHub Pages project subpaths | Verified programmatically |
