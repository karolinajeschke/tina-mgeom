# tina-mgeom

Website for MGEOM (mgeom.cz), rebuilt from the Webflow site. Next.js (App Router, TypeScript) with
static export: the build is plain HTML/CSS/JS, so it deploys to any static host.

```bash
npm install
npm run dev        # site on http://localhost:3000, CMS at http://localhost:3000/admin/index.html
npm run build      # Tina admin + site; needs NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN
npm run build:site # site only, no Tina Cloud needed
```

Node 22 or 24 (`.nvmrc`; the Tina CLI does not support newer). Every push to `main` builds `out/`
and uploads it over FTPS to the Wedos webhosting of https://www.mgeom.cz/ (`.github/workflows/deploy.yml`).
That needs the repo secrets `WEDOS_FTP_SERVER`, `WEDOS_FTP_USERNAME` and `WEDOS_FTP_PASSWORD`; without
them the deploy step is skipped. Optional repo variables: `WEDOS_FTP_PROTOCOL` (`ftp` if FTPS fails)
and `WEDOS_FTP_DIR` (default `www/`). Only files the deploy uploaded itself are ever deleted on the
server, so Wedos' `domains/` and `subdom/` folders stay.

`public/.htaccess` replaces the one on Wedos: Wedos' default rules (subdomains, aliases) unchanged,
plus a 301 from http:// and `mgeom.cz` to `https://www.mgeom.cz` (the Tina login needs one host), serving `/subpages/gdpr` from `gdpr.html` and the 404 page. Project pages keep their old URLs
(`/subpages/<slug>.html`).

The client edits content at `/admin` (TinaCMS + Tina Cloud). Each save is a commit to GitHub, which
triggers a rebuild. The admin is built only when the repo secrets `NEXT_PUBLIC_TINA_CLIENT_ID` and
`TINA_TOKEN` (read-only) are set; without them the workflow deploys the site without `/admin`.

Source:

- `content/`: everything the client edits in TinaCMS (`/admin`); the fields are defined in `tina/config.ts`
  - `homepage.json`: hero, about, services; `site/settings.json`: contacts and footer tagline
  - `projects/<slug>.json`: texts, images and homepage card of each project page
- `app/page.tsx`: homepage layout, reads `content/homepage.json`
- `components/ServiceIcon.tsx`: service icons, picked by name in the CMS
- `app/subpages/[slug]/page.tsx`: project detail pages, generated from `lib/projects.tsx`
- `app/subpages/gdpr/`, `app/subpages/cookies/`: legal pages
- `lib/projects.tsx`: merges `content/projects/` with what stays in code (slug, page class, drawing
  legend); `featured: true` puts a project in the homepage slider. A new project needs an entry here
  plus a JSON file, and a line in `public/sitemap.xml`
- `lib/site.ts`: contact details (from `content/site/settings.json`) and menu links
- `components/`: header (mobile menu), footer, project slider, page shells
- `app/globals.css`: the one stylesheet (per-page typography is scoped by the wrapper class `page-home`, `page-repy`, `page-ponikla`, `page-legal`)
- `public/images/`, `public/robots.txt`, `public/sitemap.xml`: copied to `out/` as they are

Not used on the website (`data/not-used/`, exclude it when zipping for the client):

- `data/not-used/images/`: photos not referenced by any page
- `data/not-used/docs/`: handoff notes, evaluations and source plans from the client
