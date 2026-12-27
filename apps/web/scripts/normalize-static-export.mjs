import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appDirectory = path.dirname(fileURLToPath(import.meta.url));
const clientDirectory = path.resolve(appDirectory, '../../../dist/apps/web/client');
const publicOrigin = (process.env.PUBLIC_SITE_ORIGIN || 'https://www.bfc-securite-privee.fr').trim().replace(/\/$/, '');

try {
	new URL(publicOrigin);
} catch {
	throw new Error(`PUBLIC_SITE_ORIGIN doit être une URL valide : ${publicOrigin}`);
}

const INCLUDED_EXTENSIONS = new Set(['.data', '.html', '.txt', '.xml']);
const LOCAL_ORIGIN = /https?:\/\/localhost:\d+/g;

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

const files = await filesIn(clientDirectory);
let replacedCount = 0;

for (const file of files) {
	const content = await readFile(file, 'utf8');
	const normalized = content.replace(LOCAL_ORIGIN, publicOrigin);

	if (normalized !== content) {
		await writeFile(file, normalized);
		replacedCount += 1;
	}
}

console.log(`Static export normalized: ${replacedCount} file(s) use ${publicOrigin}`);
