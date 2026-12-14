// Removes TinaCMS branding from /admin: the llama logo, the "tinacms" logo in the menu and the
// "Welcome to Tina!" dashboard text. TinaCMS has no setting for any of them (all are hard-coded in
// node_modules/tinacms), so this runs from cmsCallback in tina/config.ts. If a TinaCMS upgrade
// brings the branding back, check that the SVG paths and the dashboard texts below still match.

const STYLE_ID = "mgeom-admin-branding";

// The logo SVGs have no class of their own; each first path is the only one starting with this.
const css = `
svg:has(> path[d^="M18.6466 14.5553"]), /* llama */
svg:has(> path[d^="M115.685 110.921"]) /* llama + "tinacms" in the menu */
{ display: none !important; }`;

const dashboardTexts = [
  "MGeom administra!",
  "This is your dashboard for editing or creating content. Select a collection on the left to begin.",
];

function hideDashboardTexts() {
  document.querySelectorAll<HTMLElement>("h3, div").forEach((el) => {
    if (el.childElementCount === 0 && dashboardTexts.includes(el.textContent?.trim() ?? "")) {
      el.style.display = "none";
    }
  });
}

export function removeTinaBranding() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = css;
  document.head.appendChild(style);

  // The admin renders pages client-side, so hide the texts whenever the dashboard appears.
  hideDashboardTexts();
  new MutationObserver(hideDashboardTexts).observe(document.body, { childList: true, subtree: true });
}
