# householdkit-site

The HouseholdKit product and legal website, planned for `https://householdkit.app`.
It is operated by MW Software Solutions (Michael Würthner).

**Status:** published on 30 November 2026 (owner decision), on Cloudflare Pages: project
`householdkit-site`, production branch `main`, domain `householdkit.app`. Every merge to `main`
deploys. The privacy pages say "Version of 2 December 2026" (corrected permission list for app
0.1.1); change that date when the legal text changes. The legal review is pending: the owner accepted the risk for the supervised beta, and
the review comes before Google Play's closed test.

## Rules

- **Plain static HTML** with one local stylesheet. No build step and no dependencies.
- **Nothing that tracks or loads outside content:** no scripts, no cookies, no analytics, no web fonts, no third-party resources.
- **Delivered functionality only:** public text describes only what the apps actually do (PantryFlow decision S3-Q3).
- **One reviewed source:** the legal text comes from the PantryFlow repository's B5 records (`docs/release-readiness/` there). If the reviewed text changes, both places change.

## Structure

| File | URL |
|---|---|
| `site/index.html` | `/`: HouseholdKit |
| `site/impressum.html` | `/impressum` |
| `site/pantryflow/index.html`, `de.html` | `/pantryflow`, `/pantryflow/de` |
| `site/pantryflow/privacy.html`, `datenschutz.html` | `/pantryflow/privacy`, `/pantryflow/datenschutz` |
| `site/pantryflow/delete-account.html`, `konto-loeschen.html` | `/pantryflow/delete-account`, `/pantryflow/konto-loeschen` |
| `site/styles.css` | the only stylesheet |
| `site/_headers` | security headers for Cloudflare Pages: a content security policy allowing only the local stylesheet, no referrer, no MIME sniffing |

The PantryFlow app links to the four privacy and deletion URLs from Settings. Don't move them.

## Deployment (Cloudflare Pages, once authorized)

- **Build:** framework preset "None", no build command, output directory `site`.
- **Production branch:** `main`.
- **Domain:** `householdkit.app`, through the Cloudflare DNS that's already in place. The existing `auth.householdkit.app` email records stay untouched.
- **Security features:** keep features that set cookies (for example Bot Fight Mode) off for this site. Keep **Email Address Obfuscation** off: it rewrites the email addresses and adds a script, which the site's security policy blocks, so visitors would see "[email protected]" (found and switched off on 2026-11-30).

## Checks

- **Before every merge:** `node tools/check-site.cjs site`. It checks the following:
  - every page has a language, charset, viewport and title;
  - relative links and anchors resolve;
  - no script, iframe, image or import is used;
  - nothing is loaded from outside, except `mailto:` and `tel:` links.
- **Published pages carry no draft box, no `noindex` and no placeholder;** the checker reports any of them.
- **When the legal text changes:** update the date and keep the PantryFlow B5 records in step.
- **After each deployment:**
  - all URLs return HTTP 200 in the right language;
  - no response carries `Set-Cookie`;
  - the headers from `site/_headers` are present.
