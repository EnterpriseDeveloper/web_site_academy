import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/impressum.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/impressum"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function ImpressumPage() {
  return (
    <LocalizedContent>
      <section className="impressum-abschnitt">
      <div className="w-layout-blockcontainer container-impressum w-container">
      <h1 className="heading-h1-impressum">Impressum</h1>
      <p className="impressum-text">Angaben gemäß § 5 TMG:  <br />‍<br />Bildungsakademie Kiel UG <br />Dahlmannstr. 5 <br />24103 Kiel<br />Ust-IdNr: DE454281928</p>
      <h2 className="impressum-abschnittstitel">Geschäftsführer: </h2>
      <p className="impressum-text">Narek Galstyan<br />Mahmoud Samir Ayoub </p>
      <h2 className="impressum-abschnittstitel">Registergericht:</h2>
      <p className="impressum-text">Amtsgericht Kiel </p>
      <h2 className="impressum-abschnittstitel">Registernummer:</h2>
      <p className="impressum-text">HRB 28157 KI</p>
      <h2 className="impressum-abschnittstitel">Kontakt</h2>
      <p className="impressum-text">Telefon: 0431 888 6000 6 <br />Email: info@bildungsakademie-kiel.de</p>
      <h2 className="impressum-abschnittstitel">Umsatzsteuer ID: </h2>
      <p className="impressum-text">DE454281928<br />Von der Umsatzsteuer befreit nach § 4 Abs. 15 UstG</p>
      <h2 className="impressum-abschnittstitel">Streitschlichtung</h2>
      <p className="impressum-text">Die Gesellschaft ist nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      <h2 className="impressum-abschnittstitel">Haftung für Inhalte</h2>
      <p className="impressum-text">Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.<br /><br />Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.</p>
      <h2 className="impressum-abschnittstitel">Haftung für Links </h2>
      <p className="impressum-text">Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.<br /><br />Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.</p>
      <h2 className="impressum-abschnittstitel">Haftung für Inhalte und Links</h2>
      <p className="impressum-text">Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.<br /><br />Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.</p></div></section>
    </LocalizedContent>
  );
}
