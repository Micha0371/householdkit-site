# householdkit-site

The HouseholdKit product and legal website, planned for `https://householdkit.app`.
It is operated by MW Software Solutions (Michael Würthner).

**Status:** drafts, not published. No Cloudflare Pages project exists yet. Each of the
following needs the owner's separate authorization:
- creating the Pages project;
- connecting the domain (a DNS change);
- deploying.

## Rules

- **Plain static HTML** with one local stylesheet. No build step and no dependencies.
- **Nothing that tracks or loads outside content:** no scripts, no cookies, no analytics, no web fonts, no third-party resources.
- **Delivered functionality only:** public text describes only what the apps actually do (PantryFlow decision S3-Q3).
- **One reviewed source:** the legal text comes from the PantryFlow repository's B5 records (`docs/release-readiness/` there). If the reviewed text changes, both places change.
