import type { Route } from "./+types/mentions-legales";
import { LegalPage, MailLink } from "@/components/legal/legal-page";
import { absoluteUrl, seo, siteOriginFrom } from "@/lib/seo";
import { sitePath } from "@/lib/site-path";

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);

  return seo({ matches, location }, {
    title: "Mentions légales | B.F.C. Sécurité Privée",
    description: "Mentions légales, identité et informations réglementaires de B.F.C. Sécurité Privée, société de sécurité privée basée à Héricourt.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl(origin, "/") },
        { "@type": "ListItem", position: 2, name: "Mentions légales", item: absoluteUrl(origin, "/mentions-legales") },
      ],
    },
  });
}

export default function MentionsLegales() {
  return <LegalPage
    eyebrow="INFORMATIONS RÉGLEMENTAIRES"
    title={<>Mentions <em>légales.</em></>}
    intro="Les informations réglementaires et éditoriales de B.F.C. Sécurité Privée."
    sections={[
      { title: "Identification de l’entreprise", content: <><p><strong>B.F.C. SÉCURITÉ PRIVÉE</strong></p><p>Société par actions simplifiée unipersonnelle (SASU) au capital social de 500 €.</p><p>Siège social : 24 bis rue des Cités Dolfus – 70400 Héricourt – France.</p><p>SIREN : 984 233 635<br />SIRET : 984 233 635 00015<br />RCS : 984 233 635 RCS Vesoul<br />Code APE : 8010Z – Activités de sécurité privée.<br />TVA intracommunautaire : FR62984233635</p><p>Courriel : <MailLink /><br />Site Internet : <a href="https://www.bfc-securite-privee.fr">www.bfc-securite-privee.fr</a></p></> },
      { title: "Directeur de la publication", content: <p>Jérôme BLETZACKER – Président de la société.</p> },
      { title: "Autorisation administrative d’exercice", content: <><p>Les activités privées de sécurité sont réglementées par le livre VI du Code de la sécurité intérieure.</p><p><strong>Conseil national des activités privées de sécurité (CNAPS)</strong><br />Délégation territoriale Est<br />Espace Riberpray<br />10, rue Belle Isle<br />57036 Metz<br /><a href="https://www.cnaps.interieur.gouv.fr">www.cnaps.interieur.gouv.fr</a></p><p><strong>Autorisation d’exercice : AUT-070-2123-03-11-20240914110</strong></p><blockquote>« L’autorisation d’exercice ne confère aucune prérogative de puissance publique à l’entreprise ou aux personnes qui en bénéficient. »</blockquote></> },
      { title: "Hébergement du site Internet", content: <p>OVH SAS – OVHcloud<br />2 rue Kellermann<br />59100 Roubaix – France.<br />Téléphone : 1007<br /><a href="https://www.ovhcloud.com">www.ovhcloud.com</a></p> },
      { title: "Propriété intellectuelle", content: <p>Les textes, logos, photographies, illustrations et éléments graphiques présents sur ce site sont protégés dans les conditions prévues par le Code de la propriété intellectuelle. Toute reproduction ou utilisation non autorisée des éléments protégés est interdite, sous réserve des exceptions prévues par la loi.</p> },
      { title: "Responsabilité", content: <p>Les informations présentées sur ce site ont un caractère informatif et ne constituent pas un engagement contractuel. Les prestations proposées font l’objet d’un devis personnalisé, établi en fonction des besoins du client et des caractéristiques de la mission.</p> },
      { title: "Protection des données personnelles", content: <p>Pour toute question relative au traitement des données personnelles ou à l’exercice de vos droits, vous pouvez contacter B.F.C. Sécurité Privée à l’adresse suivante : <MailLink />. Pour davantage d’informations, veuillez consulter notre <a href={sitePath("/politique-de-confidentialite")}>politique de confidentialité</a>.</p> },
      { title: "Droit applicable", content: <p>Le présent site Internet est soumis au droit français.</p> },
    ]}
  />;
}
