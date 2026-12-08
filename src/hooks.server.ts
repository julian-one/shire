import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import UserController from '#lib/controllers/user.js';

export const handle: Handle = async ({ event, resolve }) => {
	const session = event.cookies.get('session');
	if (session) {
		const users = new UserController();
		try {
			event.locals.user = await users.me(session);
		} catch {
			event.cookies.delete('session', { path: '/' });
		}
	}

	const routeId = event.route.id ?? '';
	const authenticated = routeId.startsWith('/(authenticated)');
	if (authenticated && !event.locals.user) {
		redirect(303, '/login');
	}

	const unauthenticated = routeId.startsWith('/(unauthenticated)');
	if (unauthenticated && event.locals.user) {
		redirect(303, '/home');
	}

	return resolve(event);
};
