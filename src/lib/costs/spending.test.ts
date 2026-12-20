import { describe, expect, it } from 'vitest';
import { spending } from './spending';

const PRICES = { ac: 3.97, dc: 7.67, fuel: 26.5, litresPer100km: 8 };
const sessions = [
	{ startTime: 100, kwhDelivered: 30, isDc: false },
	{ startTime: 200, kwhDelivered: 20, isDc: true },
	{ startTime: 300, kwhDelivered: 10, isDc: false }
];

describe('spending over a period', () => {
	const s = spending(sessions, 400, 10, PRICES);

	it('adds up AC and DC at their own prices', () => {
		expect(s.ac).toBeCloseTo(40 * 3.97, 6);
		expect(s.dc).toBeCloseTo(20 * 7.67, 6);
		expect(s.total).toBeCloseTo(40 * 3.97 + 20 * 7.67, 6);
		expect(s.acKwh).toBe(40);
		expect(s.dcKwh).toBe(20);
	});

	it('works out the share on DC, per day and per km', () => {
		expect(s.dcShare).toBeCloseTo(s.dc / s.total, 6);
		expect(s.perDay).toBeCloseTo(s.total / 10, 6);
		expect(s.perKm).toBeCloseTo(s.total / 400, 6);
	});

	it('finds the costliest single charge', () => {
		expect(s.priciest).toEqual({ startTime: 200, cost: 20 * 7.67, isDc: true });
	});

	it('compares with petrol on the same distance', () => {
		expect(s.petrol).toBeCloseTo(4 * 8 * 26.5, 6);
		expect(s.saved).toBeCloseTo(s.petrol - s.total, 6);
	});

	it('stays sensible for a period with no driving or charging', () => {
		const empty = spending([], 0, 0, PRICES);
		expect(empty.total).toBe(0);
		expect(empty.priciest).toBeNull();
		expect(Number.isNaN(empty.perKm)).toBe(true);
		expect(Number.isNaN(empty.perDay)).toBe(true);
	});
});
