/**
 * On GitHub Pages the site lives under /kashkoolx, so a link written as a bare
 * `/dash/...` leads off the site. Every internal link and navigation has to go
 * through `withBase`. This reads the components themselves and fails on any
 * that do not.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const SRC = fileURLToPath(new URL('..', import.meta.url));

function svelteFiles(dir: string): string[] {
	return readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return svelteFiles(path);
		return name.endsWith('.svelte') ? [path] : [];
	});
}

/** Components for features KashkoolX switches off; they never render. */
const UNUSED = ['BoardPlaces.svelte', 'BoardBanner.svelte'];
/** Links that are allowed to skip the helper, because they leave the site. */
const EXTERNAL = /href=\{(REPO_URL|UPSTREAM_URL|CONTACT)\}/;

const files = svelteFiles(SRC).filter((path) => !UNUSED.some((name) => path.endsWith(name)));

describe('internal links keep the base path', () => {
	it('finds the components to check', () => {
		expect(files.length).toBeGreaterThan(50);
	});

	it('writes no bare site paths', () => {
		const offenders = files.flatMap((path) =>
			[...readFileSync(path, 'utf8').matchAll(/href="\/[^"]*"/g)].map(
				(match) => `${relative(SRC, path)}: ${match[0]}`
			)
		);
		expect(offenders).toEqual([]);
	});

	it('passes every href expression through withBase', () => {
		const offenders = files.flatMap((path) => {
			const text = readFileSync(path, 'utf8');
			const found = [
				...[...text.matchAll(/\{href\}/g)].map((match) => match[0]),
				...[...text.matchAll(/href=\{(?!withBase\()[^}]*\}/g)]
					.map((match) => match[0])
					.filter((attr) => !EXTERNAL.test(attr))
			];
			return found.map((attr) => `${relative(SRC, path)}: ${attr}`);
		});
		expect(offenders).toEqual([]);
	});

	it('navigates only through withBase', () => {
		const offenders = files.flatMap((path) =>
			[...readFileSync(path, 'utf8').matchAll(/goto\((?!withBase\(|url,)/g)].map(() =>
				relative(SRC, path)
			)
		);
		expect(offenders).toEqual([]);
	});
});
