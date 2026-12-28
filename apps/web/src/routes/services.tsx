import type { Route } from "./+types/services";
import { ServicesDetail } from "@/components/services/services-detail";
import { absoluteUrl, seo, siteOriginFrom } from "@/lib/seo";

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const homeUrl = absoluteUrl(origin, "/");
  const servicesUrl = absoluteUrl(origin, "/services");

  return seo({ matches, location }, {
    title: "Services de sécurité privée à Héricourt | B.F.C.",
    description: "Découvrez les services de sécurité privée de B.F.C. à Héricourt : sécurité événementielle, surveillance, gardiennage, conseil et sécurité incendie SSIAP.",
    image: "/images/landing_page_background.png",
    imageAlt: "Agents de sécurité devant un bâtiment moderne à Héricourt",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: homeUrl },
        { "@type": "ListItem", position: 2, name: "Services de sécurité privée", item: servicesUrl },
      ],
    },
  });
}

export default function ServicesPage() {
  return <ServicesDetail />;
}
