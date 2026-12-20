import { afterEach, describe, expect, it } from 'vitest';
import { friendlyError, missingStreams } from './friendly-errors';
import { setLocale } from '../i18n/index.svelte';

describe('what a reader is told when a file will not open', () => {
	afterEach(() => setLocale('en'));

	it('names a file that is not part of an export, and says to drop the ZIP as downloaded', () => {
		const told = friendlyError(
			'No XPeng export files found.',
			'Files like "invoice.pdf" do not match the export naming scheme.'
		);
		expect(told.message).toContain('invoice.pdf');
		expect(told.hint).toMatch(/ZIP exactly as it downloaded/);
	});

	it('recognises a CSV that is not from XPeng', () => {
		const told = friendlyError('bank.csv has no "timer" column — is this an XPeng export?');
		expect(told.message).toContain('bank.csv');
	});

	it('says an empty or cut-off file should be downloaded again', () => {
		expect(friendlyError('The files were readable but contained no samples.').hint).toMatch(
			/Download the ZIP again/
		);
	});

	it('explains two cars dropped together', () => {
		expect(
			friendlyError('These exports come from different vehicles and cannot be combined.').message
		).toMatch(/two different cars/);
	});

	it('falls back to plain advice, never the technical message', () => {
		const told = friendlyError('RangeError: offset is out of bounds');
		expect(told.message).not.toMatch(/RangeError/);
		expect(told.hint).toMatch(/xpeng\.com\/data-act/);
	});

	it('speaks Egyptian Arabic when the reader does', () => {
		setLocale('ar');
		expect(friendlyError('No XPeng export files found.').message).toMatch(/[\u0600-\u06FF]/);
	});
});

describe('a partial export', () => {
	it('is spotted by the streams whose columns are missing', () => {
		const all = new Set(['esp_vehspd', 'bms_battvolt', 'ldcu_driverdoorajarst']);
		expect(missingStreams(all)).toEqual([]);
		expect(missingStreams(new Set(['esp_vehspd']))).toEqual(['power', 'status']);
	});
});
