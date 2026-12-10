import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProjectsSlider from "@/components/ProjectsSlider";
import { projects } from "@/lib/projects";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "MGeom s.r.o. - geodetické služby",
  description:
    "Geodetické služby v Praze a okolí: vytyčení hranic pozemků a staveb, geometrické plány, digitální technická mapa (DTM), zaměření inženýrských sítí a podklady pro projekci. 20+ let praxe.",
  keywords:
    "geodet, geodetické služby, geodet Praha, vytyčení hranic pozemku, vytyčení stavby, geometrický plán, digitální technická mapa, DTM, GAD, zaměření inženýrských sítí, polohopis, výškopis, dělení pozemků, MGeom",
  alternates: { canonical: "/" },
};

const services = [
  {
    image: "geometrak.jpg",
    title: "Digitální technická mapa kraje (DTM)",
    text: "Zpracování geodetické aktualizační dokumentace (GAD), aktualizace základní prostorové situace (ZPS) pro kolaudaci.",
    icon: (
      <>
        <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
        <path d="M9 4v14M15 6v14" />
      </>
    ),
  },
  {
    image: "zceleni.jpg",
    title: "Geometrický plán",
    text: "Vyhotovení plánu pro rozdělení a změnu hranic pozemků, vyznačení a změnu obvodu budovy, vymezení věcného břemene.",
    icon: (
      <>
        <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4Z" />
        <path d="M14 3v4h4" />
        <path d="M9 12.5h6M9 16.5h4" />
      </>
    ),
  },
  {
    image: "interier.jpg",
    title: "Geodetické zaměření pro projekční práce",
    text: "Pasport staveb, polohopis a výškopis pozemku pro projektování nové nemovitosti a tras inženýrských sítí.",
    icon: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5" />
        <circle cx="12" cy="12" r="1.4" fill="#fff" stroke="none" />
      </>
    ),
  },
  {
    image: "inzen.jpg",
    title: "Geodetické zaměření tras inženýrských sítí",
    text: "Geodetické zaměření tras inženýrských sítí.",
    icon: (
      <>
        <circle cx="5" cy="6" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M7 6h10M6.3 7.7 10.7 16.3M17.7 7.7 13.3 16.3" />
      </>
    ),
  },
  {
    image: "vytycen.jpg",
    title: "Vytyčení",
    text: "Vytyčení hranic pozemků dle aktuální katastrální mapy, vytyčení RD a jiných staveb, trasy inženýrských sítí.",
    icon: (
      <>
        <path d="M12 21s6.5-5.8 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.2 12 21 12 21Z" />
        <circle cx="12" cy="10.5" r="2.3" />
      </>
    ),
  },
  {
    image: "projekcni.jpg",
    title: "Inženýring",
    text: "Vyřešení nesouladu s katastrem nemovitostí, vyřízení dělení a scelení pozemků, vyplnění potřebných formulářů pro zápis do katastru nemovitostí, vypracování DIO, vyřízení výkopových prací záborů se silničním správním úřadem a dotčenými orgány.",
    icon: (
      <>
        <path d="M9 5H6.5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H15" />
        <path d="M9 4h6v3H9V4Z" />
        <path d="m9 13.5 2 2 4-4.5" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <PageShell pageClass="page-home">
      <section className="hero">
        <div className="container">
          <h1>
            Měříme s přesností,
            <br />
            na které můžete stavět
          </h1>
          <p>
            Profesionální geodetické služby pro přesné měření. Nabízíme vytyčování hranic, staveb, vyhotovení
            geometrických plánů, zaměření inženýrských sítí a další.
          </p>
          <div className="btn-row">
            <a href="#kontakt" className="btn btn-white">Získat nabídku</a>
            <a href="#sluzby" className="btn btn-ghost-white">Naše služby</a>
          </div>
        </div>
      </section>

      <section className="about" id="o-nas">
        <div className="container about-grid">
          <div>
            <h2>20 let zkušeností z oboru, s každodenní prací v terénu</h2>
            <p className="about-bio">
              Jsem specialista v oboru geodézie s více než 20 lety odborné praxe. Svou práci stavím na
              profesionalitě, preciznosti a vysoké kvalitě poskytovaných služeb. Nabízím spolehlivá a přesná měření
              a komplexní řešení v souladu s platnou legislativou i specifickými požadavky klienta.
            </p>
            <div className="about-chips">
              {["Geodet", "20+ let praxe", "Osobní přístup", "Komplexní služby"].map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>
            <div className="about-person">
              <strong>Miroslav Marinčič</strong>
              <span>jednatel společnosti MGeom s.r.o.</span>
            </div>
          </div>
          <div className="about-img">
            <img src="/images/miroslav.jpg" alt="Miroslav Marinčič při měření v terénu" />
          </div>
        </div>
      </section>

      <section className="section bg-neutral" id="sluzby">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Nabídka služeb</h2>
            </div>
          </div>
          <div className="services-grid" role="list">
            {services.map((s) => (
              <a key={s.title} href="#sluzby" className="service-card" role="listitem">
                <div className="service-img"><img src={`/images/${s.image}`} alt="" /></div>
                <div className="service-body">
                  <div className="icon-tile">
                    <svg viewBox="0 0 24 24" aria-hidden="true">{s.icon}</svg>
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
              <h2>Ozvěte se nám</h2>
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
