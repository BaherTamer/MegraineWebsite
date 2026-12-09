# Megraine Website

The website for [Megraine](https://apps.apple.com/app/id6837993242), a simple migraine tracker for iPhone. It's served by GitHub Pages at <https://bahertamer.github.io/MegraineWebsite/>.

Plain HTML, CSS and JavaScript, with no build step and no dependencies.

| Path | Page |
|---|---|
| `index.html` | Home: hero with a working Today demo, sample History year, features, developer note |
| `privacy/index.html` | Privacy Policy (the App Store Connect Privacy Policy URL) |
| `support/index.html` | Support (the App Store Connect Support URL). The form opens the visitor's Mail app with a `mailto:` link, because Pages can't receive forms. |
| `404.html` | Served by Pages for any missing path. Its URLs are root-relative (`/MegraineWebsite/...`) because it can be served at any depth. |
| `assets/site.css` | All styles. Colors come from the app's asset catalog. |
| `assets/home.js`, `assets/support.js` | The Today demo and sample year; the contact form. |
| `sitemap.xml` | Submitted to Search Console. A project site can't have its own `robots.txt`: crawlers only read the one at the host root. |

## Preview locally

Serve the folder above this repo so the site loads under the same `/MegraineWebsite/` path as on Pages:

```bash
cd .. && python3 -m http.server 8790
```

Then open <http://localhost:8790/MegraineWebsite/>.

## App Store links

Every download link is `https://apps.apple.com/app/apple-store/id6837993242?pt=128856732&ct=<placement>&mt=8`. `ct` names where the link sits (`website-hero`, `website-note`), so App Store Connect → App Analytics → Sources shows which one brought each download.

## Going live

1. Make the repo public, then Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
2. App Store Connect, before submitting the app for review:
   - Marketing URL: `https://bahertamer.github.io/MegraineWebsite/`
   - Support URL: `https://bahertamer.github.io/MegraineWebsite/support/`
   - Privacy Policy URL: `https://bahertamer.github.io/MegraineWebsite/privacy/`
3. [Google Search Console](https://search.google.com/search-console): add a **URL prefix** property for `https://bahertamer.github.io/MegraineWebsite/`. Verify with the **HTML tag** method: paste the tag where the comment in `index.html`'s `<head>` says. Then submit `sitemap.xml` and use URL Inspection → Request Indexing on Home.
4. [Bing Webmaster Tools](https://www.bing.com/webmasters): import the site from Search Console.
5. Check the structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results) on the live Home URL.
6. On this repo's GitHub page: set the website field to the Pages URL, and add the topics `migraine`, `migraine-tracker`, `headache-diary`, `ios`, `swiftui`.
7. Get links to the site: the Swifteer website, launch posts and press (see the launch plan). Links from other sites affect search ranking more than anything on these pages.

## Later

- When the app is localized, add translated pages (Spanish first) with `hreflang` links between them.
- When the App Store has ratings, add an `aggregateRating` to the JSON-LD in `index.html`, using the real figures only.
- If the site moves to a custom domain, add a `CNAME` file and update every `https://bahertamer.github.io/MegraineWebsite/` URL (canonicals, Open Graph, JSON-LD, sitemap) and the `/MegraineWebsite/` paths in `404.html`.
