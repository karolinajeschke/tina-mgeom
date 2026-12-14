// MGeom branding for /admin: the TinaCMS llama (top bar) and the llama + "tinacms" logo (menu) show
// the MGeom logo instead, and the "Welcome to Tina!" dashboard texts are replaced with our own.
// TinaCMS has no setting for any of them (all are hard-coded in node_modules/tinacms), so this runs
// from cmsCallback in tina/config.ts. If a TinaCMS upgrade brings the llama back, check that the
// SVG paths and the dashboard texts below still match.

const STYLE_ID = "mgeom-admin-branding";
const LOGO = "/images/logo.png";

// The logo SVGs have no class of their own; each first path is the only one starting with this.
// The SVG's own drawing is hidden and the MGeom logo is painted as its background.
const LLAMA = 'svg:has(> path[d^="M18.6466 14.5553"])';
const MENU_LOGO = 'svg:has(> path[d^="M115.685 110.921"])';
const css = `
${LLAMA} > *, ${MENU_LOGO} > * { display: none !important; }
${LLAMA}, ${MENU_LOGO} {
  background: url("${LOGO}") left center / contain no-repeat;
  height: 28px !important;
  width: 104px !important;
}`;

// Original English text → what the client sees instead.
const dashboardTexts: Record<string, string> = {
  "Welcome to Tina!": "Vítejte ve velínu webu MGeom! 📐",
  "This is your dashboard for editing or creating content. Select a collection on the left to begin.":
    "Tady se web měří, vytyčuje a ladí s přesností na milimetr. Vlevo v menu (☰) si vyberte, co chcete upravit. " +
    "A nebojte, tady nic nespadne. Na rozdíl od špatně zaměřené zdi.",
};

function replaceDashboardTexts() {
  document.querySelectorAll<HTMLElement>("h3, div").forEach((el) => {
    const czech = el.childElementCount === 0 && dashboardTexts[el.textContent?.trim() ?? ""];
    if (czech) el.textContent = czech;
  });
}

export function removeTinaBranding() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = css;
  document.head.appendChild(style);

  // The admin renders pages client-side, so swap the texts whenever the dashboard appears.
  replaceDashboardTexts();
  new MutationObserver(replaceDashboardTexts).observe(document.body, { childList: true, subtree: true });
}
