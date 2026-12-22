# Changelog

## 1.0.1

**If you copied the author box into your theme before 22 December 2026, copy it
again.** The earlier example looked people up under the wrong plugin ID, so on
sites that installed the plugin from the registry it showed nothing.

- Articles have a `url` again, as in EmDash's own markup.
- A breadcrumb trail needs at least two usable entries; otherwise it is left out.
- Authors, editors and contributors credited on a page that is not an article
  are linked to that page.
- "Delete data" on People refuses if the byline has been restored since the page
  was opened, or if not every byline could be checked.
- Saving a person while the site is set to "A person" no longer clears whether
  they work for the organization.
- The Expiring credentials widget says so when a site has too many bylines to
  check them all.
- Tested on EmDash 1.2.0 and 1.8.0. The minimum is still 1.2.0.

## 1.0.0

First public release. Schema Identity replaces EmDash's built-in JSON-LD with
one connected schema.org graph:

- Site identity as a Person, an Organization or both, with `worksFor` and
  `founder` as separate claims.
- Person credentials (`hasCredential`) and organisation certifications
  (`hasCertification`), with expiry handled per request and a Published switch.
- A Person node for every credited byline, with its own job title, expertise and
  credentials; role labels are mapped explicitly.
- `WebSite`, `WebPage`, `BlogPosting`, primary image and `BreadcrumbList`.
- Admin pages: Identity (with links for checking your markup), Credentials,
  People, Byline roles; an Expiring credentials dashboard widget.
- A public, read-only `people` route and an example author box for themes.
