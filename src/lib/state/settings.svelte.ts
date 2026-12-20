/**
 * Viewing preferences.
 *
 * Held in memory only: these reset with the tab, unlike the exports themselves,
 * which are kept. The timezone defaults to the browser's, which is what makes
 * "your day" mean the driver's day rather than the warehouse partition the
 * export was cut on.
 */

import { intlLocale } from '../i18n/index.svelte';
import type { DistanceUnit } from '../export/columns';
import { petrolCost } from '../costs/monthly';

/** Where the currency isn't the Egyptian pound, by region; anywhere else is EGP. */
const REGION_CURRENCY: Record<string, string> = {
	EG: 'EGP',
	GB: 'GBP',
	CH: 'CHF',
	LI: 'CHF',
	NO: 'NOK',
	SE: 'SEK',
	DK: 'DKK',
	IS: 'ISK',
	PL: 'PLN',
	CZ: 'CZK',
	HU: 'HUF',
	RO: 'RON',
	TR: 'TRY',
	IL: 'ILS',
	AE: 'AED',
	SA: 'SAR',
	QA: 'QAR',
	US: 'USD',
	CA: 'CAD',
	MX: 'MXN',
	AU: 'AUD',
	NZ: 'NZD',
	SG: 'SGD',
	HK: 'HKD',
	CN: 'CNY',
	JP: 'JPY',
	KR: 'KRW',
	TH: 'THB',
	MY: 'MYR',
	ID: 'IDR',
	ZA: 'ZAR'
};

export const CURRENCIES = [...new Set(['EGP', 'EUR', ...Object.values(REGION_CURRENCY)])].sort();

/**
 * Egyptian prices the cost estimates start from. Every one of them can be
 * changed on the Data page; these are only the defaults.
 *
 * Charging: Infinity EV's public network, from 5 April 2026 (EGP per kWh).
 * Petrol: the fuel pricing committee's rates from 10 December 2026 (EGP per
 * litre). The consumption is an assumption for a comparable petrol car.
 */
export const EGYPT_PRICES = {
	ac: 3.97,
	dc: 7.67,
	petrol: { '95': 26.5, '92': 24.5 },
	litresPer100km: 8
} as const;

export const PRICES_AS_OF = { charging: '2026-04-05', petrol: '2026-12-10' } as const;

export type FuelGrade = '95' | '92';

/** What a charging session's cost is worked out from. */
interface Priced {
	kwhDelivered: number;
	isDc: boolean;
}

/** The region of the browser's preferred language, if it names one. */
export function browserRegion(languages: readonly string[]): string | undefined {
	for (const tag of languages) {
		try {
			const region = new Intl.Locale(tag).region;
			if (region) return region;
		} catch {
			// Not a valid tag: try the next one.
		}
	}
}

const region =
	typeof navigator !== 'undefined'
		? browserRegion(navigator.languages?.length ? navigator.languages : [navigator.language])
		: undefined;

class Settings {
	/** Timezone used for every date, hour and day boundary in the app. */
	timeZone = $state(
		typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC'
	);

	/** Price per kWh on an AC charger (home or public), in the chosen currency. */
	priceAc = $state<number>(EGYPT_PRICES.ac);
	/** Price per kWh on a DC fast charger. */
	priceDc = $state<number>(EGYPT_PRICES.dc);
	/** The petrol the comparison is made against. */
	fuelGrade = $state<FuelGrade>('95');
	fuelPrice95 = $state<number>(EGYPT_PRICES.petrol['95']);
	fuelPrice92 = $state<number>(EGYPT_PRICES.petrol['92']);
	/** What a comparable petrol car uses, in litres per 100 km. */
	litresPer100km = $state<number>(EGYPT_PRICES.litresPer100km);
	// Every price above is in pounds, so pounds it is, whatever the browser's
	// region: many Egyptian browsers say en-US.
	currency = $state('EGP');

	/** Price per litre of the chosen grade. */
	get fuelPrice(): number {
		return this.fuelGrade === '95' ? this.fuelPrice95 : this.fuelPrice92;
	}

	/** What one kWh cost in a session of this kind. */
	sessionPrice(isDc: boolean): number {
		const price = isDc ? this.priceDc : this.priceAc;
		return Number.isFinite(price) && price > 0 ? price : 0;
	}

	/** What a set of charging sessions cost, each at its own AC or DC price. */
	chargingCost(sessions: readonly Priced[]): number {
		let cost = 0;
		for (const session of sessions) {
			if (Number.isFinite(session.kwhDelivered)) {
				cost += session.kwhDelivered * this.sessionPrice(session.isDc);
			}
		}
		return cost;
	}

	/**
	 * The average price of a kWh over these sessions, weighted by how much each
	 * delivered: what the energy behind a trip cost when it is not known which
	 * charge it came from. The AC price when there were no sessions.
	 */
	blendedPrice(sessions: readonly Priced[]): number {
		const kwh = sessions.reduce(
			(sum, s) => sum + (Number.isFinite(s.kwhDelivered) ? s.kwhDelivered : 0),
			0
		);
		return kwh > 0 ? this.chargingCost(sessions) / kwh : this.sessionPrice(false);
	}

	/** What a petrol car would have spent on fuel for this distance. */
	petrolCost(km: number): number {
		return petrolCost(km, { fuel: this.fuelPrice, litresPer100km: this.litresPer100km });
	}

	/** Miles also means mph and mi/kWh. The data itself stays metric. */
	// Kilometres in Egypt, even where the browser says en-US.
	distanceUnit = $state<DistanceUnit>('km');

	/** The VIN is a direct identifier, so it stays hidden until asked for. */
	revealVin = $state(false);

	/** Whether to list signals the car never reported. */
	showEmptySignals = $state(false);

	formatCurrency(amount: number): string {
		if (!Number.isFinite(amount)) return '—';
		return amount.toLocaleString(intlLocale(), {
			style: 'currency',
			currency: this.currency,
			maximumFractionDigits: amount >= 100 ? 0 : 2
		});
	}
}

export const settings = new Settings();
