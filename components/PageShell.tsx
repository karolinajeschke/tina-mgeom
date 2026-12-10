import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { homeNav, subNav } from "@/lib/site";

type PageClass = "page-home" | "page-ponikla" | "page-repy" | "page-legal";

type Props = {
  /** Scopes the per-page typography in globals.css (was the <body> class in the static site). */
  pageClass: PageClass;
  current?: "gdpr" | "cookies";
  children: ReactNode;
};

export default function PageShell({ pageClass, current, children }: Props) {
  const home = pageClass === "page-home";
  return (
    <div className={pageClass}>
      <SiteHeader nav={home ? homeNav : subNav} home={home} />
      <main>{children}</main>
      <SiteFooter menu={home ? homeNav.slice(0, 2) : subNav} home={home} current={current} />
    </div>
  );
}
