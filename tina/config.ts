import { defineConfig } from "tinacms";

// Editable content lives in content/. TinaCloud credentials come from env
// (NEXT_PUBLIC_TINA_CLIENT_ID, TINA_TOKEN) — set them as GitHub repo secrets.
export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.HEAD || "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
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
        name: "settings",
        label: "Nastavení webu",
        path: "content/site",
        format: "json",
        match: { include: "settings" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: "string", name: "tagline", label: "Slogan", required: true },
          { type: "string", name: "phone", label: "Telefon", required: true },
          { type: "string", name: "email", label: "E-mail", required: true },
          { type: "string", name: "address", label: "Adresa (celá)", required: true },
          { type: "string", name: "addressShort", label: "Adresa (zkrácená)", required: true },
        ],
      },
    ],
  },
});
