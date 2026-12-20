/**
 * Everything the pages need to describe themselves to crawlers and to the
 * cards that link previews build.
 *
 * The public origin cannot be known at build time — the same bundle deploys to
 * a workers.dev subdomain or a custom domain — so it comes from
 * `PUBLIC_SITE_URL` when the build sets it. Without it the tags that require an
 * absolute URL are simply left out, and the social image is referenced by path,
 * which every major scraper resolves against the page it found it on.
 *
 * Both public variables are read twice: once by the prerender, which bakes
 * them into the HTML, and once by the client on start, which fetches them from
 * the Worker's `vars`. The two must agree, or hydration quietly undoes what the
 * prerender wrote — so `.env.production` and `wrangler.jsonc` carry the same
 * values.
 */

export const SITE_NAME = 'KashkoolX';

export const SITE_DESCRIPTION =
	'LogbooX turns your XPeng EU Data Act export into trips, charging sessions, battery health and driving style. Read in your browser — nothing is uploaded.';

/** When the guides were last checked against the export and the law. */
export const GUIDES_UPDATED = '2026-10-15';

export const OG_IMAGE = '/og.png';

/** The card WhatsApp and others show for the Arabic pages. */
export const OG_IMAGE_AR = '/og-ar.jpg';

export const OG_IMAGE_ALT_AR =
	'KashkoolX: اعرف عربيتك XPeng بتسجّل إيه — المشاوير، تكلفة الشحن بالجنيه، والبطارية، كله جوه متصفحك.';

export const OG_IMAGE_ALT =
	'LogbooX: read the month your car quietly recorded, with a speed trace across the foot of the card.';

export const AUTHOR = 'Peter-Emad';
export const AUTHOR_URL = 'https://github.com/Peter-Emad';

/** The project this one is built on, credited wherever the author is. */
export const UPSTREAM_NAME = 'LogbooX';
export const UPSTREAM_URL = 'https://github.com/schliflo/logboox';
export const REPO_URL = 'https://github.com/Peter-Emad/kashkoolx';

/** Configured public origin, without a trailing slash, or an empty string. */
export const SITE_URL = 'https://peter-emad.github.io/kashkoolx';

/**
 * Where the app now lives, when this deployment is a superseded one. Set only
 * on the legacy Worker, where it turns on the notice that points readers — and
 * the exports they keep here — at the new address. Empty everywhere else.
 */
export const MOVED_TO: string = '';

/** Absolute URL for a path, or null when the origin was never configured. */
export function absolute(path: string): string | null {
	if (!SITE_URL) return null;
	return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** What the site is, after its name, on the landing page's title. */
export const SITE_TAGLINE = 'XPeng data export viewer: trips, charging & logbook';

/** Page title, suffixed with the site name unless it already is the name. */
export function pageTitle(title?: string, tagline = SITE_TAGLINE): string {
	if (!title || title === SITE_NAME) return `${SITE_NAME} — ${tagline}`;
	return `${title} · ${SITE_NAME}`;
}
