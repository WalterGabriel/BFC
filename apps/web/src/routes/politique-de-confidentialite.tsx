import type { Route } from "./+types/politique-de-confidentialite";
import { LegalPage, MailLink } from "@/components/legal/legal-page";
import { absoluteUrl, seo, siteOriginFrom } from "@/lib/seo";

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);

  return seo({ matches, location }, {
    title: "Politique de confidentialité | B.F.C. Sécurité Privée",
    description: "Politique de confidentialité et protection des données personnelles de B.F.C. Sécurité Privée, société basée à Héricourt.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl(origin, "/") },
        { "@type": "ListItem", position: 2, name: "Politique de confidentialité", item: absoluteUrl(origin, "/politique-de-confidentialite") },
      ],
    },
  });
}

const bullets = (items: string[]) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;

export default function PolitiqueDeConfidentialite() {
  return <LegalPage
    eyebrow="DONNÉES PERSONNELLES · RGPD"
    title={<>Politique de <em>confidentialité.</em></>}
    intro="B.F.C. Sécurité Privée veille à la confidentialité des informations qui lui sont confiées et à la protection de vos données personnelles."
    updated="Dernière mise à jour : 11 décembre 2026."
    sections={[
      { title: "Responsable du traitement", content: <p>B.F.C. SÉCURITÉ PRIVÉE, société par actions simplifiée unipersonnelle (SASU), est responsable du traitement des données personnelles collectées dans le cadre de son activité et de son site Internet.<br /><br />Site Internet : <a href="https://www.bfc-securite-privee.fr">https://www.bfc-securite-privee.fr</a><br />Courriel : <MailLink /></p> },
      { title: "Données personnelles collectées", content: <><p>Dans le cadre des échanges professionnels par courrier électronique, B.F.C. Sécurité Privée peut être amenée à traiter les données suivantes :</p>{bullets(["Nom et prénom", "Dénomination de l’entreprise ou de l’organisme", "Coordonnées professionnelles", "Adresse électronique", "Informations nécessaires à l’établissement d’un devis", "Informations relatives aux prestations de sécurité sollicitées"])}<p>Le bouton de demande de devis ouvre directement la messagerie électronique de l’utilisateur.</p></> },
      { title: "Finalités et bases légales du traitement", content: <><p>Les données personnelles sont utilisées pour :</p>{bullets(["Répondre aux demandes de renseignements", "Établir des devis personnalisés", "Assurer la gestion des relations commerciales", "Préparer et organiser les prestations de sécurité", "Respecter les obligations légales et réglementaires de l’entreprise"])}<p>Ces traitements reposent, selon leur finalité, sur l’exécution de mesures précontractuelles, l’exécution d’un contrat, l’intérêt légitime de l’entreprise ou le respect d’une obligation légale.</p></> },
      { title: "Confidentialité et destinataires des données", content: <p>Les données personnelles sont destinées aux personnes habilitées de B.F.C. Sécurité Privée ainsi qu’aux prestataires et autorités légalement autorisés à y accéder lorsque cela est nécessaire. Elles ne font l’objet d’aucune vente à des tiers.<br /><br />B.F.C. Sécurité Privée accorde une attention particulière à la confidentialité des informations relatives à ses clients, à leurs établissements et aux dispositifs de sécurité.</p> },
      { title: "Durée de conservation", content: <p>Les données sont conservées pendant la durée nécessaire à la réalisation des finalités pour lesquelles elles sont collectées.<br /><br />Les données relatives aux prospects peuvent être conservées pendant trois ans à compter du dernier contact émanant du prospect.<br /><br />Les documents comptables et les factures sont conservés pendant dix ans, conformément aux obligations légales applicables.</p> },
      { title: "Cookies et données de navigation", content: <p>Le site Internet peut utiliser des cookies techniques nécessaires à son fonctionnement et à sa sécurité. Les cookies non essentiels, lorsqu’ils sont utilisés, sont soumis au consentement préalable de l’utilisateur dans les conditions prévues par la réglementation applicable.<br /><br />L’hébergement et le fonctionnement technique du site peuvent également entraîner la collecte de données de connexion, notamment l’adresse IP.</p> },
      { title: "Hébergement", content: <p>Le site Internet est hébergé par OVHcloud.<br /><br />OVH SAS – 2 rue Kellermann – 59100 Roubaix – France.</p> },
      { title: "Sécurité des données", content: <p>B.F.C. Sécurité Privée met en œuvre des mesures techniques et organisationnelles adaptées afin de protéger les données personnelles contre les accès non autorisés, la perte, la divulgation ou l’utilisation abusive.</p> },
      { title: "Droits des personnes", content: <><p>Conformément au règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés, toute personne dispose, dans les conditions prévues par la réglementation, des droits suivants :</p>{bullets(["Droit d’accès", "Droit de rectification", "Droit à l’effacement", "Droit à la limitation du traitement", "Droit d’opposition", "Droit à la portabilité des données"])}<p>Ces droits peuvent être exercés en adressant une demande à : <MailLink />.</p><p>Toute personne dispose également du droit d’introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL) : <a href="https://www.cnil.fr">www.cnil.fr</a></p></> },
      { title: "Modification de la politique de confidentialité", content: <p>B.F.C. Sécurité Privée se réserve la possibilité de modifier la présente politique de confidentialité afin de tenir compte des évolutions législatives, réglementaires ou techniques.</p> },
    ]}
  />;
}
