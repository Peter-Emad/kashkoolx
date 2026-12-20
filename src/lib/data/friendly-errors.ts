/**
 * The reader's version of what went wrong.
 *
 * The parser and the worker describe failures in technical English, which is
 * right for a bug report and wrong for a driver who dropped the wrong file.
 * The common mistakes are recognised here and told back in plain words, in
 * the reader's language, with what to do next.
 */

import { m } from '../i18n/index.svelte';

export interface Friendly {
	message: string;
	hint?: string;
}

/** Columns only one stream carries: one of each shows the stream arrived. */
export const STREAM_MARKERS = {
	operation: 'esp_vehspd',
	power: 'bms_battvolt',
	status: 'ldcu_driverdoorajarst'
} as const;

/** The streams an export is missing, judged by the columns it has. */
export function missingStreams(columns: { has(key: string): boolean }): string[] {
	return Object.entries(STREAM_MARKERS)
		.filter(([, column]) => !columns.has(column))
		.map(([stream]) => stream);
}

export function friendlyError(message: string, hint?: string): Friendly {
	const e = m.loadErrors;
	const named =
		/^Files like "([^"]+)"/.exec(hint ?? '')?.[1] ??
		/^(.+?) has no "timer" column/.exec(message)?.[1];

	if (
		/No XPeng export files found|has no "timer" column|No recognisable XPeng export/.test(message)
	) {
		return { message: named ? e.notExportNamed(named) : e.notExport, hint: e.notExportHint };
	}
	if (/contained no samples|truncated/.test(message)) {
		return { message: e.empty, hint: e.emptyHint };
	}
	if (/different vehicles/.test(message)) {
		return { message: e.twoCars, hint: e.twoCarsHint };
	}
	if (/backup/i.test(message)) {
		return { message: e.backup, hint: e.notExportHint };
	}
	return { message: e.generic, hint: e.genericHint };
}
