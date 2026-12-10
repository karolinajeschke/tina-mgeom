import type { Metadata } from "next";
import { Fragment } from "react";
import PageShell from "@/components/PageShell";
import ProjectsSlider from "@/components/ProjectsSlider";
import { projects } from "@/lib/projects";
import { contact } from "@/lib/site";
import ServiceIcon from "@/components/ServiceIcon";
// Editable in /admin (see tina/config.ts).
import home from "@/content/homepage.json";

export const metadata: Metadata = {
  title: "MGeom s.r.o. - geodetické služby",
  description:
    "Geodetické služby v Praze a okolí: vytyčení hranic pozemků a staveb, geometrické plány, digitální technická mapa (DTM), zaměření inženýrských sítí a podklady pro projekci. 20+ let praxe.",
  keywords:
    "geodet, geodetické služby, geodet Praha, vytyčení hranic pozemku, vytyčení stavby, geometrický plán, digitální technická mapa, DTM, GAD, zaměření inženýrských sítí, polohopis, výškopis, dělení pozemků, MGeom",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PageShell pageClass="page-home">
      <section className="hero">
        <div className="container">
          <h1>
            {home.hero.title.split("\n").map((line, i) => (
              <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>
            ))}
          </h1>
          <p>{home.hero.text}</p>
          <div className="btn-row">
            <a href="#kontakt" className="btn btn-white">{home.hero.primaryButton}</a>
            <a href="#sluzby" className="btn btn-ghost-white">{home.hero.secondaryButton}</a>
          </div>
        </div>
      </section>

      <section className="about" id="o-nas">
        <div className="container about-grid">
          <div>
            <h2>{home.about.title}</h2>
            <p className="about-bio">{home.about.bio}</p>
            <div className="about-chips">
              {(home.about.chips ?? []).map((c, i) => (
                <span key={i} className="chip">{c}</span>
              ))}
            </div>
            <div className="about-person">
              <strong>{home.about.name}</strong>
              <span>{home.about.role}</span>
            </div>
          </div>
          <div className="about-img">
            <img src={home.about.image} alt={home.about.imageAlt} />
          </div>
        </div>
      </section>

      <section className="section bg-neutral" id="sluzby">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{home.servicesTitle}</h2>
            </div>
          </div>
          <div className="services-grid" role="list">
            {(home.services ?? []).map((s, i) => (
              <a key={i} href="#sluzby" className="service-card" role="listitem">
                <div className="service-img"><img src={s.image} alt="" /></div>
                <div className="service-body">
                  <div className="icon-tile">
                    <ServiceIcon name={s.icon} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="projekty">
        <div className="container">
          <ProjectsSlider projects={projects.filter((p) => p.featured)} />
        </div>
      </section>

      <section className="contact-strip bg-neutral" id="kontakt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="subtitle">Kontakt</span>
              <h2>{home.contactTitle}</h2>
            </div>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="icon-tile"><img src="/images/icon-2-home-contact-links.svg" alt="" /></div>
              <div>
                <h2>Telefon</h2>
                <a href={contact.phoneHref} className="u-link">{contact.phone}</a>
              </div>
            </div>
            <div className="contact-card">
              <div className="icon-tile"><img src="/images/icon-1-home-contact-links.svg" alt="" /></div>
              <div>
                <h2>E-mail</h2>
                <a href={contact.emailHref} className="u-link">{contact.email}</a>
              </div>
            </div>
            <div className="contact-card">
              <div className="icon-tile"><img src="/images/icon-3-home-contact-links.svg" alt="" /></div>
              <div>
                <h2>Sídlo firmy</h2>
                <a href={contact.mapHref} target="_blank" rel="noopener" className="u-link">{contact.address}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
