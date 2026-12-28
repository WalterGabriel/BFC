import { ArrowLeft, ArrowRight, ArrowUp, Flame, ShieldCheck, Users, Eye, Lightbulb } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { openMailto } from "@/lib/contact-links";
import { sitePath } from "@/lib/site-path";

const eventMissions = [
  "Surveillance des espaces et des périmètres confiés.",
  "Filtrage et contrôle des accès.",
  "Inspection visuelle des bagages et fouille avec le consentement de leur propriétaire.",
  "Palpations de sécurité avec le consentement exprès des personnes concernées, réalisées par un agent de même sexe, dans les conditions prévues par le Code de la sécurité intérieure.",
  "Prévention des actes de malveillance.",
  "Gestion des flux de public et prévention des mouvements de foule.",
  "Surveillance des zones sensibles et des espaces réservés.",
  "Prévention et gestion des situations conflictuelles.",
  "Assistance à personnes et secours à victimes.",
  "Alerte, accueil et guidage des services publics de secours.",
  "Coordination et encadrement opérationnel des équipes.",
  "Traçabilité des événements et des interventions.",
];

const guardingMissions = [
  "Surveillance humaine des sites et des périmètres confiés.",
  "Rondes de surveillance préventives et dissuasives.",
  "Prévention des intrusions, des vols et des actes de malveillance.",
  "Contrôle des accès et surveillance des zones sensibles.",
  "Vérification des ouvrants et des dispositifs de fermeture.",
  "Détection et signalement des anomalies et des situations à risque.",
  "Gestion des alarmes et levées de doute physiques.",
  "Application des consignes de sécurité et des procédures d’urgence.",
  "Assistance à personnes et secours à victimes.",
  "Alerte, accueil et guidage des services publics de secours.",
  "Coordination et encadrement opérationnel des équipes.",
  "Traçabilité des rondes, des événements et des interventions.",
];

const engineeringExpertise = [
  "Audits et diagnostics des dispositifs de sécurité et de sûreté.",
  "Analyse des risques, des menaces et des vulnérabilités.",
  "Identification des points sensibles et des axes d’amélioration.",
  "Étude des besoins de protection et de sécurisation.",
  "Visites techniques et reconnaissances préalables des sites.",
  "Conseil et préconisations en matière de sécurité opérationnelle.",
  "Analyse des contraintes réglementaires et organisationnelles.",
  "Conception et dimensionnement des dispositifs de sécurité.",
  "Détermination des effectifs et des qualifications nécessaires.",
  "Définition des moyens matériels, techniques et technologiques.",
  "Élaboration des consignes et procédures opérationnelles.",
  "Organisation, coordination et pilotage des dispositifs.",
  "Évaluation de l’efficacité des mesures de sécurité.",
  "Audits opérationnels et contrôles qualité.",
  "Mise en place d’indicateurs de performance et de suivi.",
  "Élaboration de plans d’amélioration continue.",
];

const ssiap1Missions = [
  "Prévention des risques d’incendie.",
  "Rondes préventives de sécurité incendie.",
  "Exploitation du système de sécurité incendie (SSI).",
  "Exploitation du poste central de sécurité incendie.",
  "Surveillance des installations et équipements de sécurité.",
  "Entretien élémentaire des moyens de sécurité incendie.",
  "Intervention précoce sur les départs de feu.",
  "Mise en sécurité et évacuation du public.",
  "Assistance à personnes et secours à victimes.",
  "Alerte, accueil et guidage des services publics de secours.",
  "Sensibilisation du personnel à la sécurité incendie.",
  "Traçabilité des événements et des interventions.",
];

const ssiap2Missions = [
  "Encadrement et management des agents SSIAP.",
  "Organisation et contrôle des missions opérationnelles.",
  "Application des consignes et procédures de sécurité incendie.",
  "Gestion du poste de sécurité en situation de sinistre.",
  "Prévision technique et suivi des permis de feu.",
  "Formation et instruction du personnel du service.",
  "Coordination des interventions et de l’assistance à personnes.",
];

const ssiap3Missions = [
  "Organisation, direction et management du service.",
  "Conseil et assistance au chef d’établissement.",
  "Analyse des risques et préconisations en matière de sécurité incendie.",
  "Suivi des obligations réglementaires.",
  "Gestion des registres et documents de sécurité.",
  "Suivi des vérifications techniques et de la maintenance des installations.",
  "Préparation et accompagnement des commissions de sécurité.",
  "Suivi des travaux et des prescriptions réglementaires.",
  "Gestion des moyens humains, matériels et budgétaires du service.",
];

type ServiceSectionProps = {
  number: string;
  id: string;
  eyebrow: string;
  title: string;
  icon: typeof Users;
  children: React.ReactNode;
};

const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  const target = document.getElementById("services-top");
  if (!target) return;

  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
  window.history.pushState(null, "", "#services-top");
};

