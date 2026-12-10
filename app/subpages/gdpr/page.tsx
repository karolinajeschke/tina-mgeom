import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů | MGeom s.r.o.",
  description: "Jak MGeom s.r.o. zpracovává osobní údaje zákazníků a zájemců o geodetické služby.",
  keywords: "ochrana osobních údajů, GDPR, MGeom",
  alternates: { canonical: "/subpages/gdpr.html" },
};

export default function GdprPage() {
  return (
    <LegalPage title="Ochrana osobních údajů" current="gdpr" updated="8.12.2026">
      <p>
        Osobní údaje zpracováváme jen v&nbsp;rozsahu, který potřebujeme, abychom vám mohli odpovědět, připravit
        nabídku a&nbsp;provést zakázku. Zpracování se řídí nařízením (EU) 2016/679 (GDPR) a&nbsp;zákonem
        č.&nbsp;110/2019&nbsp;Sb., o&nbsp;zpracování osobních údajů.
      </p>

      <h2>Správce osobních údajů</h2>
      <p>
        MGeom s.r.o.<br />
        IČ: 22653449<br />
        Sídlo: Do Lipan 477/20, Kolovraty, 103&nbsp;00 Praha&nbsp;10<br />
        E-mail: <a href={contact.emailHref}>{contact.email}</a><br />
        Telefon: <a href={contact.phoneHref}>{contact.phone}</a>
      </p>

      <h2>Jaké údaje zpracováváme</h2>
      <p>Údaje, které nám sami sdělíte e-mailem nebo telefonicky:</p>
      <ul>
        <li>jméno a&nbsp;příjmení, případně název firmy a&nbsp;IČ,</li>
        <li>e-mail a&nbsp;telefon,</li>
        <li>údaje o&nbsp;zakázce, například adresu nebo číslo pozemku a&nbsp;popis požadovaných prací.</li>
      </ul>

      <h2>Proč a na jakém základě</h2>
      <p>
        Údaje používáme k&nbsp;odpovědi na váš dotaz, přípravě cenové nabídky a&nbsp;provedení zakázky. Právním
        základem je jednání o&nbsp;uzavření smlouvy a&nbsp;její plnění (čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;b GDPR)
        a&nbsp;plnění zákonných povinností, například účetních a&nbsp;daňových (čl.&nbsp;6 odst.&nbsp;1
        písm.&nbsp;c GDPR). Údaje nepoužíváme k&nbsp;marketingu a&nbsp;neprodáváme je.
      </p>

      <h2>Jak dlouho údaje uchováváme</h2>
      <p>
        Pokud zakázka nevznikne, nejdéle 12 měsíců od posledního kontaktu. Pokud zakázka vznikne, po dobu jejího
        plnění a&nbsp;poté po dobu, kterou vyžadují právní předpisy (například účetní a&nbsp;daňové).
      </p>

      <h2>Vaše práva</h2>
      <p>Máte právo:</p>
      <ul>
        <li>požádat o&nbsp;přístup ke svým údajům, jejich opravu nebo výmaz,</li>
        <li>požádat o&nbsp;omezení zpracování a&nbsp;vznést námitku,</li>
        <li>získat své údaje ve strojově čitelné podobě (přenositelnost),</li>
        <li>
          podat stížnost u&nbsp;Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170&nbsp;00 Praha&nbsp;7,{" "}
          <a href="https://uoou.gov.cz" target="_blank" rel="noopener">uoou.gov.cz</a>.
        </li>
      </ul>
      <p>
        Pro uplatnění práv nám stačí napsat na <a href={contact.emailHref}>{contact.email}</a>. Odpovíme nejpozději
        do 30 dnů.
      </p>

      <h2>Cookies</h2>
      <p>
        Jak web pracuje s&nbsp;cookies, popisují <Link href="/subpages/cookies">zásady cookies</Link>.
      </p>
    </LegalPage>
  );
}
