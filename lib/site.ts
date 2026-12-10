import settings from "@/content/site/settings.json";

export const SITE_URL = "https://www.mgeom.cz";
// Tagline and contact details are edited in TinaCMS (content/site/settings.json).
export const TAGLINE = settings.tagline;

const digits = (s: string) => s.replace(/[^\d+]/g, "");

export const contact = {
  phone: settings.phone,
  phoneHref: `tel:${digits(settings.phone)}`,
  email: settings.email,
  emailHref: `mailto:${settings.email}`,
  address: settings.address,
  addressShort: settings.addressShort,
  mapHref: `https://maps.google.com/?q=${encodeURIComponent(settings.addressShort).replace(/%20/g, "+")}`,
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
