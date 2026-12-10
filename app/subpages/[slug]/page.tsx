import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getProject, projects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} | MGeom s.r.o.`,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: `/subpages/${p.slug}.html` },
  };
}

export default async function ProjectPage({ params }: Params) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <PageShell pageClass={p.pageClass}>
      <section className="project-detail">
        <div className="container detail-wrap">
          <Link href="/#projekty" className="breadcrumb">&larr; Zpět na projekty</Link>

          <div className="detail-head">
            <span className="subtitle">Realizovaný projekt</span>
            <h1>{p.title}</h1>
            <p className="detail-lead">{p.lead}</p>
          </div>

          <dl className="detail-meta">
            <div><dt>Lokalita</dt><dd>{p.location}</dd></div>
            <div><dt>Služby</dt><dd>{p.services}</dd></div>
            <div><dt>Datum</dt><dd>{p.date}</dd></div>
          </dl>

          <figure className="detail-figure">
            <img src={p.image} alt={p.imageAlt} />
          </figure>

          {p.legend && (
            <div className="legend">
              <h2>Legenda</h2>
              {p.legend}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
