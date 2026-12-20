// A real (fake) IndexedDB is present, so this proves the app declines it on
// purpose rather than because the browser had none.
import 'fake-indexeddb/auto';

import { describe, expect, it } from 'vitest';
import { storageAvailable } from './db';
import { KEEP_EXPORTS } from '../features';

describe('nothing is saved', () => {
	it('never keeps exports or notes in the browser', () => {
		expect(KEEP_EXPORTS).toBe(false);
		expect(globalThis.indexedDB).toBeDefined();
		expect(storageAvailable()).toBe(false);
	});
});
