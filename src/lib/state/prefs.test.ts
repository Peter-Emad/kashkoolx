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
	settings.fuelGrade = '95';
	settings.priceAc = EGYPT_PRICES.ac;
	settings.priceDc = EGYPT_PRICES.dc;
	settings.fuelPrice95 = EGYPT_PRICES.petrol['95'];
	settings.fuelPrice92 = EGYPT_PRICES.petrol['92'];
	settings.litresPer100km = EGYPT_PRICES.litresPer100km;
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

	it('brings back the petrol grade and prices chosen', () => {
		settings.fuelGrade = '92';
		settings.priceAc = 2.34;
		settings.priceDc = 6.5;
		storePrefs();
		reset();
		store.set(
			'kashkoolx:prefs',
			JSON.stringify({ onboarded: true, fuelGrade: '92', priceAc: 2.34, priceDc: 6.5 })
		);
		restorePrefs();
		expect(settings.fuelGrade).toBe('92');
		expect(settings.priceAc).toBe(2.34);
		expect(settings.priceDc).toBe(6.5);
		// Untouched fields keep the defaults.
		expect(settings.fuelPrice95).toBe(EGYPT_PRICES.petrol['95']);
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
			JSON.stringify({ fuelGrade: '100', priceAc: -3, priceDc: 'free', litresPer100km: null })
		);
		restorePrefs();
		expect(settings.fuelGrade).toBe('95');
		expect(settings.priceAc).toBe(EGYPT_PRICES.ac);
		expect(settings.priceDc).toBe(EGYPT_PRICES.dc);
		expect(settings.litresPer100km).toBe(EGYPT_PRICES.litresPer100km);

		store.set('kashkoolx:prefs', '{not json');
		expect(() => restorePrefs()).not.toThrow();
	});

	it('stores settings only, nothing about a car', () => {
		storePrefs();
		const saved = JSON.parse(store.get('kashkoolx:prefs')!);
		expect(Object.keys(saved).sort()).toEqual(
			[
				'fuelGrade',
				'fuelPrice92',
				'fuelPrice95',
				'litresPer100km',
				'onboarded',
				'priceAc',
				'priceDc',
				'vehicleType'
			].sort()
		);
	});
});
