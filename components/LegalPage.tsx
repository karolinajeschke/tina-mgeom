import type { ReactNode } from "react";
import Link from "next/link";
import PageShell from "./PageShell";

type Props = { title: string; current: "gdpr" | "cookies"; updated: string; children: ReactNode };

// TODO before launch: fill in every .todo placeholder and the effective date, then remove the highlight.
export default function LegalPage({ title, current, updated, children }: Props) {
  return (
    <PageShell pageClass="page-legal" current={current}>
      <section className="legal-page">
        <div className="container legal-wrap">
          <Link href="/#top" className="breadcrumb">&larr; Zpět na web</Link>
          <span className="subtitle">Právní informace</span>
          <h1>{title}</h1>
          <p className="legal-updated">Platné od {updated}</p>
          {children}
        </div>
      </section>
    </PageShell>
  );
}
