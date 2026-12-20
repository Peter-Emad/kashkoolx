/**
 * What a stretch of driving cost: the figures the spending cards show. Pure,
 * so they are testable apart from the settings that usually supply prices.
 */

import type { Prices } from './monthly';
import { petrolCost } from './monthly';

interface SessionLike {
	startTime: number;
	kwhDelivered: number;
	isDc: boolean;
}

export interface Spending {
	total: number;
	ac: number;
	dc: number;
	acKwh: number;
	dcKwh: number;
	/** Share of the money that went on DC, 0–1; NaN when nothing was spent. */
	dcShare: number;
	perDay: number;
	/** Per km driven; NaN when the car did not move. */
	perKm: number;
	sessions: number;
	/** The single costliest session, or null when there were none. */
	priciest: { startTime: number; cost: number; isDc: boolean } | null;
	/** What a petrol car would have spent on the same distance, and the difference. */
	petrol: number;
	saved: number;
}

export function spending(
	sessions: readonly SessionLike[],
	km: number,
	days: number,
	prices: Prices
): Spending {
	let ac = 0;
	let dc = 0;
	let acKwh = 0;
	let dcKwh = 0;
	let priciest: Spending['priciest'] = null;
	for (const session of sessions) {
		if (!Number.isFinite(session.kwhDelivered)) continue;
		const price = session.isDc ? prices.dc : prices.ac;
		const cost = session.kwhDelivered * (Number.isFinite(price) && price > 0 ? price : 0);
		if (session.isDc) {
			dc += cost;
			dcKwh += session.kwhDelivered;
		} else {
			ac += cost;
			acKwh += session.kwhDelivered;
		}
		if (!priciest || cost > priciest.cost) {
			priciest = { startTime: session.startTime, cost, isDc: session.isDc };
		}
	}
	const total = ac + dc;
	const petrol = petrolCost(km, prices);
	return {
		total,
		ac,
		dc,
		acKwh,
		dcKwh,
		dcShare: total > 0 ? dc / total : Number.NaN,
		perDay: days > 0 ? total / days : Number.NaN,
		perKm: km > 0 ? total / km : Number.NaN,
		sessions: sessions.length,
		priciest,
		petrol,
		saved: petrol - total
	};
}
