import { useEffect, useRef, useState } from "react";
import { openMailto } from "@/lib/contact-links";
import { sitePath } from "@/lib/site-path";
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Mail,
  Users,
  Eye,
  KeyRound,
  Flame,
  ArrowUpRight,
} from "lucide-react";
const photo = sitePath("/images/landing_page_background.png");
const labels = ["Présentation", "Nos services", "Notre approche", "Contact"];
const sectionIds = ["presentation", "services", "approche", "contact"];
const serviceImages = [
  sitePath("/images/card_service_evennentiel.jpeg"),
  sitePath("/images/card_service_gardiennage.jpg"),
  sitePath("/images/card_service_controle-acces.png"),
  sitePath("/images/card_service_securite-incendie.jpeg"),
];
const serviceDetailIds = [
  "securite-evenementielle-title",
  "surveillance-gardiennage-title",
  "ingenierie-conseil-title",
  "securite-incendie-title",
];
export function Presentation() {
  const [slide, setSlide] = useState(0);
  const [serviceSlide, setServiceSlide] = useState(0);
  const serviceTouchStart = useRef<number | null>(null);
  const changeServiceSlide = (direction: 1 | -1) => {
    setServiceSlide(
      (current) =>
        (current + direction + serviceImages.length) % serviceImages.length,
    );
  };
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".header");
    const quoteButton = header?.querySelector<HTMLElement>(":scope > .button");
    const navigation = header?.querySelector<HTMLElement>(":scope > nav");
    if (!header || !quoteButton || !navigation) return;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "mobile-menu-toggle";
    toggle.setAttribute("aria-label", "Ouvrir le menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = "<span></span><span></span><span></span>";
    quoteButton.insertAdjacentElement("afterend", toggle);

    const actions = document.createElement("div");
    actions.className = "mobile-actions";
    header.insertBefore(actions, navigation);
    actions.append(quoteButton, toggle);

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "mobile-menu-close";
    closeButton.setAttribute("aria-label", "Fermer le menu");
    closeButton.innerHTML = "&times;";
    navigation.prepend(closeButton);

    const closeMenu = () => {
      navigation.style.display = "none";
      header.classList.remove("mobile-menu-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", () => {
      const isOpen = navigation.style.display === "flex";
      navigation.style.display = isOpen ? "none" : "flex";
      header.classList.toggle("mobile-menu-open", !isOpen);
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });
    closeButton.addEventListener("click", closeMenu);
    navigation
      .querySelectorAll("button")
      .forEach((item) => item.addEventListener("click", closeMenu));
    return () => {
      actions.remove();
      toggle.remove();
      closeButton.remove();
    };
  }, []);
  return (
    <>
      <header className="header">
        <a className="brand" href="#presentation">
          <ShieldCheck size={38} />
          <span>
            B.F.C.<small>SÉCURITÉ PRIVÉE</small>
          </span>
        </a>
        <nav aria-label="Navigation principale">
          {labels.map((label, i) => (
            <button
              key={label}
              onClick={() =>
                document
                  .getElementById(sectionIds[i])
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {label}
            </button>
          ))}
        </nav>
        <a
          className="button"
          href="mailto:direction@bfc-securite-privee.fr?subject=Demande%20de%20devis%20personnalis%C3%A9"
          target="_blank"
          rel="noopener noreferrer"
          onClick={openMailto}
        >
          Demander un devis <ArrowRight size={16} />
        </a>
      </header>
      <main className="presentation">
        <div className="eyebrow">
          <span /> HÉRICOURT · BOURGOGNE-FRANCHE-COMTÉ{" "}
          <span className="edition">PROTECTION & EXIGENCE</span>
        </div>
        <section
          id="presentation"
          className="slide landing-slide page-section"
          aria-label="Présentation"
        >
          <div className="intro">
            <p className="kicker">01 / UNE ENTREPRISE À TAILLE HUMAINE</p>
            <h1>
              Votre sécurité mérite
              <br />
              <em>notre exigence.</em>
            </h1>
            <p className="lead">
              La qualité avant la quantité.
              <br />
              L’exigence au service de votre sécurité.
            </p>
            <p>
              Implantée à Héricourt, en Bourgogne-Franche-Comté, B.F.C. Sécurité
              Privée vous accompagne dans la protection de vos établissements,
              de vos événements et de vos biens. Entreprise à taille humaine,
              nous faisons le choix de l’exigence et de la qualité. Nos agents
              sont sélectionnés avec rigueur pour leurs qualifications, leur
              professionnalisme, leur savoir-être et leur fiabilité. Notre
              engagement repose sur la rigueur opérationnelle, la proximité avec
              nos clients et une attention constante portée à la qualité de nos
              prestations.
            </p>
            <div className="actions">
              <button
                className="text-button"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Découvrir nos services ↗
              </button>
              <button
                className="text-button"
                onClick={() =>
                  document
                    .getElementById("approche")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Notre approche ↗
              </button>
            </div>
            <div className="proof">
              <ShieldCheck size={22} />
              <span>Rigueur opérationnelle · Proximité · Qualité</span>
            </div>
          </div>
          <figure className="exhibit">
            <img
              src={photo}
              alt="Agents de sécurité devant un bâtiment moderne de nuit"
            />
            <figcaption>
              <span>PRÉSENCE. VIGILANCE. CONFIANCE.</span>
              <span> B.F.C. / 01</span>
            </figcaption>
          </figure>
        </section>
        <section
          id="services"
          className="slide page-section"
          aria-label="Nos services"
        >
          <div className="wide">
            <p className="kicker">02 / NOS DOMAINES D’INTERVENTION</p>
            <h2 className="slide-heading">
              Une protection adaptée
              <br />à <em>vos besoins.</em>
            </h2>
            <p className="lead">
              Vos établissements, vos événements, vos biens.
            </p>
            <div className="services-intro">
              <p>
                Chaque environnement présente des risques spécifiques. Chaque
                dispositif de sécurité doit faire l’objet d’une réflexion
                professionnelle approfondie.
              </p>
              <p>
                Notre expertise nous permet de concevoir et de dimensionner des
                dispositifs de sécurité cohérents et proportionnés aux risques
                identifiés, en déterminant les effectifs nécessaires, les
                qualifications requises et les moyens matériels, techniques,
                technologiques et organisationnels adaptés.
              </p>
            </div>
            {false && (
              <a className="services-detail-link text-button" href="/services">
                Découvrir le détail de nos services ↗
              </a>
            )}
            <div
              className="services"
              onTouchStart={(event) => {
                serviceTouchStart.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const start = serviceTouchStart.current;
                const end = event.changedTouches[0]?.clientX;
                serviceTouchStart.current = null;
                if (start === null || end === undefined) return;
                const distance = end - start;
                if (Math.abs(distance) < 50) return;
                changeServiceSlide(distance < 0 ? 1 : -1);
              }}
            >
              <div
                className="services-slide-counter"
                aria-live="polite"
                aria-label={`Service ${serviceSlide + 1} sur ${serviceImages.length}`}
              >
                {serviceImages.map((_, index) => (
                  <span
                    key={index}
                    className={index === serviceSlide ? "active" : undefined}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div
                className="services-track"
                style={{ transform: `translateX(-${serviceSlide * 100}%)` }}
              >
                {[
                  [Users, "Sécurité événementielle"],
                  [Eye, "Surveillance humaine et gardiennage"],
                  [KeyRound, "Ingénierie et conseil en sécurité"],
                  [
                    Flame,
                    "Sécurité incendie et assistance à personnes (SSIAP)",
                  ],
                ].map(([Icon, title], i) => {
                  const I = Icon as typeof Users;
                  return (
                    <article
                      key={String(title)}
                      style={{ backgroundImage: `url("${serviceImages[i]}")` }}
                    >
                      <span className="kicker">0{i + 1}</span>
                      <I size={30} />
                      <h2>{String(title)}</h2>
                      <div className="service-card-actions">
                      <a
                        href={
                          "mailto:direction@bfc-securite-privee.fr?subject=" +
                          encodeURIComponent(String(title))
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={openMailto}
                      >
                        Échanger sur votre besoin <ArrowRight size={16} />
                      </a>
                      <a
                        className="service-detail-card-link"
                href={sitePath(`/services#${serviceDetailIds[i]}`)}
                      >
                        En savoir plus <ArrowUpRight size={16} />
                      </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section
          id="approche"
          className="slide page-section"
          aria-label="Notre approche"
        >
          <div className="wide">
            <p className="kicker">03 / NOTRE APPROCHE</p>
            <h2 className="slide-heading">
              La sécurité
              <br />
              <em>ne s’improvise pas.</em>
            </h2>
            <p>
              Elle s’analyse, se conçoit, se dimensionne, se prépare, s’organise
              et se contrôle.
            </p>
            <div className="method">
              {[
                "Analyse des besoins|Compréhension des attentes, de l’environnement, des contraintes d’exploitation et des exigences réglementaires.",
                "Analyse des risques|Identification et hiérarchisation des menaces, des risques et des vulnérabilités.",
                "Conception et dimensionnement|Un dispositif proportionné aux risques, avec les effectifs, qualifications et moyens adaptés.",
                "Préparation et organisation|Sélection des personnels, planification, consignes, équipements et briefing des équipes.",
                "Déploiement et pilotage opérationnel|Encadrement, coordination et supervision des missions, adaptation aux conditions d’exploitation.",
                "Contrôle qualité et amélioration continue|Traçabilité, audits, retours d’expérience et actions correctives.",
              ].map((s, i) => (
                <article key={s}>
                  <span>0{i + 1}</span>
                  <div>
                    <h2>{s.split("|")[0]}</h2>
                    <p>{s.split("|")[1]}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="note">
              Nos agents sont sélectionnés avec rigueur pour leurs
              qualifications, leur professionnalisme, leur savoir-être et leur
              fiabilité.
            </p>
          </div>
        </section>
        <section
          id="contact"
          className="slide page-section"
          aria-label="Contact"
        >
          <div className="wide contact">
            <p className="kicker">04 / CONTACT PROFESSIONNEL</p>
            <h2 className="slide-heading">
              Parlons de
              <br />
              <em>votre sécurité.</em>
            </h2>
            <p className="lead">
              Chaque mission commence par une compréhension précise de vos
              besoins.
            </p>
            <a
              className="contact-link"
              href="mailto:direction@bfc-securite-privee.fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={openMailto}
            >
              <Mail /> direction@bfc-securite-privee.fr <ArrowRight />
            </a>
            <p>
              <MapPin size={18} /> Héricourt (70400) – Bourgogne-Franche-Comté
            </p>
            <p>Rendez-vous professionnels uniquement sur demande.</p>
            <a
              className="button"
              href="mailto:direction@bfc-securite-privee.fr?subject=Demande%20de%20devis%20personnalis%C3%A9"
              target="_blank"
              rel="noopener noreferrer"
              onClick={openMailto}
            >
              Demander un devis personnalisé <ArrowRight size={18} />
            </a>
          </div>
        </section>
        <div className="slide-controls">
          <div className="slide-index">
            <b>0{slide + 1}</b>
            <span>/ 04</span>
            <span className="progress">
              {labels.map((l, i) => (
                <button
                  key={l}
                  aria-label={l}
                  aria-current={slide === i ? "step" : undefined}
                  className={slide === i ? "active" : ""}
                  onClick={() => setSlide(i)}
                />
              ))}
            </span>
            <span>{labels[slide]}</span>
          </div>
          <div>
            <button
              aria-label="Diapositive précédente"
              onClick={() => setSlide((slide + 3) % 4)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              aria-label="Diapositive suivante"
              onClick={() => setSlide((slide + 1) % 4)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </main>
      <footer>
        <div className="legal">
          <ShieldCheck size={25} />
          <div>
            <b>
              Autorisation d’exercice CNAPS : AUT-070-2123-03-11-20240914110
            </b>
            <p>
              Article L. 612-14 du Code de la sécurité intérieure : «
              L’autorisation d’exercice ne confère aucune prérogative de
              puissance publique à l’entreprise ou aux personnes qui en
              bénéficient. »
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 B.F.C. SÉCURITÉ PRIVÉE</span>
          <div>
            <a href={sitePath("/mentions-legales")}>Mentions légales</a>
            <a href={sitePath("/politique-de-confidentialite")}>
              Politique de confidentialité
            </a>
          </div>
          <span>LA QUALITÉ AVANT LA QUANTITÉ.</span>
        </div>
      </footer>
    </>
  );
}
