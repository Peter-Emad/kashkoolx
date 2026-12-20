/**
 * What each month cost: charging split into AC and DC at the reader's prices.
 * Pure, so it is testable apart from the settings it is usually given.
 */

export interface Prices {
	/** Per kWh on an AC charger. */
	ac: number;
	/** Per kWh on a DC charger. */
	dc: number;
}

export interface MonthCost {
	/** `YYYY-MM`, in the reader's time zone. */
	key: string;
	km: number;
	acKwh: number;
	dcKwh: number;
	ac: number;
	dc: number;
	total: number;
}

interface TripLike {
	startTime: number;
	distanceKm: number;
}

interface SessionLike {
	startTime: number;
	kwhDelivered: number;
	isDc: boolean;
}

const finite = (value: number) => (Number.isFinite(value) && value > 0 ? value : 0);

/** Newest month first. A month counts by when each trip or charge started. */
export function monthlyCosts(
	trips: readonly TripLike[],
	sessions: readonly SessionLike[],
	timeZone: string,
	prices: Prices
): MonthCost[] {
	const format = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit' });
	const monthOf = (epochSeconds: number) =>
		format.format(new Date(epochSeconds * 1000)).slice(0, 7);

	const byKey = new Map<string, { km: number; acKwh: number; dcKwh: number }>();
	const get = (key: string) => {
		let month = byKey.get(key);
		if (!month) byKey.set(key, (month = { km: 0, acKwh: 0, dcKwh: 0 }));
		return month;
	};
	for (const trip of trips) {
		if (Number.isFinite(trip.distanceKm)) get(monthOf(trip.startTime)).km += trip.distanceKm;
	}
	for (const session of sessions) {
		if (!Number.isFinite(session.kwhDelivered)) continue;
		const month = get(monthOf(session.startTime));
		if (session.isDc) month.dcKwh += session.kwhDelivered;
		else month.acKwh += session.kwhDelivered;
	}

	return [...byKey.entries()]
		.sort(([a], [b]) => b.localeCompare(a))
		.map(([key, month]) => {
			const ac = month.acKwh * finite(prices.ac);
			const dc = month.dcKwh * finite(prices.dc);
			return { key, ...month, ac, dc, total: ac + dc };
		});
}
