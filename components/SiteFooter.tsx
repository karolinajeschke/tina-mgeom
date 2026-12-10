import Link from "next/link";
import { TAGLINE, contact, type NavLink } from "@/lib/site";

type Props = {
  menu: NavLink[];
  home?: boolean;
  /** Marks the matching legal link with aria-current="page". */
  current?: "gdpr" | "cookies";
};

export default function SiteFooter({ menu, home = false, current }: Props) {
  const prefix = home ? "" : "/";

  return (
    <footer className="footer">
      <div className="container">
        {!home && (
          <div className="footer-contacts">
            <a href={contact.phoneHref} className="footer-contact">
              <div className="icon-tile"><img src="/images/icon-1-footer-contact-links.svg" alt="" /></div>
              <div><strong>Telefon</strong><span>{contact.phone}</span></div>
            </a>
            <a href={contact.emailHref} className="footer-contact">
              <div className="icon-tile"><img src="/images/icon-2-footer-contact-links.svg" alt="" /></div>
              <div><strong>E-mail</strong><span>{contact.email}</span></div>
            </a>
            <div className="footer-contact">
              <div className="icon-tile"><img src="/images/icon-3-footer-contact-links.svg" alt="" /></div>
              <div><strong>Sídlo firmy</strong><span>{contact.addressShort}</span></div>
            </div>
          </div>
        )}

        <div className="footer-main">
          <div>
            <a href={`${prefix}#top`} className="footer-logo">
              <img src="/images/logo-footer.png" alt="mgeom.cz" />
            </a>
            <p className="footer-tagline">{TAGLINE}</p>
          </div>
          <div>
            <h4>Menu</h4>
            <ul className="footer-menu">
              {menu.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-company">
            MGeom s.r.o.<br />
            Miroslav Marinčič - jednatel<br />
            IČ: 22653449<br />
            Do Lipan 477/20, Kolovraty, 10300
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <nav className="footer-legal" aria-label="Právní informace">
          <Link href="/subpages/gdpr" aria-current={current === "gdpr" ? "page" : undefined}>
            Ochrana osobních údajů (GDPR)
          </Link>
          <Link href="/subpages/cookies" aria-current={current === "cookies" ? "page" : undefined}>
            Zásady cookies
          </Link>
        </nav>
        <p>
          Copyright © MGeom s.r.o. | Designed by <a href={`${prefix}#top`}>IT-Hospital</a>
        </p>
      </div>
    </footer>
  );
}
