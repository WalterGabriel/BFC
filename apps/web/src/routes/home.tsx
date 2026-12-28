import type { Route } from './+types/home';
import { Presentation } from '@/components/home/presentation';
import { absoluteUrl, seo, siteOriginFrom } from '@/lib/seo';

const SITE_NAME = 'B.F.C. Sécurité Privée';
const SITE_DESCRIPTION =
	'À Héricourt, B.F.C. Sécurité Privée accompagne les entreprises et organisateurs en sécurité événementielle, surveillance, gardiennage, contrôle d’accès et sécurité incendie SSIAP.';

export function meta({ matches, location }: Route.MetaArgs) {
	const origin = siteOriginFrom(matches);
	const homeUrl = absoluteUrl(origin, '/');
	const logoUrl = absoluteUrl(origin, '/images/BFC-Logo-longue.svg');
	const imageUrl = absoluteUrl(origin, '/images/landing_page_background.png');

	return seo(
		{ matches, location },
		{
			title: 'B.F.C. Sécurité Privée | Sécurité privée à Héricourt',
			description: SITE_DESCRIPTION,
			image: '/images/landing_page_background.png',
			imageAlt: 'Agents de sécurité devant un bâtiment moderne à Héricourt',
			jsonLd: [
				{
					'@context': 'https://schema.org',
					'@type': 'WebSite',
					'@id': `${homeUrl}#website`,
					url: homeUrl,
					name: SITE_NAME,
					inLanguage: 'fr-FR',
					publisher: { '@id': `${homeUrl}#organization` },
				},
				{
					'@context': 'https://schema.org',
					'@type': 'LocalBusiness',
					'@id': `${homeUrl}#organization`,
					name: SITE_NAME,
					url: homeUrl,
					logo: logoUrl,
					image: imageUrl,
					description: SITE_DESCRIPTION,
					email: 'direction@bfc-securite-privee.fr',
					address: {
						'@type': 'PostalAddress',
						streetAddress: '24 bis rue des Cités Dolfus',
						addressLocality: 'Héricourt',
						postalCode: '70400',
						addressCountry: 'FR',
					},
				},
			],
		},
	);
}

export default function HomePage() {
	return <Presentation />;
}
