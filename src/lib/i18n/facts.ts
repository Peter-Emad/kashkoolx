/** Words a finding from the analysis in the current language. */

import type { Fact } from '../data/analytics/facts';
import type { FactFormat, FactText } from './en/facts';
import {
	duration,
	num,
	fullDateTime,
	hourLabel,
	prettyDay,
	toDistance,
	units
} from '../utils/format';
import { columnLabel } from './columns';
import { m } from './index.svelte';
import { settings } from '../state/settings.svelte';

const FORMAT: FactFormat = {
	num,
	distance: (km, digits) => num(toDistance(km), digits),
	speed: (kmh) => num(toDistance(kmh)),
	units,
	duration: (seconds) => duration(seconds),
	when: fullDateTime,
	hour: hourLabel,
	day: prettyDay,
	column: (key) => columnLabel(key),
	list: (items) => items.join(', '),
	money: (amount) => settings.formatCurrency(amount),
	chargingCost: (acKwh, dcKwh) =>
		acKwh * settings.sessionPrice(false) + dcKwh * settings.sessionPrice(true),
	petrolCost: (km) => settings.petrolCost(km),
	fuelGrade: () => settings.fuelGrade
};

/** `format` swaps single formatters, e.g. to read times in another zone. */
export function factText(fact: Fact, format?: Partial<FactFormat>): FactText {
	const word = m.facts[fact.id] as (p: Fact['params'], f: FactFormat) => FactText;
	return word(fact.params, format ? { ...FORMAT, ...format } : FORMAT);
}
