"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { contact } from "@/lib/site";
import type { Project } from "@/lib/projects";

// Arrows scroll the track by one card and are disabled at either end.
export default function ProjectsSlider({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 2);
    setAtEnd(t.scrollLeft >= t.scrollWidth - t.clientWidth - 2);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: number) => {
    const t = track.current;
    const card = t?.firstElementChild;
    if (!t || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || "0");
    t.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <>
      <div className="section-head">
        <div>
          <h2>Realizované projekty</h2>
        </div>
        <div className="slider-arrows">
          <button className="slider-arrow" aria-label="Předchozí projekt" disabled={atStart} onClick={() => scroll(-1)}>
            <svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" /></svg>
          </button>
          <button className="slider-arrow" aria-label="Další projekt" disabled={atEnd} onClick={() => scroll(1)}>
            <svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8" /></svg>
          </button>
        </div>
      </div>
      <div className="projects-track slider-track" role="list" ref={track} onScroll={update}>
        {projects.map((p) => (
          <Link key={p.slug} className="project-card" href={`/subpages/${p.slug}`} role="listitem">
            <div className="project-img">
              <img src={p.card.image} alt={p.card.imageAlt} loading="lazy" />
            </div>
            <div className="project-body">
              <h3>{p.card.title}</h3>
              <p>{p.card.text}</p>
              <div className="project-meta">
                <img src="/images/icon-4-projects-service.svg" alt="" />
                {p.card.date}
              </div>
            </div>
          </Link>
        ))}
        <a className="project-card is-cta" href={contact.emailHref} role="listitem">
          <span className="project-cta-plus">+</span>
          <h3>Váš projekt?</h3>
          <p>Dejte nám vědět a vaši realizaci rádi přidáme mezi naše reference.</p>
          <span className="u-link">Získat nabídku</span>
          <span className="project-cta-email">{contact.email}</span>
        </a>
      </div>
    </>
  );
}
