import { describe, expect, it } from 'vitest';
import { isLocalizedRoute, localeEntries, localizedPath, matchLocale, pathLocale } from './paths';
import { params } from '../../params';

describe('localizedPath', () => {
	it('prefixes the public pages for Arabic', () => {
		expect(localizedPath('/', 'ar')).toBe('/ar');
		expect(localizedPath('/features', 'ar')).toBe('/ar/features');
		expect(localizedPath('/faq', 'ar')).toBe('/ar/faq');
		expect(localizedPath('/guides', 'ar')).toBe('/ar/guides');
		expect(localizedPath('/guides/request-xpeng-data', 'ar')).toBe('/ar/guides/request-xpeng-data');
	});

	it('leaves English paths as they are', () => {
		expect(localizedPath('/', 'en')).toBe('/');
		expect(localizedPath('/guides/request-xpeng-data', 'en')).toBe('/guides/request-xpeng-data');
	});

	it('turns a Arabic path back into English, and is idempotent', () => {
		expect(localizedPath('/ar', 'en')).toBe('/');
		expect(localizedPath('/ar/faq', 'en')).toBe('/faq');
		expect(localizedPath('/ar/faq', 'ar')).toBe('/ar/faq');
		expect(localizedPath('/ar', 'ar')).toBe('/ar');
	});

	it('keeps a query and a fragment', () => {
		expect(localizedPath('/faq#faq-2', 'ar')).toBe('/ar/faq#faq-2');
		expect(localizedPath('/?demo=1', 'ar')).toBe('/ar?demo=1');
		expect(localizedPath('/ar/guides?x=1#questions', 'en')).toBe('/guides?x=1#questions');
		expect(localizedPath('/ar#top', 'en')).toBe('/#top');
	});

	it('leaves pages without a Arabic version alone', () => {
		for (const path of ['/leaderboard', '/legal/privacy', '/dash/overview', '/s/abc', '/account']) {
			expect(localizedPath(path, 'ar')).toBe(path);
		}
		expect(localizedPath('/guides/a/b', 'ar')).toBe('/guides/a/b');
		expect(localizedPath('/features-old', 'ar')).toBe('/features-old');
		expect(localizedPath('/arx', 'en')).toBe('/arx');
	});

	it('leaves anything that is not a site path alone', () => {
		expect(localizedPath('https://www.xpeng.com/data-act', 'ar')).toBe(
			'https://www.xpeng.com/data-act'
		);
		expect(localizedPath('//example.com/faq', 'ar')).toBe('//example.com/faq');
		expect(localizedPath('#questions', 'ar')).toBe('#questions');
		expect(localizedPath('mailto:info@logboox.app', 'ar')).toBe('mailto:info@logboox.app');
	});
});

describe('pathLocale', () => {
	it('reads the language from the prefix', () => {
		expect(pathLocale('/ar')).toBe('ar');
		expect(pathLocale('/ar/guides/request-xpeng-data')).toBe('ar');
		expect(pathLocale('/')).toBe('en');
		expect(pathLocale('/dash/overview')).toBe('en');
		expect(pathLocale('/arx')).toBe('en');
	});
});

describe('isLocalizedRoute', () => {
	it('knows the public pages by their route', () => {
		expect(isLocalizedRoute('/[[lang=locale]]')).toBe(true);
		expect(isLocalizedRoute('/[[lang=locale]]/(site)/guides/[slug]')).toBe(true);
		expect(isLocalizedRoute('/leaderboard/[period]')).toBe(false);
		expect(isLocalizedRoute(null)).toBe(false);
		expect(isLocalizedRoute(undefined)).toBe(false);
	});
});

describe('locale param', () => {
	it('matches only a language with addresses of its own', () => {
		expect(matchLocale('ar')).toBe('ar');
		expect(matchLocale('en')).toBeUndefined();
		expect(matchLocale('dash')).toBeUndefined();
		expect(matchLocale('DE')).toBeUndefined();
		expect(matchLocale('')).toBeUndefined();
	});

	it('is the matcher the routes use', () => {
		const validate = (value: string) => params.locale['~standard'].validate(value);
		expect(validate('ar')).toEqual({ value: 'ar' });
		expect(validate('features')).toHaveProperty('issues');
	});

	it('prerenders every language', () => {
		expect(localeEntries()).toEqual([{}, { lang: 'ar' }]);
	});
});
