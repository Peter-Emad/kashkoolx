<!--
  What the period on screen cost, a card at a time: the first thing on the
  dashboard, in plain numbers, before any chart. A range-extender car also
  burns petrol, which the export does not record: its owner can enter what
  they spent, and the total covers both.
-->
<script lang="ts">
	import { m } from '#lib/i18n/index.svelte.js';
	import { settings } from '#lib/state/settings.svelte.js';
	import { spending } from '#lib/costs/spending.js';
	import { fullDateTime, percent, units, toDistance } from '#lib/utils/format.js';
	import { sessionLink } from '#lib/data/range.js';
	import { withBase } from '#lib/paths.js';
	import Explain from './Explain.svelte';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import type { ChargeSession } from '#lib/data/analytics/charging.js';

	interface Props {
		sessions: readonly ChargeSession[];
		km: number;
		days: number;
		/** The period on screen, in words: "Last 30 days", "August 2026". */
		period: string;
	}

	let { sessions, km, days, period }: Props = $props();

	const s = $derived(
		spending(sessions, km, days, {
			ac: settings.priceAc,
			dc: settings.priceDc
		})
	);
	const reev = $derived(settings.vehicleType === 'reev');
	const money = (amount: number) =>
		Number.isFinite(amount) ? settings.formatCurrency(amount) : '—';

	interface Card {
		key: string;
		kicker: string;
		value: string;
		detail: string;
		accent: string;
		explain?: string;
		href?: string;
	}

	const cards = $derived.by<Card[]>(() => {
		const list: Card[] = [
			{
				key: 'spent',
				kicker: m.spend.spent,
				value: money(s.total),
				detail: m.spend.spentDetail(s.sessions),
				accent: '--viz-5'
			},
			{
				key: 'per100',
				kicker: m.spend.per100(units().distance),
				value: money(Number.isFinite(s.perKm) ? (s.total * 100) / toDistance(km) : Number.NaN),
				detail: m.spend.per100Detail(money(s.perKm)),
				accent: '--viz-1',
				explain: m.glossary.costPer100
			},
			{
				key: 'perDay',
				kicker: m.spend.perDay,
				value: money(s.perDay),
				detail: m.spend.perDayDetail(days),
				accent: '--viz-3'
			},
			{
				key: 'split',
				kicker: m.spend.dcShare,
				value: Number.isFinite(s.dcShare) ? percent(s.dcShare) : '—',
				detail: m.spend.dcShareDetail(money(s.ac), money(s.dc)),
				accent: '--viz-2',
				explain: m.glossary.acdc
			}
		];
		if (s.priciest) {
			list.push({
				key: 'priciest',
				kicker: m.spend.priciest,
				value: money(s.priciest.cost),
				detail: m.spend.priciestDetail(fullDateTime(s.priciest.startTime), s.priciest.isDc),
				accent: '--viz-4',
				href: sessionLink(s.priciest.startTime)
			});
		}
		if (reev && settings.fuelSpent > 0) {
			list.splice(1, 0, {
				key: 'total',
				kicker: m.spend.total,
				value: money(s.total + settings.fuelSpent),
				detail: m.spend.totalDetail(money(s.total), money(settings.fuelSpent)),
				accent: '--viz-2'
			});
		}
		return list;
	});

	let scroller = $state<HTMLDivElement>();

	/** One card along, in the reading direction. */
	function step(by: 1 | -1) {
		if (!scroller) return;
		const card = scroller.querySelector<HTMLElement>('[data-card]');
		const width = (card?.offsetWidth ?? 280) + 12;
		const rtl = getComputedStyle(scroller).direction === 'rtl';
		scroller.scrollBy({ left: by * width * (rtl ? -1 : 1), behavior: 'smooth' });
	}
</script>

<section aria-labelledby="spending-title" class="space-y-3">
	<div class="flex items-end justify-between gap-3">
		<div>
			<h2 id="spending-title" class="text-xl font-semibold tracking-tight">{m.spend.title}</h2>
			<p class="text-sm text-muted-foreground">{period}</p>
		</div>
		<div class="flex gap-1">
			<button
				type="button"
				class="inline-flex size-11 items-center justify-center rounded-full border transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
				aria-label={m.spend.previous}
				onclick={() => step(-1)}
			>
				<ChevronLeftIcon class="size-5 rtl:-scale-x-100" aria-hidden="true" />
			</button>
			<button
				type="button"
				class="inline-flex size-11 items-center justify-center rounded-full border transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
				aria-label={m.spend.next}
				onclick={() => step(1)}
			>
				<ChevronRightIcon class="size-5 rtl:-scale-x-100" aria-hidden="true" />
			</button>
		</div>
	</div>

	<div
		bind:this={scroller}
		class="-mx-4 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
		role="list"
	>
		{#each cards as card (card.key)}
			<article
				data-card
				role="listitem"
				class="flex w-[78%] shrink-0 snap-start flex-col gap-2 rounded-2xl border p-5 sm:w-64"
				style="background: radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, var({card.accent}) 16%, transparent), transparent 60%), var(--card)"
			>
				<p class="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
					{card.kicker}
					{#if card.explain}<Explain term={card.kicker} text={card.explain} />{/if}
				</p>
				<p
					class="text-3xl leading-none font-bold tracking-tight tabular-nums sm:text-4xl"
					style="color: var({card.accent})"
				>
					{card.value}
				</p>
				<p class="mt-auto text-sm leading-relaxed text-muted-foreground">{card.detail}</p>
				{#if card.href}
					<a
						href={withBase(card.href)}
						class="text-sm font-medium underline-offset-4 hover:underline"
						style="color: var({card.accent})">{m.spend.seeIt}</a
					>
				{/if}
			</article>
		{/each}
		{#if reev}
			<article
				data-card
				role="listitem"
				class="flex w-[78%] shrink-0 snap-start flex-col gap-2 rounded-2xl border border-dashed p-5 sm:w-64"
			>
				<label for="fuel-spent" class="text-sm font-medium text-muted-foreground"
					>{m.spend.fuelSpent}</label
				>
				<div class="flex items-center gap-2">
					<input
						id="fuel-spent"
						type="number"
						inputmode="decimal"
						min="0"
						step="10"
						placeholder="0"
						value={settings.fuelSpent || ''}
						oninput={(event) => {
							const next = event.currentTarget.valueAsNumber;
							settings.fuelSpent = Number.isFinite(next) && next > 0 ? next : 0;
						}}
						class="h-11 w-full min-w-0 rounded-md border bg-background px-3 text-lg tabular-nums focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
					/>
					<span class="shrink-0 text-sm text-muted-foreground">{settings.currency}</span>
				</div>
				<p class="mt-auto text-sm leading-relaxed text-muted-foreground">{m.spend.fuelSpentHint}</p>
			</article>
		{/if}
	</div>
</section>
