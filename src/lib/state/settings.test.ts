/**
 * The Egyptian prices every cost on the dashboard starts from, and how a
 * session, a trip and a distance are costed with them.
 */

import { beforeEach, describe, expect, it } from 'vitest';
import { EGYPT_PRICES, settings } from './settings.svelte';

function reset() {
	settings.priceAc = EGYPT_PRICES.ac;
	settings.priceDc = EGYPT_PRICES.dc;
	settings.fuelPrice95 = EGYPT_PRICES.petrol['95'];
	settings.fuelPrice92 = EGYPT_PRICES.petrol['92'];
	settings.litresPer100km = EGYPT_PRICES.litresPer100km;
	settings.fuelGrade = '95';
}

describe('default prices', () => {
	beforeEach(reset);

	it('start from current Egyptian charging and petrol prices', () => {
		expect(EGYPT_PRICES.ac).toBe(3.97);
		expect(EGYPT_PRICES.dc).toBe(7.67);
		expect(EGYPT_PRICES.petrol['95']).toBe(26.5);
		expect(EGYPT_PRICES.petrol['92']).toBe(24.5);
		expect(settings.fuelGrade).toBe('95');
	});

	it('count in Egyptian pounds, whatever region the browser reports', () => {
		// Node reports en-US here, as many Egyptian browsers do.
		expect(settings.currency).toBe('EGP');
		expect(settings.distanceUnit).toBe('km');
	});
});

describe('costing', () => {
	beforeEach(reset);

	it('prices a session by whether it was AC or DC', () => {
		expect(settings.sessionPrice(false)).toBe(3.97);
		expect(settings.sessionPrice(true)).toBe(7.67);
	});

	it('adds up sessions each at its own price', () => {
		const cost = settings.chargingCost([
			{ kwhDelivered: 10, isDc: false },
			{ kwhDelivered: 20, isDc: true },
			{ kwhDelivered: Number.NaN, isDc: true }
		]);
		expect(cost).toBeCloseTo(10 * 3.97 + 20 * 7.67, 6);
	});

	it('averages the kWh price by how much each kind delivered', () => {
		const blended = settings.blendedPrice([
			{ kwhDelivered: 30, isDc: false },
			{ kwhDelivered: 10, isDc: true }
		]);
		expect(blended).toBeCloseTo((30 * 3.97 + 10 * 7.67) / 40, 6);
	});

	it('falls back to the AC price when nothing was charged', () => {
		expect(settings.blendedPrice([])).toBe(3.97);
	});

	it('follows a price the reader changes', () => {
		settings.priceAc = 2.34;
		expect(settings.chargingCost([{ kwhDelivered: 10, isDc: false }])).toBeCloseTo(23.4, 6);
	});

	it('treats a blank or negative price as free rather than as a negative cost', () => {
		settings.priceDc = Number.NaN;
		expect(settings.sessionPrice(true)).toBe(0);
		settings.priceDc = -1;
		expect(settings.sessionPrice(true)).toBe(0);
	});

	it('compares with the petrol grade chosen', () => {
		expect(settings.petrolCost(100)).toBeCloseTo(8 * 26.5, 6);
		settings.fuelGrade = '92';
		expect(settings.fuelPrice).toBe(24.5);
		expect(settings.petrolCost(100)).toBeCloseTo(8 * 24.5, 6);
	});

	it('writes amounts in pounds', () => {
		expect(settings.formatCurrency(1234)).toMatch(/EGP|E£|ج\.م/);
	});
});
