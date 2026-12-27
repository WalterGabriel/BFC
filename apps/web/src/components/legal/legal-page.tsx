import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { openMailto } from "@/lib/contact-links";
import { sitePath } from "@/lib/site-path";

type Section = {
  title: string;
  content: React.ReactNode;
};

type LegalPageProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  sections: Section[];
  updated?: string;
};

export function LegalPage({ eyebrow, title, intro, sections, updated }: LegalPageProps) {
  return (
    <>
      <>
        <SiteHeader />
        <header className="legal-header" style={{ display: "none" }}>
        <a className="brand" href={sitePath("/")} aria-label="B.F.C. Sécurité Privée — Accueil">
          <ShieldCheck size={38} />
          <span>B.F.C.<small>SÉCURITÉ PRIVÉE</small></span>
        </a>
        <a className="button" href={sitePath("/")}>
          Retour à l’accueil <ArrowLeft size={16} />
        </a>
        </header>
      </>

      <main className="legal-page">
        <div className="legal-hero">
          <p className="kicker">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
        </div>

        <div className="legal-content">
          {sections.map((section) => (
            <section className="legal-section" key={section.title}>
              <p className="legal-section-number">{String(sections.indexOf(section) + 1).padStart(2, "0")}</p>
              <div>
                <h2>{section.title}</h2>
                <div className="legal-copy">{section.content}</div>
              </div>
            </section>
          ))}
        </div>

        {updated && <p className="legal-updated">{updated}</p>}
        <a className="legal-back-link" href={sitePath("/")}>
          <ArrowLeft size={16} /> Revenir à la page d’accueil
        </a>
      </main>

      <footer>
        <div className="legal">
          <ShieldCheck size={25} />
          <div>
            <b>Autorisation d’exercice CNAPS : AUT-070-2123-03-11-20240914110</b>
            <p>
              Article L. 612-14 du Code de la sécurité intérieure : « L’autorisation d’exercice ne confère aucune prérogative de puissance publique à l’entreprise ou aux personnes qui en bénéficient. »
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 B.F.C. SÉCURITÉ PRIVÉE</span>
          <div>
            <a href={sitePath("/mentions-legales")}>Mentions légales</a>
            <a href={sitePath("/politique-de-confidentialite")}>Politique de confidentialité</a>
          </div>
          <span>LA QUALITÉ AVANT LA QUANTITÉ.</span>
        </div>
      </footer>
    </>
  );
}

export function MailLink() {
  return <a href="mailto:direction@bfc-securite-privee.fr" target="_blank" rel="noopener noreferrer" onClick={openMailto}>direction@bfc-securite-privee.fr</a>;
}
