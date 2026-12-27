import type { Config } from '@react-router/dev/config';

export default {
	appDirectory: 'src',
	buildDirectory: '../../dist/apps/web',
	ssr: false,
	prerender: [
		'/',
		'/services',
		'/mentions-legales',
		'/politique-de-confidentialite',
		'/sitemap.xml',
		'/robots.txt',
	],
} satisfies Config;
