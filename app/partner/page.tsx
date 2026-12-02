import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/partner.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/partner"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function PartnerPage() {
  return (
    <LocalizedContent>
      <section className="partner-hero">
      <div className="partner-textcol">
      <p className="partner-eyebrow">Partner</p>
      <h1 className="partner-haupttitel">Gemeinsam mehr erreichen – mit starken Partnern in Kiel & Hamburg</h1>
      <p className="partner-hero-text">Über unsere Partnerbetriebe vermitteln wir Teilnehmenden echte Praktika, Ausbildungsplätze und Jobs</p>
      <div className="partner-chips"><span className="partner-chip">Praktika</span><span className="partner-chip">Ausbildung & Jobs</span><span className="partner-chip">Kiel & Hamburg</span></div>
      <div className="partner-hero-actions">
      <a href="/kontakt" target="_blank" className="partner-knopf-haupt-knopf-primaer">Partner werden</a>
      <a href="#partner" className="partner-knopf-zweit-knopf-sekundaer">Alle Partner ansehen</a></div></div>
      <div className="partner-hero-wrap">
      <img src="/assets/6abfa37637bc7ebecaefafb1_partner-kooperation-bildungsakademie-kiel.jpg" loading="lazy" sizes="100vw" alt="Zwei Geschäftspartner geben sich im modernen Büro der Bildungsakademie Kiel die Hand für eine erfolgreiche Bildungskooperation" srcSet="/assets/6abfa37637bc7ebecaefafb1_partner-kooperation-bildungsakademie-kiel-p-500.jpg 500w, /assets/6abfa37637bc7ebecaefafb1_partner-kooperation-bildungsakademie-kiel-p-800.jpg 800w, /assets/6abfa37637bc7ebecaefafb1_partner-kooperation-bildungsakademie-kiel-p-1080.jpg 1080w, /assets/6abfa37637bc7ebecaefafb1_partner-kooperation-bildungsakademie-kiel.jpg 1195w" className="partner-hero-bild" /></div></section>
      <div className="ptr--beruns">
      <div className="w-layout-blockcontainer ptr-container--beruns w-container">
      <h2 data-reveal="fade" className="ptr-h2">Wer wir sind & warum uns Partnerschaften wichtig sind</h2>
      <div className="grid-partner-1">
      <a href="/ueber-uns" data-reveal="left" id="w-node-_71042d23-f7c9-db6d-55f0-59d2cd1cccf4-b6ef05f7" className="partner-logo ptr-about-card">
      <h3 className="ptr-h5">Über uns</h3>
      <h3 data-reveal="fade" className="ptr--berunsh3">Die Bildungsakademie Kiel</h3>
      <p className="partner-text-klein-ptr-logo-name">Die Bildungsakademie Kiel begleitet Menschen in Kiel und Hamburg auf dem Weg in Sprache, Ausbildung und Arbeit – persönlich, praxisnah und AZAV-zertifiziert. Unser Anspruch: Jede Weiterbildung soll spürbar weiterbringen, nicht nur ein Zertifikat sein.</p>
      <span className="link">Mehr über uns →</span></a>
      <div data-reveal="left" id="w-node-_71042d23-f7c9-db6d-55f0-59d2cd1ccd05-b6ef05f7" className="partner-logo ptr-static-card">
      <h4 className="ptr-h5">Unsere Partner</h4>
      <h3 className="ptr--berunsh3">Gemeinsam mehr erreichen: Ausbildung, Praktika & Jobs</h3>
      <p className="partner-text-klein-ptr-logo-name">Über unsere Partnerbetriebe vermitteln wir Teilnehmenden echte Praktika, Ausbildungsplätze und Jobs in Kiel und Hamburg – von Handwerk und Pflege bis Personaldienstleistung. So wird aus einer Weiterbildung ein konkreter nächster Schritt ins Berufsleben.</p></div></div></div></div>
      <section id="partner" className="section_partner3">
      <div id="partner-uebersicht" className="partner-anker"></div>
      <div className="w-layout-blockcontainer ptr-container w-container">
      <h2 data-reveal="fade" className="ptr-h2">Alle Partner im Überblick</h2>
      <p className="ptr-body">Insgesamt arbeiten wir mit vielen Partnern aus Kiel, Hamburg und Umgebung zusammen – von Handwerk und Bau über Pflege und Gesundheit bis Personaldienstleistung. Ein Teil unserer Partnerbetriebe ist hier bereits nach Branche sortiert; die vollständige Liste wächst laufend weiter.</p>
      <div data-reveal="up" className="ptr-category">
      <div className="ptr-category-head">
      <h3 className="ptr-h3">Kfz & Mobilität</h3>
      <div className="ptr-category-line"></div></div>
      <div className="grid_partner">
      <a data-reveal="left" href="https://euromobile333.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d05c99f0c993be67722_euromobile.png" loading="lazy" alt="Logo von euromobile333 – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">euromobile333</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24107 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 72995400</p>
      <p className="ptr-kontakt-zeile">info@euromobile333.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal="left" href="https://crashpro-kiel.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04a291c98eef152793_crash-pro.png" loading="lazy" alt="Logo von CrashPro – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">CrashPro – Sachverständigenbüro Ayoub</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24103 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0163 0333255</p>
      <p className="ptr-kontakt-zeile">info@crashpro-kiel.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://foerdecars.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d043b60c85c9872e18b_foerde-cars.png" loading="lazy" alt="Logo von Foerdecars – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Foerdecars</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24148 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 38031574</p>
      <p className="ptr-kontakt-zeile">info@foerde-cars.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://jimmycars.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d047ee8868e8f981811_jimmy-cars.png" loading="lazy" alt="Logo von Jimmy Cars – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Jimmy Cars</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24145 Kiel-Moorsee</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 717300</p>
      <p className="ptr-kontakt-zeile">info@jimmycars.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a></div></div>
      <div data-reveal-delay="80" data-reveal="up" className="ptr-category">
      <div className="ptr-category-head">
      <h3 className="ptr-h3">Pflege, Gesundheit & Beauty</h3>
      <div className="ptr-category-line"></div></div>
      <div className="grid_partner">
      <a data-reveal-delay="150" data-reveal="right" href="http://www.wenow-alltagshilfe.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04aed34812cfee71a5_wenow.png" loading="lazy" alt="Logo von WeNow – Die Alltagshilfe – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">WeNow – Die Alltagshilfe</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24111 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0176 61926882</p>
      <p className="ptr-kontakt-zeile">info@wenow-alltagshilfe.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://pflegedienst-herzensguete.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04b77480dfde97e609_herzensguete-pflegedienst.png" loading="lazy" alt="Logo von Pflegedienst Herzensgüte – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Pflegedienst Herzensgüte</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24116 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 98283211</p>
      <p className="ptr-kontakt-zeile">info@pflegedienst-herzensguete.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <div data-reveal-delay="150" data-reveal="right" className="partner-logo ptr-partner-card">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6ae879856b95a19de07b14d4_itamed-pflegedienst-kiel-ambulante-pflege-logo.webp" loading="lazy" sizes="(max-width: 700px) 100vw, 700px" srcSet="/assets/6ae879856b95a19de07b14d4_itamed-pflegedienst-kiel-ambulante-pflege-logo-p-500.webp 500w, /assets/6ae879856b95a19de07b14d4_itamed-pflegedienst-kiel-ambulante-pflege-logo.webp 700w" alt="Logo der ITAmed Pflegedienst GmbH – ambulante Pflege und Medizin in Kiel, Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">ITAmed Pflegedienst GmbH</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24109 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431  23719863</p>
      <p className="ptr-kontakt-zeile">info@itamed-pflegedienst.de</p></div></div>
      <a data-reveal-delay="150" data-reveal="right" href="https://elite-kosmetikstudio-kiel.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d047ee8868e8f9817fe_elite-kosmetikstudio.png" loading="lazy" alt="Logo von Elite Kosmetikstudio Kiel – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Elite Kosmetikstudio Kiel</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24105 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 88882120</p>
      <p className="ptr-kontakt-zeile">info@elite-kosmetikstudio-kiel.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://beautybynatia.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6abf944f469b16cc9ece8a6d_partner-natia-logo-png-1-1-1.png.webp" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 768px" srcSet="/assets/6abf944f469b16cc9ece8a6d_partner-natia-logo-png-1-1-1.png-p-500.webp 500w, /assets/6abf944f469b16cc9ece8a6d_partner-natia-logo-png-1-1-1.png.webp 768w" alt="Logo von Elite Kosmetikstudio Kiel – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Beauty by Natia</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24113 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 22109543</p>
      <p className="ptr-kontakt-zeile">beautybynatia@gmail.com</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.nikasfrauenwelt.de/" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6ae879802253213ea4b59650_nikas-frauenwelt-kiel-kosmetik-fusspflege-logo.webp" loading="lazy" alt="Logo von Nikas Frauenwelt – Kosmetik und med. Fußpflege in Kiel, Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Nikas Frauenwelt</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24116 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 65709524</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a></div></div>
      <div data-reveal-delay="160" data-reveal="up" className="ptr-category">
      <div className="ptr-category-head">
      <h3 className="ptr-h3">Personal & Dienstleistung</h3>
      <div className="ptr-category-line"></div></div>
      <div className="grid_partner">
      <a data-reveal-delay="150" data-reveal="right" href="http://www.xn--gebudereinigung-am-hafen-sbc.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d040fe6addcdbdc7ab2_gebaeudereiningung.png" loading="lazy" alt="Logo von Gebäudereinigung am Hafen – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Gebäudereinigung am Hafen</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24105 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 88 82 18 11</p>
      <p className="ptr-kontakt-zeile">info@gebäudereinigung-am-hafen.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.zeitlimit.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04246ac7a0c5b9bc8b_zeitlimit.png" loading="lazy" alt="Logo von Zeitlimit Personaldienstleistungen – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Zeitlimit Personaldienstleistungen</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24105 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 210 70 69-0</p>
      <p className="ptr-kontakt-zeile">kontakt@zeitlimit-kiel.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="http://www.nazareth-personal.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04246ac7a0c5b9bc4c_nazareth-personal.png" loading="lazy" alt="Logo von Nazareth Personal – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Nazareth Personal</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24143 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 260488-83</p>
      <p className="ptr-kontakt-zeile">tappendorf@nazareth-personal.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.wonobel.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d0539fc0a7ec2142f99_wonobel-.png" loading="lazy" alt="Logo von Wonobel – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Wonobel</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24114 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0176 26704661</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.moreforyou24.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d0454a803c2743077dc_moreforyou24.png" loading="lazy" sizes="100vw" srcSet="/assets/6a9e8d0454a803c2743077dc_moreforyou24-p-500.png 500w, /assets/6a9e8d0454a803c2743077dc_moreforyou24-p-800.png 800w, /assets/6a9e8d0454a803c2743077dc_moreforyou24-p-1080.png 1080w, /assets/6a9e8d0454a803c2743077dc_moreforyou24.png 1280w" alt="Logo von moreforyou24 – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">moreforyou24</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24113 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0176 11647636</p>
      <p className="ptr-kontakt-zeile">info@moreforyou24.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a></div></div>
      <div data-reveal-delay="200" data-reveal="up" className="ptr-category">
      <div className="ptr-category-head">
      <h3 className="ptr-h3">Recht & Beratung</h3>
      <div className="ptr-category-line"></div>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.rechtsanwalt-drweingaertner.de" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6ab39fca6fb4ce7a1a35171a_Gemini_Generated_Image_zc9vwkzc9vwkzc9v-removebg-preview.png" loading="lazy" alt="Logo von moreforyou24 – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Rechtsanwalt Dr. Ralf René Weingärtner</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">12623 Berlin</p>
      <p className="ptr-kontakt-zeile">Tel. 030 76952694</p>
      <p className="ptr-kontakt-zeile">service@rechtsanwalt-drweingaertner.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a></div>
      <div className="grid_partner"></div></div>
      <div className="ptr-category-hidden">
      <div className="ptr-category-head">
      <h3 className="ptr-h3">Bau, Handwerk & Sanierung</h3>
      <div className="ptr-category-line"></div></div>
      <div className="grid_partner">
      <a data-reveal-delay="150" data-reveal="right" href="http://la.bauarbeit500gmail.com/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04527d909a3b5cd454_logo-laert-khachatryan.png" loading="lazy" alt="Logo von LA Bauarbeit – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">LA Bauarbeit</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24340 Eckernförde</p>
      <p className="ptr-kontakt-zeile">Ansprechpartner: Laert Khachatryan</p>
      <p className="ptr-kontakt-zeile">Tel. 0162 4793502 / 0152 09050500</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.shk-schollenberger.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d0477a71dce85d1aeb6_shk-schollenberger.jpg" loading="lazy" sizes="100vw" srcSet="/assets/6a9e8d0477a71dce85d1aeb6_shk-schollenberger-p-500.jpg 500w, /assets/6a9e8d0477a71dce85d1aeb6_shk-schollenberger-p-800.jpg 800w, /assets/6a9e8d0477a71dce85d1aeb6_shk-schollenberger.jpg 1136w" alt="Logo von SHK Schollenberger – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">SHK Schollenberger</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">23684 Scharbeutz</p>
      <p className="ptr-kontakt-zeile">Tel. 0176 30350352</p>
      <p className="ptr-kontakt-zeile">info@shk-schollenberger.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.simonyan-group.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d0550e164b32556f9bf_simonyan---gartner---logo.jpg" loading="lazy" sizes="100vw" srcSet="/assets/6a9e8d0550e164b32556f9bf_simonyan---gartner---logo-p-500.jpg 500w, /assets/6a9e8d0550e164b32556f9bf_simonyan---gartner---logo-p-800.jpg 800w, /assets/6a9e8d0550e164b32556f9bf_simonyan---gartner---logo-p-1080.jpg 1080w, /assets/6a9e8d0550e164b32556f9bf_simonyan---gartner---logo-p-1600.jpg 1600w, /assets/6a9e8d0550e164b32556f9bf_simonyan---gartner---logo.jpg 1700w" alt="Logo von Simonyan Group – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Simonyan Group</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24235 Laboe</p>
      <p className="ptr-kontakt-zeile">Tel. 0155 65863040</p>
      <p className="ptr-kontakt-zeile">info@simonyan-group.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.balticsmarthome.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d047ee8868e8f9817e2_BalticSmarthome.jpg" loading="lazy" sizes="100vw" srcSet="/assets/6a9e8d047ee8868e8f9817e2_BalticSmarthome-p-500.jpg 500w, /assets/6a9e8d047ee8868e8f9817e2_BalticSmarthome.jpg 594w" alt="Logo von Baltic Smart Home – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Baltic Smart Home</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24105 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 887 040 03</p>
      <p className="ptr-kontakt-zeile">office@balticsmarthome.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="http://www.wohntraumsanierung-kiel.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel.jpg" loading="lazy" sizes="100vw" srcSet="/assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-500.jpg 500w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-800.jpg 800w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-1080.jpg 1080w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-1600.jpg 1600w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-2000.jpg 2000w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-2600.jpg 2600w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel-p-3200.jpg 3200w, /assets/6a9e8d055ab699dfdcbebdf4_wohntraumsanierung-kiel.jpg 6102w" alt="Logo von Wohntraumsanierung Kiel – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Wohntraumsanierung Kiel</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24223 Schwentinental</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 983 794 99</p>
      <p className="ptr-kontakt-zeile">info@wohntraumsanierung-kiel.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.tegbau.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d0556e0053c6aee7bc6_teg-bau-logo.png" loading="lazy" alt="Logo von TEG-Bau – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">TEG-Bau</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24222 Schwentinental</p>
      <p className="ptr-kontakt-zeile">Tel. 0162 9386068</p>
      <p className="ptr-kontakt-zeile">teg-bau@web.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.grigoriansanierung.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d04246ac7a0c5b9bc2e_grigoriansanierung-logo.png" loading="lazy" alt="Logo von Grigorian Sanierung – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Grigorian Sanierung</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24222 Schwentinental</p>
      <p className="ptr-kontakt-zeile">Tel. 0176 63248922</p>
      <p className="ptr-kontakt-zeile">grigoriansanierung@gmail.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a></div></div>
      <div className="ptr-category-hidden">
      <div className="ptr-category-head">
      <h3 className="ptr-h3">Gastronomie</h3>
      <div className="ptr-category-line"></div></div>
      <div className="grid_partner">
      <a data-reveal-delay="150" data-reveal="right" href="https://villa-tripaldi.de/" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d047ee8868e8f981853_villa-tripaldi.png" loading="lazy" alt="Logo von Villa Tripaldi – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Villa Tripaldi</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24217 Schönberg</p>
      <p className="ptr-kontakt-zeile">Tel. 04344 1305</p>
      <p className="ptr-kontakt-zeile">info@villa-tripaldi.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a>
      <a data-reveal-delay="150" data-reveal="right" href="https://www.google.com/search?client=firefox-b-d&q=Casa+al+Porto++Hafenstra%C3%9Fe+15+24103+Kiel" target="_blank" className="partner-logo ptr-partner-card w-inline-block">
      <div className="ptr-logo-imgwrap">
      <img src="/assets/6a9e8d05c99f0c993be6773e_casa-al-porto.png" loading="lazy" sizes="100vw" srcSet="/assets/6a9e8d05c99f0c993be6773e_casa-al-porto-p-500.png 500w, /assets/6a9e8d05c99f0c993be6773e_casa-al-porto.png 539w" alt="Logo von Casa al Porto – Kooperationspartner der Bildungsakademie Kiel" className="ptr-logo-img" /></div>
      <h4 className="ptr-h4">Casa al Porto</h4>
      <div className="ptr-kontakt">
      <p className="ptr-kontakt-zeile">24103 Kiel</p>
      <p className="ptr-kontakt-zeile">Tel. 0431 2405010</p>
      <p className="ptr-kontakt-zeile">info@casa-al-porto.de</p></div>
      <p className="ptr-card-visit">Website besuchen ↗</p></a></div></div>
      <div data-embed-purpose="partner-show-more" className="w-embed w-script"></div></div></section>
      <section className="ptr-section">
      <div className="w-layout-blockcontainer ptr-cta-container w-container">
      <h2 data-reveal="fade" className="ptr-h2">Partner werden</h2>
      <p className="ptr-cta-text">Du möchtest mit der Bildungsakademie Kiel kooperieren? Wir freuen uns über den Austausch mit Institutionen, Unternehmen und Bildungsträgern, die unsere Werte teilen.</p>
      <a href="/kontakt" target="_blank" className="ptr-btn w-button">Kontakt aufnehmen</a></div></section>
    </LocalizedContent>
  );
}
