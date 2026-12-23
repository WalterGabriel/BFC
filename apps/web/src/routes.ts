import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('services', 'routes/services.tsx'),
	route('mentions-legales', 'routes/mentions-legales.tsx'),
	route('politique-de-confidentialite', 'routes/politique-de-confidentialite.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('llms.txt', 'routes/generated-llms.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
