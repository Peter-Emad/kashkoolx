/**
 * Runs only while the pages are prerendered: every page is static on GitHub
 * Pages. It fills in the page's language and writing direction, which
 * `app.html` leaves as `%lang%` and `%dir%`, from the page's address.
 */

import type { Handle } from '@sveltejs/kit/hooks';
import { pathLocale } from '#lib/i18n/paths.js';
import { unbase } from '#lib/paths.js';

export const handle: Handle = ({ event, resolve }) => {
	const lang = pathLocale(unbase(event.url.pathname));
	const dir = lang === 'ar' ? 'rtl' : 'ltr';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang).replace('%dir%', dir)
	});
};
