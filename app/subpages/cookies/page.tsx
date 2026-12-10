import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zásady cookies | MGeom s.r.o.",
  description: "Jak web MGeom s.r.o. pracuje s cookies.",
  keywords: "cookies, zásady cookies, MGeom",
  alternates: { canonical: "/subpages/cookies.html" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Zásady cookies" current="cookies" updated="8.12.2026">
      <h2>Co jsou cookies</h2>
      <p>
        Cookies jsou malé textové soubory, které si web může uložit ve vašem prohlížeči, aby si například
        zapamatoval nastavení nebo měřil návštěvnost.
      </p>

      <h2>Jak je používá tento web</h2>
      <p>
        Tento web <strong>nepoužívá žádné cookies</strong> ani podobné technologie (například local storage).
        Neměří návštěvnost, nezobrazuje reklamu a&nbsp;nesleduje vás napříč weby. Proto po vás nežádá souhlas
        s&nbsp;cookies.
      </p>
      <ul>
        <li>
          Písmo webu se načítá ze služby Fontshare (api.fontshare.com). Ta při načtení vidí vaši IP adresu, cookies
          však neukládá.
        </li>
        <li>
          Odkaz na mapu v&nbsp;kontaktech otevře Google Mapy v&nbsp;novém okně. Na Google Mapy se pak vztahují
          zásady společnosti Google.
        </li>
        <li>
          Údaje, které nám pošlete e-mailem nebo sdělíte telefonicky, zpracováváme podle{" "}
          <Link href="/subpages/gdpr">zásad ochrany osobních údajů</Link>.
        </li>
      </ul>

      <h2>Technické záznamy serveru</h2>
      <p>
        Poskytovatel hostingu může z&nbsp;bezpečnostních důvodů krátkodobě uchovávat technické záznamy o&nbsp;přístupu
        (například IP adresu a&nbsp;čas návštěvy). Tyto záznamy nepoužíváme k&nbsp;vaší identifikaci.
      </p>

      <h2>Jak cookies spravovat</h2>
      <p>
        Cookies můžete kdykoli zablokovat nebo smazat v&nbsp;nastavení svého prohlížeče. Na fungování tohoto webu to
        nemá vliv.
      </p>

      <h2>Kontakt</h2>
      <p>
        S&nbsp;dotazy se obraťte na <a href={contact.emailHref}>{contact.email}</a>.
      </p>
    </LegalPage>
  );
}
