<!--
  What each month cost: charging split into AC and DC at the reader's prices,
  set against what a petrol car would have spent on the same distance.
-->
<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import { m } from '#lib/i18n/index.svelte.js';
	import { monthLabel } from '#lib/i18n/dates.js';
	import { settings } from '#lib/state/settings.svelte.js';
	import { distance } from '#lib/utils/format.js';
	import type { Trip } from '#lib/data/analytics/trips.js';
	import type { ChargeSession } from '#lib/data/analytics/charging.js';

	interface Props {
		trips: readonly Trip[];
		sessions: readonly ChargeSession[];
	}

	let { trips, sessions }: Props = $props();

	interface Month {
		key: string;
		km: number;
		acKwh: number;
		dcKwh: number;
	}

	/** `YYYY-MM` of a moment, in the reader's own time zone. */
	const monthOf = $derived.by(() => {
		const format = new Intl.DateTimeFormat('en-CA', {
			timeZone: settings.timeZone,
			year: 'numeric',
			month: '2-digit'
		});
		return (epochSeconds: number) => format.format(new Date(epochSeconds * 1000)).slice(0, 7);
	});

	const months = $derived.by(() => {
		const byKey = new Map<string, Month>();
		const get = (key: string) => {
			let month = byKey.get(key);
			if (!month) byKey.set(key, (month = { key, km: 0, acKwh: 0, dcKwh: 0 }));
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
		return [...byKey.values()]
			.sort((a, b) => b.key.localeCompare(a.key))
			.map((month) => {
				const ac = month.acKwh * settings.sessionPrice(false);
				const dc = month.dcKwh * settings.sessionPrice(true);
				const petrol = settings.petrolCost(month.km);
				return { ...month, ac, dc, total: ac + dc, petrol, saved: petrol - ac - dc };
			});
	});

	const money = (amount: number) => settings.formatCurrency(amount);
</script>

{#if months.length > 0}
	<Card.Root>
		<Card.Header>
			<Card.Title>{m.overview.monthlyCosts}</Card.Title>
			<Card.Description>{m.overview.monthlyCostsHint(settings.fuelGrade)}</Card.Description>
		</Card.Header>
		<Card.Content>
			<div class="overflow-x-auto">
				<Table.Root>
					<Table.Header>
						<Table.Row>
							<Table.Head>{m.overview.month}</Table.Head>
							<Table.Head class="text-end">{m.overview.distance}</Table.Head>
							<Table.Head class="text-end">AC</Table.Head>
							<Table.Head class="text-end">DC</Table.Head>
							<Table.Head class="text-end">{m.overview.chargingCost}</Table.Head>
							<Table.Head class="text-end">{m.overview.petrolShort(settings.fuelGrade)}</Table.Head>
							<Table.Head class="text-end">{m.overview.savedShort}</Table.Head>
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{#each months as month (month.key)}
							<Table.Row>
								<Table.Cell class="font-medium whitespace-nowrap">{monthLabel(month.key)}</Table.Cell>
								<Table.Cell class="text-end tabular-nums">{distance(month.km)}</Table.Cell>
								<Table.Cell class="text-end tabular-nums">{money(month.ac)}</Table.Cell>
								<Table.Cell class="text-end tabular-nums">{money(month.dc)}</Table.Cell>
								<Table.Cell class="text-end font-medium tabular-nums">{money(month.total)}</Table.Cell>
								<Table.Cell class="text-end tabular-nums">{money(month.petrol)}</Table.Cell>
								<Table.Cell
									class="text-end font-semibold tabular-nums {month.saved >= 0
										? 'text-emerald-600 dark:text-emerald-400'
										: 'text-rose-600 dark:text-rose-400'}"
								>
									{month.saved >= 0 ? '' : '−'}{money(Math.abs(month.saved))}
								</Table.Cell>
							</Table.Row>
						{/each}
					</Table.Body>
				</Table.Root>
			</div>
			<p class="mt-3 text-xs text-muted-foreground">{m.overview.monthlyCostsNote}</p>
		</Card.Content>
	</Card.Root>
{/if}