function ServiceSection({ number, id, eyebrow, title, icon: Icon, children }: ServiceSectionProps) {
  return (
    <section className="service-detail-section" id={id}>
      <div className="service-detail-number">{number}</div>
      <div className="service-detail-body">
        <p className="kicker">{eyebrow}</p>
        <div className="service-detail-heading">
          <Icon aria-hidden="true" size={32} strokeWidth={1.5} />
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        {children}
        <a className="services-detail-back service-detail-top-link" href="#services-top" onClick={scrollToTop}>
          <ArrowUp size={16} /> Retour en haut
        </a>
      </div>
    </section>
  );
}

function MissionList({ items }: { items: string[] }) {
  return (
    <ul className="service-missions">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function ServiceFooter() {
  return (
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
  );
}

export function ServicesDetail() {
  const scrollToService = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <>
      <SiteHeader />
      <main className="services-detail-page" id="services-top">
        <section className="services-detail-hero">
          <p className="kicker">NOS SERVICES ET COMPÉTENCES</p>
          <h1>Des dispositifs de sécurité pensés pour <em>vos enjeux.</em></h1>
          <p className="services-detail-lead">
            B.F.C. Sécurité Privée conçoit, dimensionne et déploie des solutions de sécurité cohérentes, proportionnées et adaptées à chaque environnement.
          </p>
          <a className="services-detail-back" href={sitePath("/")}>
            <ArrowLeft size={16} /> Revenir à l’accueil
          </a>
        </section>

        <nav className="services-detail-nav" aria-label="Services et compétences">
          <a
            href="#securite-evenementielle"
            onClick={(event) => scrollToService(event, "securite-evenementielle")}
          >
            <span className="service-detail-nav-number">01</span>
            <span className="service-detail-nav-label">Sécurité événementielle</span>
          </a>
          <a
            href="#surveillance-gardiennage"
            onClick={(event) => scrollToService(event, "surveillance-gardiennage")}
          >
            <span className="service-detail-nav-number">02</span>
            <span className="service-detail-nav-label">Surveillance humaine et gardiennage</span>
          </a>
          <a
            href="#ingenierie-conseil"
            onClick={(event) => scrollToService(event, "ingenierie-conseil")}
          >
            <span className="service-detail-nav-number">03</span>
            <span className="service-detail-nav-label">Ingénierie et conseil en sécurité</span>
          </a>
          <a
            href="#securite-incendie"
            onClick={(event) => scrollToService(event, "securite-incendie")}
          >
            <span className="service-detail-nav-number">04</span>
            <span className="service-detail-nav-label">Sécurité incendie et assistance à personnes</span>
          </a>
        </nav>

        <div className="services-detail-content">
          <ServiceSection
            number="01"
            id="securite-evenementielle"
            eyebrow="SÉCURITÉ ÉVÉNEMENTIELLE"
            title="Sécurité événementielle"
            icon={Users}
          >
            <p>
              B.F.C. Sécurité Privée conçoit, dimensionne et déploie des dispositifs de sécurité et de sûreté adaptés aux manifestations culturelles, sportives, festives, institutionnelles et professionnelles.
            </p>
            <p>
              Chaque dispositif repose sur une analyse préalable des risques, de la configuration du site, de la fréquentation attendue, des menaces et des contraintes propres à l’événement.
            </p>
            <h3>Nos missions opérationnelles</h3>
            <MissionList items={eventMissions} />
            <p>
              Nos dispositifs associent des agents qualifiés et titulaires d’une carte professionnelle valide, des compétences en secourisme, des moyens matériels adaptés, des équipements de protection individuelle, des moyens de communication et des solutions numériques de suivi opérationnel.
            </p>
            <p className="service-regulation"><strong>Cadre réglementaire :</strong> Livre VI du Code de la sécurité intérieure, notamment les articles L.611-1 et L.613-1 à L.613-3.</p>
          </ServiceSection>

          <ServiceSection
            number="02"
            id="surveillance-gardiennage"
            eyebrow="SURVEILLANCE HUMAINE ET GARDIENNAGE"
            title="Surveillance humaine et gardiennage"
            icon={Eye}
          >
            <p>
              B.F.C. Sécurité Privée conçoit, dimensionne et déploie des dispositifs de surveillance humaine et de gardiennage destinés à la protection des établissements, des sites industriels, commerciaux, tertiaires et logistiques, ainsi que des biens et des personnes qui y sont présentes.
            </p>
            <p>
              Chaque dispositif repose sur une analyse préalable des risques, des menaces, des vulnérabilités, de la configuration des lieux et des contraintes d’exploitation du site.
            </p>
            <h3>Nos missions opérationnelles</h3>
            <MissionList items={guardingMissions} />
            <p>
              Nos dispositifs associent des agents qualifiés et titulaires d’une carte professionnelle valide, des compétences en secourisme, des équipements de protection individuelle, des moyens de communication, des dispositifs de protection du travailleur isolé et des solutions numériques de suivi et de contrôle des prestations.
            </p>
            <p>Les moyens humains, matériels, techniques et organisationnels sont définis en fonction des risques identifiés et des exigences propres à chaque site.</p>
            <p className="service-regulation"><strong>Cadre réglementaire :</strong> Livre VI du Code de la sécurité intérieure, notamment les articles L.611-1 (1°) et L.613-1.</p>
          </ServiceSection>

          <ServiceSection
            number="03"
            id="ingenierie-conseil"
            eyebrow="INGÉNIERIE ET CONSEIL EN SÉCURITÉ"
            title="Ingénierie et conseil en sécurité"
            icon={Lightbulb}
          >
            <p>
              B.F.C. Sécurité Privée développe une démarche d’ingénierie et de conseil en sécurité fondée sur l’analyse, l’anticipation, la prévention et la maîtrise des risques.
            </p>
            <p>Notre expertise repose sur une approche globale de la sécurité, associant moyens humains, matériels, techniques, technologiques et organisationnels.</p>
            <p>Chaque environnement fait l’objet d’une étude approfondie permettant de concevoir des dispositifs de sécurité cohérents, proportionnés aux risques identifiés et adaptés aux contraintes réglementaires et opérationnelles.</p>
            <h3>Nos domaines d’expertise</h3>
            <MissionList items={engineeringExpertise} />
            <p>Notre démarche d’ingénierie, d’audit et de conseil s’inscrit directement dans la conception, la préparation, la réalisation et l’amélioration de nos prestations de sécurité privée.</p>
            <p className="service-highlight">La sécurité ne s’improvise pas. Elle s’analyse, se conçoit, se dimensionne et s’évalue.</p>
            <p className="service-regulation"><strong>Cadre réglementaire :</strong> démarche d’ingénierie, d’audit et de conseil directement liée aux activités de surveillance humaine et de gardiennage, dans le respect des articles L.611-1 (1°) et L.612-2 du Code de la sécurité intérieure.</p>
          </ServiceSection>

          <ServiceSection
            number="04"
            id="securite-incendie"
            eyebrow="SÉCURITÉ INCENDIE ET ASSISTANCE À PERSONNES · SSIAP"
            title="Sécurité incendie et assistance à personnes – SSIAP"
            icon={Flame}
          >
            <p>
              B.F.C. Sécurité Privée conçoit, dimensionne et déploie des dispositifs de sécurité incendie et d’assistance à personnes adaptés aux établissements recevant du public (ERP), aux immeubles de grande hauteur (IGH) et aux sites professionnels.
            </p>
            <p>Chaque dispositif repose sur une analyse préalable des risques d’incendie, des caractéristiques de l’établissement, des installations techniques, des conditions d’exploitation et des obligations réglementaires applicables.</p>
            <h3>SSIAP 1 – Agent de service de sécurité incendie</h3>
            <MissionList items={ssiap1Missions} />
            <h3>SSIAP 2 – Chef d’équipe de service de sécurité incendie</h3>
            <MissionList items={ssiap2Missions} />
            <h3>SSIAP 3 – Chef de service de sécurité incendie</h3>
            <MissionList items={ssiap3Missions} />
            <p>
              Nos dispositifs associent des personnels qualifiés, des moyens matériels adaptés, des équipements de protection individuelle, des moyens de communication, du matériel de premiers secours et des solutions numériques de suivi opérationnel.
            </p>
            <p>Les effectifs, les qualifications et les moyens engagés sont déterminés en fonction des risques identifiés et des exigences réglementaires propres à chaque établissement.</p>
            <p className="service-highlight">Prévenir, anticiper, protéger et intervenir : notre engagement au service de la sécurité des personnes et des biens.</p>
            <p className="service-regulation"><strong>Cadre réglementaire :</strong> arrêté du 2 mai 2005 modifié relatif aux missions, à l’emploi et à la qualification des personnels des services de sécurité incendie, arrêté du 25 juin 1980 modifié pour les ERP, arrêté du 30 décembre 2011 modifié pour les IGH et dispositions applicables du Code du travail en matière de prévention des incendies et d’évacuation.</p>
          </ServiceSection>
        </div>

        <section className="services-detail-contact">
          <p className="kicker">UN BESOIN SPÉCIFIQUE ?</p>
          <h2>Parlons de votre dispositif de sécurité.</h2>
          <a
            className="button"
            href="mailto:direction@bfc-securite-privee.fr?subject=Demande%20de%20devis%20personnalis%C3%A9"
            target="_blank"
            rel="noopener noreferrer"
            onClick={openMailto}
          >
            Demander un devis <ArrowRight size={18} />
          </a>
        </section>
      </main>
      <ServiceFooter />
    </>
  );
}
