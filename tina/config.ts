import { defineConfig } from "tinacms";
import { removeTinaBranding } from "./admin-branding";

// Content the client can edit at /admin: content/homepage.json, content/site/settings.json and
// content/projects/<slug>.json. The client edits fields but cannot create or delete documents
// (a project page also needs code in lib/projects.tsx). Fields the page cannot render without are
// `required`, so a save with them empty is refused instead of breaking the build. Layout, icon SVGs
// and styling stay in code.

// Branch Tina reads and commits to: GitHub Actions sets GITHUB_REF_NAME, else main.
const branch = process.env.GITHUB_REF_NAME || process.env.GITHUB_BRANCH || process.env.HEAD || "main";

const singleton = { allowedActions: { create: false, delete: false } };

export default defineConfig({
  branch,
  // TinaCloud credentials: GitHub repo secrets NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN (read-only).
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",

  cmsCallback: (cms) => {
    removeTinaBranding();
    return cms;
  },

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      {
        name: "homepage",
        label: "Úvodní stránka",
        path: "content",
        format: "json",
        match: { include: "homepage" },
        ui: singleton,
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Úvodní blok",
            fields: [
              {
                type: "string",
                name: "title",
                label: "Nadpis",
                description: "Nový řádek = zalomení nadpisu.",
                ui: { component: "textarea" },
                required: true,
              },
              { type: "string", name: "text", label: "Text", ui: { component: "textarea" }, required: true },
              { type: "string", name: "primaryButton", label: "Tlačítko 1 (kontakt)", required: true },
              { type: "string", name: "secondaryButton", label: "Tlačítko 2 (služby)", required: true },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "O nás",
            fields: [
              { type: "string", name: "title", label: "Nadpis", required: true },
              { type: "string", name: "bio", label: "Text", ui: { component: "textarea" } },
              { type: "string", name: "chips", label: "Štítky", list: true },
              { type: "string", name: "name", label: "Jméno" },
              { type: "string", name: "role", label: "Funkce" },
              { type: "image", name: "image", label: "Fotka", required: true },
              { type: "string", name: "imageAlt", label: "Popis fotky (pro nevidomé a Google)" },
            ],
          },
          { type: "string", name: "servicesTitle", label: "Nadpis sekce Služby", required: true },
          {
            type: "object",
            name: "services",
            label: "Služby",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: "string", name: "title", label: "Název", required: true },
              { type: "string", name: "text", label: "Popis", ui: { component: "textarea" } },
              { type: "image", name: "image", label: "Fotka", required: true },
              {
                type: "string",
                name: "icon",
                label: "Ikona",
                required: true,
                options: [
                  { value: "map", label: "Mapa" },
                  { value: "document", label: "Dokument" },
                  { value: "target", label: "Zaměřovač" },
                  { value: "network", label: "Síť" },
                  { value: "pin", label: "Špendlík" },
                  { value: "checklist", label: "Seznam" },
                ],
              },
            ],
          },
          { type: "string", name: "contactTitle", label: "Nadpis sekce Kontakt", required: true },
        ],
      },
      {
        name: "settings",
        label: "Nastavení webu (kontakty, slogan)",
        path: "content/site",
        format: "json",
        match: { include: "settings" },
        ui: singleton,
        fields: [
          { type: "string", name: "tagline", label: "Slogan v patičce", required: true },
          { type: "string", name: "phone", label: "Telefon", required: true },
          { type: "string", name: "email", label: "E-mail", required: true },
          { type: "string", name: "address", label: "Adresa (celá)", required: true },
          { type: "string", name: "addressShort", label: "Adresa (zkrácená, patička)", required: true },
        ],
      },
      {
        name: "projects",
        label: "Realizované projekty",
        path: "content/projects",
        format: "json",
        ui: singleton,
        fields: [
          { type: "string", name: "title", label: "Nadpis stránky projektu", isTitle: true, required: true },
          {
            type: "boolean",
            name: "featured",
            label: "Zobrazit na úvodní stránce",
            description: "Kartička ve slideru Realizované projekty.",
          },
          {
            type: "number",
            name: "order",
            label: "Pořadí ve slideru",
            description: "1 = první.",
            required: true,
          },
          {
            type: "object",
            name: "card",
            label: "Kartička na úvodní stránce",
            required: true,
            fields: [
              { type: "string", name: "title", label: "Nadpis", required: true },
              { type: "string", name: "text", label: "Text", ui: { component: "textarea" }, required: true },
              { type: "string", name: "date", label: "Datum (krátce, např. Mar 2025)", required: true },
              { type: "image", name: "image", label: "Obrázek", required: true },
              { type: "string", name: "imageAlt", label: "Popis obrázku" },
            ],
          },
          { type: "string", name: "lead", label: "Úvodní text", ui: { component: "textarea" }, required: true },
          { type: "string", name: "location", label: "Lokalita", required: true },
          { type: "string", name: "services", label: "Služby", required: true },
          { type: "string", name: "date", label: "Datum", required: true },
          { type: "image", name: "image", label: "Výkres / hlavní obrázek", required: true },
          { type: "string", name: "imageAlt", label: "Popis obrázku" },
          {
            type: "string",
            name: "metaDescription",
            label: "Popis pro Google",
            ui: { component: "textarea" },
            required: true,
          },
          { type: "string", name: "keywords", label: "Klíčová slova (pro Google)" },
        ],
      },
    ],
  },
});
