import { rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.resolve(appDirectory, '../../../dist/apps/web');

// React Router does not always remove files from a previous build. Clearing
// only its generated client/server directories prevents stale canonicals or
// asset paths from leaking between an OVH build and a GitHub Pages build.
await Promise.all([
	rm(path.join(outputDirectory, 'client'), { recursive: true, force: true }),
	rm(path.join(outputDirectory, 'server'), { recursive: true, force: true }),
]);

console.log('Static export build directories cleaned.');
