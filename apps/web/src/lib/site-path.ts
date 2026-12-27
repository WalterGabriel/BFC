const normalizeBasePath = (value: string | undefined): string => {
	const trimmed = value?.trim() ?? '';

	if (!trimmed || trimmed === '/') {
		return '';
	}

	return `/${trimmed.replace(/^\/+/u, '').replace(/\/+$/u, '')}`;
};

export const PUBLIC_BASE_PATH = normalizeBasePath(import.meta.env.PUBLIC_BASE_PATH);

export const sitePath = (path: string): string => {
	if (path.startsWith('#') || /^[a-z][a-z\d+.-]*:/iu.test(path) || path.startsWith('//')) {
		return path;
	}

	const normalizedPath = path.startsWith('/') ? path : `/${path}`;

	return `${PUBLIC_BASE_PATH}${normalizedPath}`;
};
