# tina-mgeom

Website for MGEOM (mgeom.cz), rebuilt from the Webflow site. Next.js (App Router, TypeScript) with
static export: the build is plain HTML/CSS/JS, so it deploys to any static host.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the deployable site to out/
```

Deploy only `out/`. Project pages keep their old URLs (`/subpages/<slug>.html`).

Source:

- `app/page.tsx`: homepage (services list lives at the top of the file)
- `app/subpages/[slug]/page.tsx`: project detail pages, generated from `lib/projects.tsx`
- `app/subpages/gdpr/`, `app/subpages/cookies/`: legal pages
- `lib/projects.tsx`: project data; `featured: true` puts a project in the homepage slider
- `lib/site.ts`: contact details and menu links
- `components/`: header (mobile menu), footer, project slider, page shells
- `app/globals.css`: the one stylesheet (per-page typography is scoped by the wrapper class `page-home`, `page-repy`, `page-ponikla`, `page-legal`)
- `public/images/`, `public/robots.txt`, `public/sitemap.xml`: copied to `out/` as they are

Not used on the website (`data/not-used/`, exclude it when zipping for the client):

- `data/not-used/images/`: photos not referenced by any page
- `data/not-used/docs/`: handoff notes, evaluations and source plans from the client

`.pages.yml` and `data/site.yml` are the Pages CMS configuration and stay where they are.
