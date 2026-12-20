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
	import { monthlyCosts } from '#lib/costs/monthly.js';

	interface Props {
		trips: readonly Trip[];
		sessions: readonly ChargeSession[];
	}

	let { trips, sessions }: Props = $props();

	const months = $derived(
		monthlyCosts(trips, sessions, settings.timeZone, {
			ac: settings.priceAc,
			dc: settings.priceDc,
			fuel: settings.fuelPrice,
			litresPer100km: settings.litresPer100km
		})
	);

	const money = (amount: number) => settings.formatCurrency(amount);
	/** Petrol is only compared for cars with a range extender. */
	const petrol = $derived(settings.vehicleType === 'reev');
</script>

{#if months.length > 0}
	<Card.Root>
		<Card.Header>
			<Card.Title>{m.overview.monthlyCosts}</Card.Title>
			<Card.Description
				>{petrol
					? m.overview.monthlyCostsHint(settings.fuelGrade)
					: m.overview.monthlyCostsHintEv}</Card.Description
			>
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
							{#if petrol}
								<Table.Head class="text-end"
									>{m.overview.petrolShort(settings.fuelGrade)}</Table.Head
								>
								<Table.Head class="text-end">{m.overview.savedShort}</Table.Head>
							{/if}
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{#each months as month (month.key)}
							<Table.Row>
								<Table.Cell class="font-medium whitespace-nowrap"
									>{monthLabel(month.key)}</Table.Cell
								>
								<Table.Cell class="text-end tabular-nums">{distance(month.km)}</Table.Cell>
								<Table.Cell class="text-end tabular-nums">{money(month.ac)}</Table.Cell>
								<Table.Cell class="text-end tabular-nums">{money(month.dc)}</Table.Cell>
								<Table.Cell class="text-end font-medium tabular-nums"
									>{money(month.total)}</Table.Cell
								>
								{#if petrol}
									<Table.Cell class="text-end tabular-nums">{money(month.petrol)}</Table.Cell>
									<Table.Cell
										class="text-end font-semibold tabular-nums {month.saved >= 0
											? 'text-emerald-600 dark:text-emerald-400'
											: 'text-rose-600 dark:text-rose-400'}"
									>
										{month.saved >= 0 ? '' : '−'}{money(Math.abs(month.saved))}
									</Table.Cell>
								{/if}
							</Table.Row>
						{/each}
					</Table.Body>
				</Table.Root>
			</div>
			<p class="mt-3 text-xs text-muted-foreground">{m.overview.monthlyCostsNote}</p>
		</Card.Content>
	</Card.Root>
{/if}
