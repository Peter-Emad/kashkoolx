/**
 * The first-visit choices and prices are remembered between visits, as
 * settings only, and a damaged or hostile entry cannot set nonsense prices.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';

const store = new Map<string, string>();
vi.stubGlobal('localStorage', {
	getItem: (key: string) => store.get(key) ?? null,
	setItem: (key: string, value: string) => void store.set(key, value),
	removeItem: (key: string) => void store.delete(key)
});

const { EGYPT_PRICES, restorePrefs, settings, storePrefs } = await import('./settings.svelte');

function reset() {
	store.clear();
	settings.onboarded = false;
	settings.vehicleType = 'ev';
	settings.priceAc = EGYPT_PRICES.ac;
	settings.priceDc = EGYPT_PRICES.dc;
}

describe('remembered preferences', () => {
	beforeEach(reset);

	it('shows the welcome until it has been through once', () => {
		restorePrefs();
		expect(settings.onboarded).toBe(false);
		settings.onboarded = true;
		storePrefs();
		settings.onboarded = false;
		restorePrefs();
		expect(settings.onboarded).toBe(true);
	});

	it('brings back the prices chosen', () => {
		store.set('kashkoolx:prefs', JSON.stringify({ onboarded: true, priceAc: 2.34, priceDc: 6.5 }));
		restorePrefs();
		expect(settings.priceAc).toBe(2.34);
		expect(settings.priceDc).toBe(6.5);
	});

	it('remembers whether the car has a range extender', () => {
		restorePrefs();
		expect(settings.vehicleType).toBe('ev');
		settings.vehicleType = 'reev';
		storePrefs();
		settings.vehicleType = 'ev';
		restorePrefs();
		expect(settings.vehicleType).toBe('reev');
	});

	it('ignores damaged or out-of-range entries', () => {
		store.set(
			'kashkoolx:prefs',
			JSON.stringify({ vehicleType: 'tank', priceAc: -3, priceDc: 'free' })
		);
		restorePrefs();
		expect(settings.vehicleType).toBe('ev');
		expect(settings.priceAc).toBe(EGYPT_PRICES.ac);
		expect(settings.priceDc).toBe(EGYPT_PRICES.dc);

		store.set('kashkoolx:prefs', '{not json');
		expect(() => restorePrefs()).not.toThrow();
	});

	it('stores settings only, nothing about a car', () => {
		storePrefs();
		const saved = JSON.parse(store.get('kashkoolx:prefs')!);
		expect(Object.keys(saved).sort()).toEqual(
			['onboarded', 'priceAc', 'priceDc', 'vehicleType'].sort()
		);
	});
});
