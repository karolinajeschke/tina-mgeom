"use client";

import { useState } from "react";
import type { NavLink } from "@/lib/site";

type Props = { nav: NavLink[]; home?: boolean };

export default function SiteHeader({ nav, home = false }: Props) {
  const [open, setOpen] = useState(false);
  const prefix = home ? "" : "/";

  return (
    <header className={open ? "header open" : "header"}>
      <div className="container">
        <a href={`${prefix}#top`} className="logo">
          <img src="/images/logo.png" alt="mgeom.cz" />
        </a>
        <div className="header-right">
          <nav className="nav" aria-label="Hlavní menu">
            {nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <a href={`${prefix}#kontakt`} className="btn btn-sm">
            Poptat cenu
          </a>
          <button
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
