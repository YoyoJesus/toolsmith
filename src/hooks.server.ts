import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	const contentType = response.headers.get('content-type') ?? '';

	// Prevent stale HTML from referencing old hashed _app assets after deploys.
	if (contentType.includes('text/html')) {
		response.headers.set('cache-control', 'no-store, max-age=0');
	}

	return response;
};
