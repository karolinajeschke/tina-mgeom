import type { ReactNode } from "react";

export type Project = {
  slug: string;
  /** Scopes typography in globals.css. */
  pageClass: "page-ponikla" | "page-repy";
  /** Shown in the "Realizované projekty" slider on the homepage. */
  featured: boolean;
  title: string;
  metaDescription: string;
  keywords: string;
  lead: string;
  location: string;
  services: string;
  date: string;
  image: string;
  imageAlt: string;
  card: { title: string; text: string; date: string; image: string; imageAlt: string };
  /** Legend lifted out of the drawing and shown below the image. */
  legend?: ReactNode;
};

export const projects: Project[] = [
  {
    slug: "repy-verejne-osvetleni",
    pageClass: "page-repy",
    featured: true,
    title: "Řepy - veřejné osvětlení",
    metaDescription:
      "Reference MGeom s.r.o.: zaměření trasy veřejného osvětlení včetně stožárů v Praze-Řepích a podklad pro dokumentaci skutečného provedení.",
    keywords:
      "zaměření inženýrských sítí, veřejné osvětlení, dokumentace skutečného provedení, Řepy, Praha, geodet, MGeom",
    lead: "Zaměření průběhu trasy veřejného osvětlení včetně stožárů a příprava podkladu pro dokumentaci skutečného provedení.",
    location: "Praha – Řepy",
    services: "Dokumentace skutečného provedení (DSPS)",
    date: "Březen 2025",
    image: "/images/repy-dsps-v.png",
    imageAlt: "Zaměření trasy veřejného osvětlení – Řepy, dokumentace skutečného provedení",
    card: {
      title: "Řepy - veřejné osvětlení",
      text: "Zaměření průběhu trasy veřejného osvětlení včetně stožárů a příprava podkladu pro dokumentaci skutečného provedení",
      date: "Mar 2025",
      image: "/images/repy-dsps.png",
      imageAlt: "Zaměření veřejného osvětlení Řepy",
    },
    legend: (
      <>
        <ul className="legend-list">
          <li>
            <span className="legend-sym"><span className="sym-pole"></span></span>
            <span>
              Stožár K 5 133/89/60 – třístupňový bezpaticový, žárové zinkování DOS 50 (Kooperativa, AMAKO)
              <small>Stožárová výzbroj SV 9.16.5 · svítidlo Philips 17,4 W ELEKTRA S M2BM2 2K7 730 B121 ZAS B1</small>
            </span>
          </li>
          <li><span className="legend-sym"><span className="sym-line-solid"></span></span><span>Kabel CYKY 4×16</span></li>
          <li><span className="legend-sym"><span className="sym-pipe"></span></span><span>Trubka ohebná KABUFLEX R 63</span></li>
          <li><span className="legend-sym"><span className="sym-earth"></span></span><span>Zemnící drát FeZn 10 mm v celé délce</span></li>
        </ul>

        <div className="specs">
          <div className="spec">
            <h3>Řez uložení kabelové trasy ve volném terénu</h3>
            <ul>
              <li>tráva, povrch terénu</li>
              <li>výkopová zemina</li>
              <li>výstražná PVC fólie</li>
              <li>kabel VO v chráničce v pískovém loži</li>
              <li>drát FeZn ⌀10</li>
            </ul>
          </div>
          <div className="spec">
            <h3>Řez uložení kabelové trasy v chodníku – asfalt</h3>
            <ul>
              <li>kryt chodníku – 50 litý asfalt</li>
              <li>zpevněný podklad – 100 beton</li>
              <li>výkopová zemina</li>
              <li>výstražná PVC fólie</li>
              <li>kabel VO v chráničce v pískovém loži</li>
              <li>drát FeZn ⌀10</li>
            </ul>
          </div>
        </div>

        <p className="legend-note">Rozměry řezů jsou uvedeny v mm (hloubka uložení 800, šířka výkopu 350).</p>
      </>
    ),
  },
  {
    slug: "praha9-kolbenpark-vn",
    pageClass: "page-repy",
    featured: true,
    title: "Praha 9 - KolbenPark, kabely 22 kV",
    metaDescription:
      "Reference MGeom s.r.o.: zaměření a zakótování tras kabelů VN 22 kV k nové trafostanici TS 981, KolbenPark 2. etapa, ul. Trakční, Praha 9 – Vysočany.",
    keywords:
      "zaměření kabelové trasy, VN 22 kV, trafostanice, kóty tras, KolbenPark, Vysočany, geodet, MGeom",
    lead: "Zaměření a zakótování tras kabelů VN 22 kV k nové trafostanici TS 981 v ulici Trakční v rámci 2. etapy KolbenParku.",
    location: "Praha 9 – Vysočany",
    services: "Zaměření a kóty tras VN",
    date: "Listopad 2026",
    image: "/images/kolbenpark-vn-v.png",
    imageAlt: "Kóty tras VN 22 kV – KolbenPark, Praha 9 – Vysočany",
    card: {
      title: "Praha 9 - KolbenPark, kabely 22 kV",
      text: "Zaměření a zakótování tras kabelů VN 22 kV k nové trafostanici TS 981 v rámci 2. etapy KolbenParku",
      date: "Nov 2026",
      image: "/images/kolbenpark-vn.png",
      imageAlt: "Kóty tras VN 22 kV KolbenPark",
    },
  },
  {
    slug: "praha4-hvezdova-polohopis",
    pageClass: "page-repy",
    featured: true,
    title: "Praha 4 - Hvězdova, rampa 5. května",
    metaDescription:
      "Reference MGeom s.r.o.: zaměření polohopisu a výškopisu pro projekt světelného signalizačního zařízení a zákres hranic pozemků, Hvězdova – rampa 5. května, Praha 4 – Nusle.",
    keywords:
      "zaměření polohopisu, výškopis, podklady pro projekt, světelná signalizace, zákres hranic, Nusle, geodet, MGeom",
    lead: "Zaměření polohopisu a výškopisu pro projekt světelného signalizačního zařízení SSZ 4.461 na křižovatce Hvězdova – rampa 5. května, včetně zákresu hranic pozemků.",
    location: "Praha 4 – Nusle",
    services: "Polohopis a výškopis, zákres hranic",
    date: "Září 2026",
    image: "/images/hvezdova-polohopis-v.png",
    imageAlt: "Polohopisná a výškopisná mapa – Hvězdova, rampa 5. května, Praha 4 – Nusle",
    card: {
      title: "Praha 4 - Hvězdova, rampa 5. května",
      text: "Zaměření polohopisu a výškopisu pro projekt světelné signalizace a zákres hranic pozemků",
      date: "Sep 2026",
      image: "/images/hvezdova-polohopis.png",
      imageAlt: "Polohopis a výškopis Hvězdova, Praha 4",
    },
  },
  {
    // Not linked from the homepage (replaced by KolbenPark/Hvězdova), page kept.
    slug: "obec-ponikla-rd",
    pageClass: "page-ponikla",
    featured: false,
    title: "Obec Poniklá - RD",
    metaDescription:
      "Reference MGeom s.r.o.: zaměření polohopisu a výškopisu pro projekční práce na rodinný dům v obci Poniklá.",
    keywords: "zaměření polohopisu, výškopis, podklady pro projekt, rodinný dům, Poniklá, geodet, MGeom",
    lead: "Zaměření polohopisu a výškopisu pro projekční práce na rodinný dům v obci Poniklá.",
    location: "Poniklá",
    services: "Polohopis a výškopis",
    date: "Březen 2025",
    image: "/images/ponikla-tach-v.png",
    imageAlt: "Zaměření polohopisu a výškopisu – Poniklá, rodinný dům",
    card: {
      title: "Obec Poniklá - RD",
      text: "Zaměření polohopisu a výškopisu pro projekční práce na rodinný dům v obci Poniklá",
      date: "Mar 2025",
      image: "/images/ponikla-tach.png",
      imageAlt: "Zaměření polohopisu Poniklá",
    },
    legend: (
      <>
        <ul className="legend-list">
          <li><span className="legend-sym"><span className="sym-tree"></span></span>lípa, obvod kmene cca 3 m</li>
          <li><span className="legend-sym"><span className="sym-pole"></span></span>sloup dřevěný s patkou</li>
          <li><span className="legend-sym"><span className="sym-shrub"></span></span>křoviny</li>
          <li><span className="legend-sym"><span className="sym-line-dash"></span></span>silnoproudé, slaboproudé vrchní vedení</li>
          <li><span className="legend-sym"><span className="sym-line-solid"></span></span>terénní hrana, pata</li>
          <li><span className="legend-sym"><span className="sym-hatch"></span></span>svahové šrafy</li>
        </ul>
        <p className="legend-note">
          Hranice pozemků převzatá z digitální katastrální mapy &ndash; přesnost bodů není znázorněna a stř. souř.
          chyba M<sub>xy</sub> může dosahovat až 1,00 m. Pokud má dojít ke zpřesnění polohy hranic, je nutná
          konzultace s geodetem.
        </p>
      </>
    ),
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
