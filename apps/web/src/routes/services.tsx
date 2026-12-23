import type { Route } from "./+types/services";
import { ServicesDetail } from "@/components/services/services-detail";
import { seo } from "@/lib/seo";

export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, {
    title: "Services et compétences — B.F.C. Sécurité Privée",
    description: "Découvrez les services et compétences de B.F.C. Sécurité Privée : sécurité événementielle, surveillance humaine, gardiennage, ingénierie, conseil et sécurité incendie SSIAP.",
  });
}

export default function ServicesPage() {
  return <ServicesDetail />;
}
