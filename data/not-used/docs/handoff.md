# MGeom.cz — handoff (tina-mgeom)

Updated 14 Dec 2026.

The MGeom website as a Next.js app with TinaCMS, so the client can edit texts and images at `/admin`
without touching code. The build is a static export (plain HTML/CSS/JS in `out/`) uploaded over
FTPS to the existing Wedos webhosting of www.mgeom.cz.

| | |
|---|---|
| Repo | [karolinajeschke/tina-mgeom](https://github.com/karolinajeschke/tina-mgeom) (private), branch `main` |
| Website | https://www.mgeom.cz/ on Wedos webhosting. Domain and DNS stay as they are |
| Live now | the static mgeom-web site, until the first deploy from this repo |
| CMS | https://www.mgeom.cz/admin/ after the first deploy |
| Static predecessor | `mgeom-web` repo (`clients/services/mgeom`), plain HTML, unchanged |

## Run locally

Node 22 or 24 (`.nvmrc`). The Tina CLI does not support newer versions.

```bash
npm install
npm run dev          # site http://localhost:3000, CMS http://localhost:3000/admin/index.html (local mode, edits the JSON files)
npm run build:site   # site only into out/, no Tina Cloud needed
npm run build        # Tina admin + site, needs NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN
```

## How it is put together

The README covers it file by file. In short:

- **Pages:** homepage `app/page.tsx`. Project pages are one template, `app/subpages/[slug]/page.tsx`,
  so the old URLs `/subpages/<slug>.html` still work. Legal pages are `app/subpages/gdpr/` and `cookies/`.
- **Content the client edits:** `content/` (JSON), with the fields defined in `tina/config.ts`.
  That covers `homepage.json` (hero, O nás, services), `site/settings.json` (contacts, footer
  tagline) and `projects/<slug>.json` (texts, images, homepage card, order, featured).
- **What stays in code:** layout, styling (`app/globals.css`), service icon SVGs
  (`components/ServiceIcon.tsx`, picked by name in the CMS), drawing legends, page classes and
  slugs (`lib/projects.tsx`), legal page texts, menu links (`lib/site.ts`).
- **Styling:** the original stylesheet, unchanged. Per-page typography is scoped by the wrapper
  class (`page-home`, `page-repy`, `page-ponikla`, `page-legal`), which was the `<body>` class in
  the static site.

## Editing and deploying

1. The client signs in at `/admin` (Tina Cloud) and saves.
2. Each save is a commit to `main` on GitHub.
3. The commit triggers `.github/workflows/deploy.yml`, which builds `out/` and uploads the changed
   files over FTPS into `www/` on Wedos.

The workflow builds `/admin` only when the Tina secrets are set, and uploads only when the Wedos
FTP secrets are set (`WEDOS_FTP_SERVER`, `WEDOS_FTP_USERNAME`, `WEDOS_FTP_PASSWORD`). It never
deletes files it did not upload itself, so Wedos' `domains/` and `subdom/` folders stay. The client
can edit fields but cannot create or delete pages: required fields refuse an empty save so a bad
edit can't break the build.

`public/.htaccess` replaces the one on Wedos. It keeps Wedos' default rules (subdomains, aliases)
unchanged and adds: `/subpages/gdpr` served from `gdpr.html` (Next.js links pages without
`.html`), the 404 page, and a block on the deploy's state file. Tested on a local Apache 2.4.

**Adding a project** is a developer job: add a JSON file in `content/projects/`, an entry in
`lib/projects.tsx` (slug, page class, optional legend), and a line in `public/sitemap.xml`.

## Before launch

- [ ] **Get the Wedos FTP login** from whoever runs the hosting (Wedos admin → Webhosting → FTP:
      server like `xxxxx.wxx.wedos.net`, login like `wxxxxxx`, password). Add it as the three
      `WEDOS_FTP_*` repo secrets. If FTPS fails, add the repo variable `WEDOS_FTP_PROTOCOL` = `ftp`;
      if the web folder is not `www/`, add `WEDOS_FTP_DIR`.
- [ ] **Back up `www/` first** (the net2ftp download from 14 Dec 2026 is one). The first deploy
      overwrites `index.html`, `subpages/*.html` and `.htaccess`.
- [ ] **Run the first deploy** (Actions → Deploy → Run workflow), then check https://www.mgeom.cz/,
      a project page, `/subpages/gdpr` and https://www.mgeom.cz/admin/.
- [ ] **Tina Cloud:** add https://www.mgeom.cz as the site URL in the Tina Cloud project.
- [ ] **Invite the client** in Tina Cloud and walk them through one edit.
- [ ] **Turn off GitHub Pages** in the repo settings (Settings → Pages). It still serves the old
      test copy at kayaflows.com; the workflow no longer deploys there.
- [ ] **Review content with the client:** contacts, project texts, legal pages (both say
      "Platné od 8.12.2026").
- [ ] **Cookies page:** it says the site stores nothing in the browser. True for visitors; the
      `/admin` editor keeps its sign-in in local storage. Fine for a staff-only tool, but reword
      if the client wants it exact.

## Known gaps and notes

- Old files from the static site stay on Wedos after the first deploy (`css/style.css`,
  `images/vytyceni.jpg`); nothing links to them. Delete them by FTP if you want `www/` tidy.
- `/subpages/gdpr/` with a trailing slash gives 404; nothing links that way.
- `obec-ponikla-rd` is built and reachable at `/subpages/obec-ponikla-rd.html`, but is not
  featured on the homepage and not in the sitemap (it was replaced by KolbenPark and Hvězdova).
- The sitemap is hand-written. Update `lastmod` and add new projects by hand.
- `public/images/` is 16 MB. The biggest files are `inzen.jpg` (4.4 MB), `zceleni.jpg` and
  `geosite.jpg` (about 1 MB each). Resizing to display size plus WebP would cut most of that.
- `public/images/20260630_130737488_iOS.heic` (2.2 MB) is used by no page, but it sits in
  `public/`, so it is deployed and publicly reachable. Move it to `data/not-used/images/` or delete it.
- `next dev` re-creates `AGENTS.md` if deleted. It is committed on purpose.
- `data/not-used/` is working material (evaluations, client source plans, unused photos). It is
  in the repo but not part of the build.

## History

- **10 Dec 2026:** static mgeom-web site converted to Next.js (App Router, TypeScript, static
  export). Moved to its own repo `tina-mgeom`; the Next.js branch was removed from mgeom-web, which
  keeps the static site as before.
- **10 Dec 2026:** GitHub Pages deploy workflow, custom domain kayaflows.com, Cloudflare/wrangler
  tried and dropped. TinaCMS added: site settings, homepage and projects moved to `content/`.
- **14 Dec 2026:** deploy switched to FTPS upload to Wedos (www.mgeom.cz), with `public/.htaccess`.
  The GitHub Pages test deploy and the `kayaflows.com` CNAME were removed.
- The static-site handoff (O nás A/B toggle, Oct 2026 design changes) is in the mgeom-web repo at
  `data/not-used/docs/handoff.md`.
