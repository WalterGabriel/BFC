import { readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appDirectory = path.dirname(fileURLToPath(import.meta.url));
const clientDirectory = path.resolve(appDirectory, '../../../dist/apps/web/client');
const publicOrigin = (process.env.PUBLIC_SITE_ORIGIN || 'https://www.bfc-securite-privee.fr').trim().replace(/\/$/, '');
const configuredBasePath = (process.env.PUBLIC_BASE_PATH || '').trim();
const publicBasePath = configuredBasePath && configuredBasePath !== '/'
	? `/${configuredBasePath.replace(/^\/+/, '').replace(/\/+$/, '')}`
	: '';

try {
	new URL(publicOrigin);
} catch {
	throw new Error(`PUBLIC_SITE_ORIGIN doit être une URL valide : ${publicOrigin}`);
}

const INCLUDED_EXTENSIONS = new Set(['.css', '.data', '.html', '.js', '.json', '.txt', '.xml']);
const LOCAL_ORIGIN = /https?:\/\/localhost:\d+/g;
const ROOT_STATIC_PATH = /(["'`(])\/(assets|images)(?=\/|["'`)])/g;

async function filesIn(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = [];

	for (const entry of entries) {
		const entryPath = path.join(directory, entry.name);

		if (entry.isDirectory()) {
			files.push(...(await filesIn(entryPath)));
		} else if (INCLUDED_EXTENSIONS.has(path.extname(entry.name))) {
			files.push(entryPath);
		}
	}

	return files;
}

if (publicBasePath) {
	const baseDirectory = path.join(clientDirectory, publicBasePath.slice(1));

	try {
		const baseEntries = await readdir(baseDirectory, { withFileTypes: true });

		for (const entry of baseEntries) {
			const destination = path.join(clientDirectory, entry.name);

			await rm(destination, { recursive: true, force: true });
			await rename(path.join(baseDirectory, entry.name), destination);
		}

		await rm(baseDirectory, { recursive: true, force: true });
	} catch (error) {
		if (error?.code !== 'ENOENT') {
			throw error;
		}
	}
}

const files = await filesIn(clientDirectory);
let replacedCount = 0;

for (const file of files) {
	const content = await readFile(file, 'utf8');
	let normalized = content.replace(LOCAL_ORIGIN, publicOrigin);

	if (publicBasePath) {
		normalized = normalized.replace(ROOT_STATIC_PATH, `$1${publicBasePath}/$2`);
	}

	if (normalized !== content) {
		await writeFile(file, normalized);
		replacedCount += 1;
	}
}

console.log(`Static export normalized: ${replacedCount} file(s) use ${publicOrigin}`);
