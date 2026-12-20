/**
 * The site lives under a base path on GitHub Pages (`/kashkoolx`), and at the
 * root in development. Every internal link and every check against the
 * current address goes through these two, so the rest of the app can keep
 * writing paths as if the site were at the root.
 */

import { resolve } from '$app/paths';

/** The base path without a trailing slash: `''` or `/kashkoolx`. */
export const BASE = (resolve as (path: string) => string)('/').replace(/\/+$/, '');

/** An internal path with the base in front. Anything else comes back unchanged. */
export function withBase<T extends string | null | undefined>(path: T): T {
	if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) return path;
	if (BASE && (path === BASE || path.startsWith(`${BASE}/`))) return path;
	return `${BASE}${path}` as T;
}

/** The current pathname as the app writes it, with the base taken off. */
export function unbase(pathname: string): string {
	if (!BASE) return pathname;
	if (pathname === BASE) return '/';
	return pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length) : pathname;
}
