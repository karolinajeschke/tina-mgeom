import type { ReactNode } from "react";
import repyVerejneOsvetleni from "@/content/projects/repy-verejne-osvetleni.json";
import praha9KolbenparkVn from "@/content/projects/praha9-kolbenpark-vn.json";
import praha4HvezdovaPolohopis from "@/content/projects/praha4-hvezdova-polohopis.json";
import obecPoniklaRd from "@/content/projects/obec-ponikla-rd.json";

// Texts, photos and the homepage card of each project are edited in /admin
// (content/projects/<slug>.json, defined in tina/config.ts). What stays here is code the client
// must not change: the URL slug, the page's typography class and the drawing legends.

type ProjectContent = {
  /** Position in the homepage slider. */
  order: number;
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
};

export type Project = ProjectContent & {
  slug: string;
  /** Scopes typography in globals.css. */
  pageClass: "page-ponikla" | "page-repy";
  /** Legend lifted out of the drawing and shown below the image. */
  legend?: ReactNode;
};

// A new project needs an entry here and a JSON file in content/projects/.
const code: { slug: string; content: ProjectContent; pageClass: Project["pageClass"]; legend?: ReactNode }[] = [
  {
    slug: "repy-verejne-osvetleni",
    content: repyVerejneOsvetleni,
    pageClass: "page-repy",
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
    content: praha9KolbenparkVn,
    pageClass: "page-repy",
  },
  {
    slug: "praha4-hvezdova-polohopis",
    content: praha4HvezdovaPolohopis,
    pageClass: "page-repy",
  },
  {
    slug: "obec-ponikla-rd",
    content: obecPoniklaRd,
    pageClass: "page-ponikla",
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

export const projects: Project[] = code
  .map(({ content, ...rest }) => ({ ...content, ...rest }))
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
