export const SITE_URL = "https://www.mgeom.cz";
export const TAGLINE = "Měříme s přesností, na které můžete stavět";

export const contact = {
  phone: "+420 605 551 059",
  phoneHref: "tel:+420605551059",
  email: "mgeom@mgeom.cz",
  emailHref: "mailto:mgeom@mgeom.cz",
  address: "Do Lipan 477/20, 103 00, Praha 10 - Kolovraty",
  addressShort: "Do Lipan 477/20, 103 00, Praha 10",
  mapHref: "https://maps.google.com/?q=Do+Lipan+477/20+Praha+10",
};

export type NavLink = { href: string; label: string };

export const homeNav: NavLink[] = [
  { href: "#o-nas", label: "O nás" },
  { href: "#sluzby", label: "Služby" },
  { href: "#projekty", label: "Reference" },
  { href: "#kontakt", label: "Kontakt" },
];

export const subNav: NavLink[] = [
  { href: "/#top", label: "Domů" },
  { href: "/#o-nas", label: "O nás" },
  { href: "/#sluzby", label: "Služby" },
];
