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
 */
export const EGYPT_PRICES = {
	ac: 3.97,
	dc: 7.67
} as const;

export const PRICES_AS_OF = { charging: '2026-04-05' } as const;

/** A battery-only car, or one with a petrol range extender. */
export type VehicleType = 'ev' | 'reev';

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
	/** Whether the first-visit welcome has been through. */
	onboarded = $state(false);
	/** Battery-only, or with a petrol range extender. */
	vehicleType = $state<VehicleType>('ev');
	/**
	 * What a range-extender car's owner spent on petrol in the period on
	 * screen. The export has no fuel signal, so only the owner knows it. Held
	 * in memory with the export, never remembered.
	 */
	fuelSpent = $state<number>(0);
	// Every price above is in pounds, so pounds it is, whatever the browser's
	// region: many Egyptian browsers say en-US.
	currency = $state('EGP');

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

/**
 * Preferences the browser remembers: whether the welcome was seen, the car
 * type and the charging prices. Settings only — never anything about the car.
 */
const PREFS_KEY = 'kashkoolx:prefs';

interface Prefs {
	onboarded: boolean;
	vehicleType: VehicleType;
	priceAc: number;
	priceDc: number;
}

/** Applies what an earlier visit chose. Silent when there is nothing, or no storage. */
export function restorePrefs(): void {
	let saved: Partial<Prefs> | null = null;
	try {
		saved = JSON.parse(localStorage.getItem(PREFS_KEY) ?? 'null');
	} catch {
		return;
	}
	if (!saved || typeof saved !== 'object') return;
	const price = (value: unknown, fallback: number) =>
		typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : fallback;
	settings.onboarded = saved.onboarded === true;
	if (saved.vehicleType === 'ev' || saved.vehicleType === 'reev')
		settings.vehicleType = saved.vehicleType;
	settings.priceAc = price(saved.priceAc, settings.priceAc);
	settings.priceDc = price(saved.priceDc, settings.priceDc);
}

/** Remembers the current preferences. */
export function storePrefs(): void {
	const prefs: Prefs = {
		onboarded: settings.onboarded,
		vehicleType: settings.vehicleType,
		priceAc: settings.priceAc,
		priceDc: settings.priceDc
	};
	try {
		localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
	} catch {
		// Storage refused: the choices last for this tab.
	}
}
