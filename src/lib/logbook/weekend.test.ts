import { describe, expect, it } from 'vitest';
import { isWeekend } from './suggest';

const CAIRO = 'Africa/Cairo';
/** Noon UTC on a date: 14:00 in Cairo, the same day. */
const noon = (date: string) => Date.parse(`${date}T12:00:00Z`) / 1000;

describe('the Egyptian weekend', () => {
	it('is Friday and Saturday', () => {
		expect(isWeekend(noon('2026-12-18'), CAIRO)).toBe(true); // Friday
		expect(isWeekend(noon('2026-12-19'), CAIRO)).toBe(true); // Saturday
	});

	it('is not Sunday through Thursday', () => {
		for (const date of ['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24']) {
			expect(isWeekend(noon(date), CAIRO)).toBe(false);
		}
	});

	it('goes by the day in Cairo, not in UTC', () => {
		// 22:30 UTC on Thursday is already Friday in Cairo.
		expect(isWeekend(Date.parse('2026-12-17T22:30:00Z') / 1000, CAIRO)).toBe(true);
	});
});
