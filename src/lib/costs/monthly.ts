/**
 * What each month cost: charging split into AC and DC at the reader's prices,
 * set against a petrol car on the same distance. Pure, so it is testable apart
 * from the settings it is usually given.
 */

export interface Prices {
	/** Per kWh on an AC charger. */
	ac: number;
	/** Per kWh on a DC charger. */
	dc: number;
	/** Per litre of the chosen petrol. */
	fuel: number;
	/** What the comparable petrol car uses, L/100 km. */
	litresPer100km: number;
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
	petrol: number;
	/** Petrol minus charging: negative when charging cost more. */
	saved: number;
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
			const petrol = petrolCost(month.km, prices);
			return { key, ...month, ac, dc, total: ac + dc, petrol, saved: petrol - ac - dc };
		});
}

/** What a petrol car would have spent on fuel for this distance. */
export function petrolCost(km: number, prices: Pick<Prices, 'fuel' | 'litresPer100km'>): number {
	if (!Number.isFinite(km) || km <= 0) return 0;
	return (km / 100) * finite(prices.litresPer100km) * finite(prices.fuel);
}
