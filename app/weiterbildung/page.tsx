import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/weiterbildung.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/weiterbildung"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function WeiterbildungPage() {
  return (
    <LocalizedContent>
      <section className="weiterbildung-hero">
      <div className="w-layout-blockcontainer weiterbildung-hero-text w-container">
      <p className="weiterb-eyebrow-glow-hero-text">Weiterbildung</p>
      <h1 className="weiterb-haupttitel">Über 600 Weiterbildungen. Entdecke deine beruflichen Möglichkeiten.</h1>
      <p className="weiterb-text">Ob du dich beruflich neu orientieren, dein Fachwissen erweitern oder einen anerkannten Berufsabschluss anstreben möchtest: Bei der Bildungsakademie Kiel findest du Weiterbildungsangebote aus zahlreichen Berufsfeldern.</p>
      <div className="weiterb-chip-row">
      <p className="weiterb-chip">Über 600 Weiterbildungen</p>
      <p className="weiterb-chip">AZAV-zertifiziert</p>
      <p className="weiterb-chip">Kiel & Hamburg</p></div></div>
      <div className="weiterbildung-hero-image">
      <img src="/assets/6aab37cb9e06ee026f14dcf1_Gemini_Generated_Image_9z9su69z9su69z9s.jpg" loading="lazy" sizes="(max-width: 1376px) 100vw, 1376px" srcSet="/assets/6aab37cb9e06ee026f14dcf1_Gemini_Generated_Image_9z9su69z9su69z9s-p-500.jpg 500w, /assets/6aab37cb9e06ee026f14dcf1_Gemini_Generated_Image_9z9su69z9su69z9s-p-800.jpg 800w, /assets/6aab37cb9e06ee026f14dcf1_Gemini_Generated_Image_9z9su69z9su69z9s-p-1080.jpg 1080w, /assets/6aab37cb9e06ee026f14dcf1_Gemini_Generated_Image_9z9su69z9su69z9s.jpg 1376w" alt="Teilnehmerin bereitet sich mit Laptop und Notizen auf eine Weiterbildung an der Bildungsakademie Kiel vor." className="weiterbildung-hero-photo" /></div></section>
      <section className="weiterb-abschnitt-hell">
      <div className="w-layout-blockcontainer container_weiterb w-container">
      <p className="weiterb-eyebrow">Themenbereiche</p>
      <h2 className="weiterb-abschnittstitel-mittig"> Themenfelder – finde dein Berufsfeld</h2>
      <p className="weiterb-text">Von IT und Künstlicher Intelligenz über kaufmännische Berufe bis hin zu Pflege, Technik und Logistik – wir beraten dich persönlich und unterstützen dich bei der Auswahl deiner passenden Weiterbildung.</p>
      <div className="weiterb-themen-raster">
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg"><rect rx="2" height={16.5} width={14} y="4.5" x="5"></rect>
      <path fill="#5BB8E8" d="M9 4.5h6V7.5H9z"></path>
      <path stroke="#2B93CC" d="M8.5 12h7M8.5 16h4.5"></path></svg></div>
      <h3 className="weiterb-kartentitel">Büro & Verwaltung</h3>
      <p className="text-weiterbikdung">Qualifiziere dich für vielseitige Aufgaben im Büro und in der Verwaltung. Erweitere deine Kenntnisse in Büroorganisation, digitaler Kommunikation und modernen Office-Anwendungen – für einen sicheren Umgang mit den täglichen Anforderungen des Berufslebens.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Büromanagement</p>
      <p className="weiterb-tag">Büroorganisation</p>
      <p className="weiterb-tag">MS Office</p>
      <p className="weiterb-tag">Kaufmännische Kommunikation</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg"><rect rx="2" height={18} width={14} y="3" x="5"></rect><rect fill="#5BB8E8" rx=".6" height={3.5} width={8} y="6" x="8"></rect>
      <path strokeWidth="2.4" stroke="#2B93CC" d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01"></path></svg></div>
      <h3 className="weiterb-kartentitel">Buchhaltung, Steuern & Personal</h3>
      <p className="text-weiterbikdung">Vertiefe deine kaufmännischen Kenntnisse in Finanzbuchhaltung, Lohn- und Gehaltsabrechnung sowie Personalwesen. Lerne den Umgang mit DATEV und erweitere deine Fähigkeiten für verantwortungsvolle Aufgaben im Rechnungswesen und in der Personalverwaltung.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Finanzbuchhaltung</p>
      <p className="weiterb-tag">DATEV</p>
      <p className="weiterb-tag">Lohnabrechnung</p>
      <p className="weiterb-tag">Personalwesen</p>
      <p className="weiterb-tag">Controlling</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M8 7.5L3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5"></path>
      <path stroke="#2B93CC" d="M13.6 5.5l-3.2 13"></path></svg></div>
      <h3 className="weiterb-kartentitel">IT & Softwareentwicklung</h3>
      <p className="text-weiterbikdung">Starte in die IT-Welt oder entwickle deine vorhandenen Kenntnisse gezielt weiter. Von der Programmierung und Webentwicklung bis zur Systemadministration und IT-Sicherheit findest du Qualifizierungen für unterschiedliche technische Berufsfelder.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Python</p>
      <p className="weiterb-tag">Java</p>
      <p className="weiterb-tag">Webentwicklung</p>
      <p className="weiterb-tag">Systemadministration</p>
      <p className="weiterb-tag">Cybersicherheit</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M7.5 18.5a4.2 4.2 0 0 1-.7-8.3 5.6 5.6 0 0 1 10.6 1.3 3.5 3.5 0 0 1-.4 7z"></path>
      <path strokeWidth="1.2" fill="#5BB8E8" d="M12 11.8l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z"></path></svg></div>
      <h3 className="weiterb-kartentitel">Künstliche Intelligenz, Datenanalyse & Cloud</h3>
      <p className="text-weiterbikdung">Entdecke moderne Technologien und erweitere deine digitalen Kompetenzen. Lerne, Daten auszuwerten, KI-Anwendungen im beruflichen Alltag einzusetzen und Cloud-Technologien für Unternehmen zu verstehen und anzuwenden.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">KI-Management</p>
      <p className="weiterb-tag">Data Analytics</p>
      <p className="weiterb-tag">Machine Learning</p>
      <p className="weiterb-tag">Microsoft Azure</p>
      <p className="weiterb-tag">AWS</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a3.7 3.7 0 0 0 3.7-3.7C20.7 6.6 16.8 3.5 12 3.5z"></path><circle strokeWidth="1" fill="#5BB8E8" r="1.1" cy="11" cx="7.8"></circle><circle strokeWidth="1" fill="#5BB8E8" r="1.1" cy="7.2" cx="10.5"></circle><circle strokeWidth="1" fill="#5BB8E8" r="1.1" cy="7.8" cx="15.2"></circle></svg></div>
      <h3 className="weiterb-kartentitel">Marketing, Medien & Design</h3>
      <p className="text-weiterbikdung">Verbinde Kreativität mit digitalen Kompetenzen. Entwickle Kenntnisse in Grafikdesign, Bildbearbeitung, Social Media und digitalem Marketing. Unsere Weiterbildungen vermitteln dir Werkzeuge und Methoden für die Gestaltung moderner Medien und Werbeinhalte.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Social Media</p>
      <p className="weiterb-tag">Adobe Photoshop</p>
      <p className="weiterb-tag">Grafikdesign</p>
      <p className="weiterb-tag">Webdesign</p>
      <p className="weiterb-tag">3D-Visualisierung</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path stroke="none" fillOpacity=".45" fill="#5BB8E8" d="M6.3 7.5h13.4l-1.9 7.2H8.2z"></path>
      <path d="M2.5 4h2.7l2.3 11h10.8l1.9-7.5H6.2"></path><circle r="1.4" cy="19.5" cx="9.5"></circle><circle r="1.4" cy="19.5" cx="17"></circle></svg></div>
      <h3 className="weiterb-kartentitel">Handel, Vertrieb & E-Commerce</h3>
      <p className="text-weiterbikdung">Erweitere deine Kompetenzen im Verkauf und im digitalen Handel. Von der Kundenberatung über moderne Vertriebsmethoden bis zum Aufbau und Management von Onlineshops bieten wir Weiterbildungen für unterschiedliche Aufgaben im Handel.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Einzelhandel</p>
      <p className="weiterb-tag">Verkauf</p>
      <p className="weiterb-tag">E-Commerce</p>
      <p className="weiterb-tag">Digital Sales</p>
      <p className="weiterb-tag">Kundenmanagement</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M5.5 21V3.5"></path>
      <path fillOpacity=".45" fill="#5BB8E8" d="M5.5 5h12.5l-2.8 4 2.8 4H5.5"></path></svg></div>
      <h3 className="weiterb-kartentitel">Projektmanagement, Führung & Qualitätsmanagement</h3>
      <p className="text-weiterbikdung">Entwickle deine Fähigkeiten in der Planung, Steuerung und Weiterentwicklung betrieblicher Prozesse. Lerne moderne Projektmanagementmethoden kennen, stärke deine Führungskompetenzen und vertiefe dein Wissen im Qualitätsmanagement.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Projektmanagement</p>
      <p className="weiterb-tag">Scrum</p>
      <p className="weiterb-tag">Mitarbeiterführung</p>
      <p className="weiterb-tag">ISO 9001</p>
      <p className="weiterb-tag">Prozessmanagement</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 20.3s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.4c0 5.7-7.5 10.3-7.5 10.3z"></path>
      <path stroke="#2B93CC" d="M12 10.2v4.6M9.7 12.5h4.6"></path></svg></div>
      <h3 className="weiterb-kartentitel">Pflege & Gesundheitswesen</h3>
      <p className="text-weiterbikdung">Qualifiziere dich für Aufgaben in der Pflege, Betreuung und im Gesundheitswesen. Erweitere deine Kenntnisse in der Begleitung pflegebedürftiger Menschen oder spezialisiere dich auf ausgewählte Tätigkeiten im medizinischen und pflegerischen Bereich.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Pflegehilfe</p>
      <p className="weiterb-tag">Betreuungskraft</p>
      <p className="weiterb-tag">Demenzbegleitung</p>
      <p className="weiterb-tag">Pflegeberatung</p>
      <p className="weiterb-tag">Praxismanagement</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg"><circle r="3.2" cy="8" cx="9"></circle>
      <path d="M3.2 20a5.8 5.8 0 0 1 11.6 0"></path><circle fill="#5BB8E8" r="2.4" cy="9.2" cx="17"></circle>
      <path stroke="#2B93CC" d="M16.4 14.2a4.6 4.6 0 0 1 4.8 5.8"></path></svg></div>
      <h3 className="weiterb-kartentitel">Pädagogik & soziale Berufe</h3>
      <p className="text-weiterbikdung">Erweitere deine beruflichen Möglichkeiten in der pädagogischen Begleitung und Bildungsarbeit. Unsere Qualifizierungen vermitteln Kenntnisse für die Unterstützung von Kindern, Jugendlichen und Menschen mit unterschiedlichen Förderbedarfen.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Schulbegleitung</p>
      <p className="weiterb-tag">Integrationsassistenz</p>
      <p className="weiterb-tag">ADHS und Autismus</p>
      <p className="weiterb-tag">Rehabilitationspädagogik</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path fillOpacity=".35" fill="#5BB8E8" d="M20 4C10.5 4 5 9.2 5 15.2c0 1.8.5 3.4 1.4 4.8C13 19.8 20 15.5 20 4z"></path>
      <path stroke="#2B93CC" d="M6.5 19c2.4-4.5 5.7-8 10.5-10.5"></path></svg></div>
      <h3 className="weiterb-kartentitel">Umwelt, Energie & Nachhaltigkeit</h3>
      <p className="text-weiterbikdung">Erweitere dein Fachwissen in zukunftsorientierten Bereichen der Energie- und Umweltwirtschaft. Von Umweltmanagement und Klimaschutz bis zu erneuerbaren Energien und Energieberatung findest du Qualifizierungen für unterschiedliche berufliche Schwerpunkte.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Umweltmanagement</p>
      <p className="weiterb-tag">Klimaschutz</p>
      <p className="weiterb-tag">Photovoltaik</p>
      <p className="weiterb-tag">Energieberatung</p>
      <p className="weiterb-tag">Nachhaltigkeitsmanagement</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg"><circle r="6" cy="12" cx="12"></circle><circle fill="#5BB8E8" r="2.4" cy="12" cx="12"></circle>
      <path strokeLinecap="butt" strokeWidth="2.6" d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"></path></svg></div>
      <h3 className="weiterb-kartentitel">Technik, CAD & Industrie</h3>
      <p className="text-weiterbikdung">Baue deine technischen Kompetenzen aus und qualifiziere dich für Aufgaben in Konstruktion, Produktion und Industrie. Lerne den Umgang mit moderner CAD-Software, CNC-Technik und industriellen Steuerungssystemen.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">AutoCAD</p>
      <p className="weiterb-tag">SolidWorks</p>
      <p className="weiterb-tag">CNC-Technik</p>
      <p className="weiterb-tag">SPS</p>
      <p className="weiterb-tag">Elektrotechnik</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 6.5h11v10h-11z"></path>
      <path fillOpacity=".45" fill="#5BB8E8" d="M13.5 9.5h4.2l3.3 3.5v3.5h-7.5z"></path><circle fill="#EAF3FA" r="1.9" cy="17.8" cx="7"></circle><circle fill="#EAF3FA" r="1.9" cy="17.8" cx="17"></circle></svg></div>
      <h3 className="weiterb-kartentitel">Lager, Logistik & Verkehr</h3>
      <p className="text-weiterbikdung">Entwickle deine Kenntnisse für Tätigkeiten in Lagerwirtschaft, Warenbewegung und Logistikmanagement. Unsere Qualifizierungen reichen von grundlegenden Lagerprozessen bis zu spezialisierten Aufgaben in der Spedition und der Steuerung von Lieferketten.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Lagerlogistik</p>
      <p className="weiterb-tag">Spedition</p>
      <p className="weiterb-tag">Supply Chain Management</p>
      <p className="weiterb-tag">Güterkraftverkehr</p>
      <p className="weiterb-tag">Logistikmanagement</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7.5 3v5.6c0 4.5-3.1 8-7.5 9.4-4.4-1.4-7.5-4.9-7.5-9.4V6z"></path>
      <path stroke="#2B93CC" d="M8.6 12.2l2.5 2.5 4.4-4.8"></path></svg></div>
      <h3 className="weiterb-kartentitel">Schutz & Sicherheit</h3>
      <p className="text-weiterbikdung">Bereite dich auf berufliche Aufgaben im Sicherheitsgewerbe vor. Erwirb Kenntnisse in Objektschutz, Bewachung und rechtlichen Grundlagen oder erweitere deine vorhandenen Qualifikationen für anspruchsvollere Tätigkeiten im Sicherheitsbereich.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Objektschutz</p>
      <p className="weiterb-tag">Bewachung</p>
      <p className="weiterb-tag">Rechtliche Grundlagen</p>
      <p className="weiterb-tag">Schutz- und Sicherheitskraft</p>
      <p className="weiterb-tag">IHK-Qualifizierungen</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 11.2L12 4l8.5 7.2"></path>
      <path d="M5.5 9.8V20h13V9.8"></path>
      <path fill="#5BB8E8" d="M10 20v-5.2h4V20"></path></svg></div>
      <h3 className="weiterb-kartentitel">Immobilien & Facility Management</h3>
      <p className="text-weiterbikdung">Qualifiziere dich für kaufmännische und organisatorische Aufgaben in der Immobilienwirtschaft. Erweitere deine Kenntnisse in Immobilienverwaltung, Immobilienbewertung und im technischen sowie kaufmännischen Gebäudemanagement.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Immobilienverwaltung</p>
      <p className="weiterb-tag">Immobilienbewertung</p>
      <p className="weiterb-tag">Immobilienmakler</p>
      <p className="weiterb-tag">Facility Management</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg"><rect rx="2.2" height={12} width={17} y="8" x="3.5"></rect>
      <path d="M9 8V6.2A1.7 1.7 0 0 1 10.7 4.5h2.6A1.7 1.7 0 0 1 15 6.2V8"></path>
      <path stroke="#2B93CC" d="M3.5 13.2h17"></path><rect fill="#5BB8E8" rx=".6" height={3.2} width={2.8} y="11.6" x="10.6"></rect></svg></div>
      <h3 className="weiterb-kartentitel">Tourismus, Hotellerie & Veranstaltungen</h3>
      <p className="text-weiterbikdung">Erweitere deine beruflichen Möglichkeiten in der Tourismus- und Dienstleistungsbranche. Lerne wichtige Abläufe im Hotel- und Gastgewerbe kennen oder qualifiziere dich für Aufgaben in der Reiseorganisation und im Veranstaltungsmanagement.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Tourismusmanagement</p>
      <p className="weiterb-tag">Hotellerie</p>
      <p className="weiterb-tag">Gastronomie</p>
      <p className="weiterb-tag">Eventmanagement</p>
      <p className="weiterb-tag">Reiseorganisation</p></div></div></div>
      <div className="weiterb-thema">
      <div className="weiterb-karte-icon"><svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" stroke="#0D2A4A" fill="none" viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
      <path fillOpacity=".4" fill="#5BB8E8" d="M4 5.5h10.5A1.5 1.5 0 0 1 16 7v5.5a1.5 1.5 0 0 1-1.5 1.5H9.5L6 17v-3H4A1.5 1.5 0 0 1 2.5 12.5V7A1.5 1.5 0 0 1 4 5.5z"></path>
      <path strokeWidth="1.4" d="M6 8.3h6.5M6 11h4"></path>
      <path stroke="#2B93CC" d="M10.5 16.8h4.2l3.3 2.9v-2.9h1.5a1.5 1.5 0 0 0 1.5-1.5V10a1.5 1.5 0 0 0-1.5-1.5H17.8"></path></svg></div>
      <h3 className="weiterb-kartentitel">Berufssprachen & Grundkompetenzen</h3>
      <p className="text-weiterbikdung">Verbessere deine sprachlichen und grundlegenden beruflichen Fähigkeiten. Erweitere deine Deutsch- oder Englischkenntnisse für den Arbeitsplatz und bereite dich durch gezielte Qualifizierungen auf weiterführende Bildungsangebote vor.</p>
      <div className="weiterb-thema-fuss">
      <p className="weiterb-thema-label">Schwerpunkte</p>
      <div className="weiterb-tag-row">
      <p className="weiterb-tag">Berufsbezogenes Deutsch</p>
      <p className="weiterb-tag">Wirtschaftsenglisch</p>
      <p className="weiterb-tag">Deutsch für die Pflege</p>
      <p className="weiterb-tag">Berufliche Grundkompetenzen</p></div></div></div></div>
      <p className="text-small-copy">Insgesamt bieten wir über 600 Weiterbildungen an. Schreib uns eine kurze Nachricht – wir finden gemeinsam die passende Weiterbildung für dich.</p></div></section>
      <section className="weiterb-abschnitt">
      <div className="w-layout-blockcontainer weiterb-container w-container">
      <div className="weiterb-forwen-grid">
      <div className="weiterb-forwen-media">
      <img src="/assets/6aab3683e485926450886b38_Gemini_Generated_Image_wi7kifwi7kifwi7k.jpg" loading="lazy" sizes="(max-width: 767px) 100vw, 576px" srcSet="/assets/6aab3683e485926450886b38_Gemini_Generated_Image_wi7kifwi7kifwi7k-p-500.jpg 500w, /assets/6aab3683e485926450886b38_Gemini_Generated_Image_wi7kifwi7kifwi7k-p-800.jpg 800w, /assets/6aab3683e485926450886b38_Gemini_Generated_Image_wi7kifwi7kifwi7k-p-1080.jpg 1080w, /assets/6aab3683e485926450886b38_Gemini_Generated_Image_wi7kifwi7kifwi7k.jpg 1200w" alt="Praxisnahe Weiterbildung und berufliche Neuorientierung bei der Bildungsakademie Kiel" className="weiterb-forwen-image" />
      <div className="weiterb-bild-badge">
      <p className="weiterb-badge-zahl">600+</p>
      <p className="weiterb-badge-text">Weiterbildungen im Angebot</p></div></div>
      <div className="weiterb-forwen-text">
      <p className="weiterb-eyebrow">Für wen</p>
      <h2 className="weiterb-abschnittstitel">Für wen ist unsere Weiterbildung?</h2>
      <p className="text-body-copy">Ob beruflicher Neustart, Aufstieg oder Umorientierung — wir unterstützen dich dabei, neue Kompetenzen aufzubauen und deine Perspektiven zu erweitern.</p>
      <div className="weiterb-liste">
      <div className="weiterb-listen-punkt">
      <p className="weiterb-listen-icon">✓</p>
      <p className="weiterb-listen-text">Beruflicher Neustart in einem neuen Tätigkeitsfeld</p></div>
      <div className="weiterb-listen-punkt">
      <p className="weiterb-listen-icon">✓</p>
      <p className="weiterb-listen-text">Aufstieg und Spezialisierung im aktuellen Beruf</p></div>
      <div className="weiterb-listen-punkt">
      <p className="weiterb-listen-icon">✓</p>
      <p className="weiterb-listen-text">Umorientierung in eine neue Branche</p></div>
      <div className="weiterb-listen-punkt">
      <p className="weiterb-listen-icon">✓</p>
      <p className="weiterb-listen-text">Qualifizierung über Bildungsgutschein oder Jobcenter</p></div></div>
      <div className="weiterb-info-box">
      <p className="text-body-copy">Viele unserer Weiterbildungen sind für dich komplett kostenfrei – förderfähig über den Bildungsgutschein oder in Kooperation mit dem Jobcenter. Die Bildungsakademie Kiel ist AZAV-zertifiziert.</p></div></div></div></div></section>
      <section className="weiterb-cta-band">
      <div className="w-layout-blockcontainer weiterb-container w-container">
      <h2 className="weiterb-cta-titel">Finde die Weiterbildung, die zu dir passt.</h2>
      <p className="weiterb-abschluss-hinweis-cta-text">Eine Finanzierung über einen Bildungsgutschein kann bei Vorliegen der individuellen Voraussetzungen möglich sein.</p>
      <a href="/kontakt" target="_blank" className="btn-primary-copy w-button">Jetzt beraten lassen</a></div></section>
    </LocalizedContent>
  );
}
