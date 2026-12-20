import { describe, expect, it } from 'vitest';
import { monthlyCosts, petrolCost } from './monthly';

const CAIRO = 'Africa/Cairo';
const PRICES = { ac: 3.97, dc: 7.67, fuel: 26.5, litresPer100km: 8 };
/** Noon on a Cairo date, as epoch seconds. */
const at = (date: string) => Date.parse(`${date}T10:00:00Z`) / 1000;

describe('petrol comparison', () => {
	it('costs a distance at the litres and price given', () => {
		// 250 km at 8 L/100 km is 20 litres; at EGP 26.50 that is EGP 530.
		expect(petrolCost(250, PRICES)).toBeCloseTo(530, 6);
		expect(petrolCost(250, { ...PRICES, fuel: 24.5 })).toBeCloseTo(490, 6);
	});

	it('is nothing for no distance, or for nonsense', () => {
		expect(petrolCost(0, PRICES)).toBe(0);
		expect(petrolCost(-5, PRICES)).toBe(0);
		expect(petrolCost(Number.NaN, PRICES)).toBe(0);
		expect(petrolCost(100, { fuel: Number.NaN, litresPer100km: 8 })).toBe(0);
	});
});

describe('monthly costs', () => {
	const trips = [
		{ startTime: at('2026-11-03'), distanceKm: 100 },
		{ startTime: at('2026-11-20'), distanceKm: 150 },
		{ startTime: at('2026-12-02'), distanceKm: 40 }
	];
	const sessions = [
		{ startTime: at('2026-11-04'), kwhDelivered: 20, isDc: false },
		{ startTime: at('2026-11-21'), kwhDelivered: 30, isDc: true },
		{ startTime: at('2026-12-03'), kwhDelivered: 8, isDc: false }
	];

	it('splits charging into AC and DC at their own prices, newest month first', () => {
		const [december, november] = monthlyCosts(trips, sessions, CAIRO, PRICES);
		expect(december.key).toBe('2026-12');
		expect(november.key).toBe('2026-11');
		expect(november.km).toBe(250);
		expect(november.acKwh).toBe(20);
		expect(november.dcKwh).toBe(30);
		expect(november.ac).toBeCloseTo(20 * 3.97, 6);
		expect(november.dc).toBeCloseTo(30 * 7.67, 6);
		expect(november.total).toBeCloseTo(20 * 3.97 + 30 * 7.67, 6);
	});

	it('sets charging against petrol for the same distance', () => {
		const [, november] = monthlyCosts(trips, sessions, CAIRO, PRICES);
		expect(november.petrol).toBeCloseTo(530, 6);
		expect(november.saved).toBeCloseTo(530 - (20 * 3.97 + 30 * 7.67), 6);
	});

	it('shows a loss as a negative saving when charging cost more', () => {
		const [month] = monthlyCosts(
			[{ startTime: at('2026-11-03'), distanceKm: 10 }],
			[{ startTime: at('2026-11-03'), kwhDelivered: 50, isDc: true }],
			CAIRO,
			PRICES
		);
		expect(month.saved).toBeLessThan(0);
	});

	it('puts a trip in the month it started in the reader’s own time zone', () => {
		// 23:30 UTC on 30 November is already 1 December in Cairo.
		const lateNight = Date.parse('2026-11-30T23:30:00Z') / 1000;
		const [month] = monthlyCosts([{ startTime: lateNight, distanceKm: 5 }], [], CAIRO, PRICES);
		expect(month.key).toBe('2026-12');
		const [utc] = monthlyCosts([{ startTime: lateNight, distanceKm: 5 }], [], 'UTC', PRICES);
		expect(utc.key).toBe('2026-11');
	});

	it('skips readings that are missing', () => {
		const [month] = monthlyCosts(
			[{ startTime: at('2026-11-03'), distanceKm: Number.NaN }],
			[{ startTime: at('2026-11-03'), kwhDelivered: Number.NaN, isDc: false }],
			CAIRO,
			PRICES
		);
		// Nothing usable that month, so there is no month to show.
		expect(month).toBeUndefined();
	});
});
