/**
 * Internal links go through `withBase` and checks against the address through
 * `unbase`. Tests run with no base path, as development does; the rules that
 * matter at any base are checked here.
 */

import { describe, expect, it } from 'vitest';
import { BASE, unbase, withBase } from './paths';

describe('base path helpers', () => {
	it('runs at the root in development and tests', () => {
		expect(BASE).toBe('');
	});

	it('leaves anything that is not a site path alone', () => {
		expect(withBase('https://github.com/Peter-Emad/kashkoolx')).toBe(
			'https://github.com/Peter-Emad/kashkoolx'
		);
		expect(withBase('//cdn.example.com/x.js')).toBe('//cdn.example.com/x.js');
		expect(withBase('mailto:someone@example.com')).toBe('mailto:someone@example.com');
		expect(withBase(null)).toBeNull();
		expect(withBase(undefined)).toBeUndefined();
	});

	it('prefixes site paths once, and only once', () => {
		const link = withBase('/dash/trips?trip=1');
		expect(link).toBe(`${BASE}/dash/trips?trip=1`);
		expect(withBase(link)).toBe(link);
	});

	it('takes the base off the current address, and nothing else', () => {
		expect(unbase(`${BASE}/dash/overview`)).toBe('/dash/overview');
		expect(unbase('/ar/faq')).toBe('/ar/faq');
	});
});
