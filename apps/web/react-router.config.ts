import type { Config } from '@react-router/dev/config';

const configuredBasePath = process.env.PUBLIC_BASE_PATH?.trim() ?? '';
const basename = configuredBasePath && configuredBasePath !== '/'
	? `/${configuredBasePath.replace(/^\/+/u, '').replace(/\/+$/u, '')}`
	: '/';

export default {
	appDirectory: 'src',
	buildDirectory: '../../dist/apps/web',
	basename,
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
