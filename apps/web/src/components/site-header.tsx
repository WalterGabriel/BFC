import { useEffect } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { openMailto } from "@/lib/contact-links";
import { sitePath } from "@/lib/site-path";

const labels = ["Présentation", "Nos services", "Notre approche", "Contact"];
const sectionIds = ["presentation", "services", "approche", "contact"];

export function SiteHeader() {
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
    navigation.querySelectorAll("button").forEach((item) => item.addEventListener("click", closeMenu));

    return () => {
      actions.remove();
      toggle.remove();
      closeButton.remove();
    };
  }, []);

  const goToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.location.href = sitePath(`/#${sectionId}`);
  };

  return (
    <header className="header">
      <a className="brand" href={sitePath("/#presentation")} aria-label="B.F.C. Sécurité Privée — Accueil">
        <ShieldCheck size={38} />
        <span>B.F.C.<small>SÉCURITÉ PRIVÉE</small></span>
      </a>
      <nav aria-label="Navigation principale">
        {labels.map((label, index) => (
          <button key={label} onClick={() => goToSection(sectionIds[index])}>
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
  );
}
