/**
 * With nothing saved, the logbook still takes notes: they live in memory for
 * as long as the tab is open, and never reach the browser's storage.
 */

import { describe, expect, it, vi } from 'vitest';
import type { Annotation } from '../logbook/types';

const writes = vi.hoisted(() => ({ put: vi.fn(), list: vi.fn() }));

vi.mock('$app/env', () => ({ browser: true }));
vi.mock('svelte-sonner', () => ({ toast: { error: vi.fn() } }));
vi.mock('../api/client', () => ({ api: vi.fn() }));
vi.mock('./account.svelte', () => ({ account: { signedIn: false, onSignedOut: () => {} } }));
vi.mock('./dataset.svelte', () => ({ data: { derived: null } }));
vi.mock('../history/db', () => ({
	storageAvailable: () => false,
	listAnnotations: writes.list,
	putAnnotations: writes.put
}));

const { logbook } = await import('./logbook.svelte');

const VIN = 'L1NTEST00000000001';
function note(startTime: number, origin: string): Annotation {
	return {
		vin: VIN,
		startTime,
		odoStart: 100,
		origin,
		destination: 'Home',
		purpose: 'private',
		comment: '',
		updatedAt: 0,
		deletedAt: null
	};
}

describe('the logbook without storage', () => {
	it('opens, takes notes and keeps them in memory', async () => {
		await logbook.open(VIN);
		expect(logbook.loaded).toBe(true);

		await logbook.save(note(1_800_000_000, 'Office'));
		await logbook.saveMany([note(1_800_003_600, 'Gym'), note(1_800_007_200, 'Club')]);

		const origins = logbook.entries.map((entry) => entry.origin).sort();
		expect(origins).toEqual(['Club', 'Gym', 'Office']);
		expect(writes.put).not.toHaveBeenCalled();
		expect(writes.list).not.toHaveBeenCalled();
	});

	it('starts empty for another car', async () => {
		await logbook.open('L1NTEST00000000002');
		expect(logbook.entries).toEqual([]);
	});
});
