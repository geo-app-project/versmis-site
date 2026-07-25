# versmis-site

Company website for **Versmis Ltd** — [versmis.com](https://versmis.com).

Static, hand-built site (no framework, no build step). Terminal/CLI aesthetic. Hosted on **GitHub Pages** with a custom domain.

## Structure

| File | Page |
|------|------|
| `index.html` | Home |
| `apps.html` | Apps (GeoApp) |
| `about.html` | About |
| `contact.html` | Contact |
| `legal.html` | Legal & company information |
| `privacy.html` | Company website privacy notice |
| `404.html` | Not-found page |
| `styles.css` | Shared design system |
| `script.js` | Theme toggle (light/dark, persisted) |
| `favicon.svg` | Site icon |
| `CNAME` | Custom domain for GitHub Pages (`versmis.com`) |
| `robots.txt`, `sitemap.xml` | Basic SEO |

## Editing

It's plain HTML/CSS. Edit a file, commit, push — GitHub Pages redeploys automatically (usually within a minute).

- **Add an app:** add a card in `apps.html`, and a line to the terminal listing in `index.html`.
- **Change colours/spacing:** edit the CSS custom properties at the top of `styles.css` (light and dark values).
- **Legal footer** appears on every page — update all pages if company details change.

## Notes

- No analytics, no cookies, no third-party trackers (keeps the privacy notice simple; no cookie banner required).
- Contact is `mailto:` only — no form, so no personal data is collected by the page itself.
- The privacy notice is a working draft and should be reviewed before relying on it.
