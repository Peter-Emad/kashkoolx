<!--
  The data itself, and who holds it.

  The record is shown as one thing that reaches back so far and is current to
  a day, with the months it covers drawn as a strip, because that is what
  matters to the reader: how far back, how recent, and what is missing. The
  files it was made from are folded away underneath. Preferences that change
  every figure on the dashboard live here too, rather than behind a gear.
-->
<script lang="ts">
	import { withBase } from '#lib/paths.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';
	import ExportLibrary from '#lib/components/app/ExportLibrary.svelte';
	import AccountMenu from '#lib/components/app/AccountMenu.svelte';
	import { data } from '#lib/state/dataset.svelte.js';
	import { account } from '#lib/state/account.svelte.js';
	import { history } from '#lib/state/history.svelte.js';
	import {
		CURRENCIES,
		EGYPT_PRICES,
		PRICES_AS_OF,
		settings,
		type FuelGrade,
		type VehicleType
	} from '#lib/state/settings.svelte.js';
	import { ACCOUNTS_ENABLED } from '#lib/features.js';
	import { monthLabel } from '#lib/i18n/dates.js';
	import { i18n, intlLocale, isLocale, LOCALES, m, setLocale } from '#lib/i18n/index.svelte.js';
	import { EXPORT_WINDOW_DAYS } from '#lib/data/range.js';
	import { dateOnly, distance, maskVin, num } from '#lib/utils/format.js';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	const loaded = $derived(data.full?.derived ?? data.derived);
	const shared = $derived(data.source.kind === 'shared');
	const totalKm = $derived(loaded ? loaded.days.reduce((sum, day) => sum + day.distanceKm, 0) : 0);

	/** Every calendar month the record touches, and how much of it was recorded. */
	const months = $derived.by(() => {
		if (!loaded) return [];
		const byMonth = new Map<string, { days: number; covered: number }>();
		for (const day of loaded.days) {
			const key = day.date.slice(0, 7);
			const entry = byMonth.get(key) ?? { days: 0, covered: 0 };
			entry.days++;
			if (day.covered) entry.covered++;
			byMonth.set(key, entry);
		}
		return [...byMonth.entries()].map(([month, { days, covered }]) => ({
			month,
			label: monthLabel(month),
			share: days > 0 ? covered / days : 0
		}));
	});

	/** The last day XPeng will still hand over what follows this record. */
	const requestBy = $derived(loaded ? loaded.endTime + EXPORT_WINDOW_DAYS * 86_400 : null);
	const lapsed = $derived(requestBy !== null && requestBy * 1000 < Date.now());

	const LINK_HREFS = ['/account', '/account#leaderboard', '/account#links'];
	const accountLinks = $derived(
		m.dataPage.links.map((link, index) => ({ ...link, href: LINK_HREFS[index] }))
	);

	let input = $state<HTMLInputElement>();

	function add(list: FileList | null) {
		const files = [...(list ?? [])].filter((file) => /\.(csv|zip)$/i.test(file.name));
		if (files.length) void data.extend(files);
	}

	const FUEL_GRADES: FuelGrade[] = ['95', '92'];
	const VEHICLES: VehicleType[] = ['ev', 'reev'];

	/** The editable prices, in the order they are listed. */
	const priceRows = $derived([
		{
			id: 'price-ac',
			label: m.dataPage.priceAc,
			hint: m.dataPage.priceAcHint,
			unit: m.dataPage.perKwh,
			step: '0.01',
			get: () => settings.priceAc,
			set: (value: number) => (settings.priceAc = value)
		},
		{
			id: 'price-dc',
			label: m.dataPage.priceDc,
			hint: m.dataPage.priceDcHint,
			unit: m.dataPage.perKwh,
			step: '0.01',
			get: () => settings.priceDc,
			set: (value: number) => (settings.priceDc = value)
		},
		...(settings.vehicleType === 'reev'
			? [
					{
						id: 'fuel-price',
						label: m.dataPage.fuelPrice(settings.fuelGrade),
						hint: m.dataPage.fuelPriceHint,
						unit: m.dataPage.perLitre,
						step: '0.25',
						get: () => settings.fuelPrice,
						set: (value: number) =>
							settings.fuelGrade === '95'
								? (settings.fuelPrice95 = value)
								: (settings.fuelPrice92 = value)
					},
					{
						id: 'consumption',
						label: m.dataPage.consumption,
						hint: m.dataPage.consumptionHint,
						unit: m.dataPage.litresPer100,
						step: '0.1',
						get: () => settings.litresPer100km,
						set: (value: number) => (settings.litresPer100km = value)
					}
				]
			: [])
	]);

	function resetPrices() {
		settings.priceAc = EGYPT_PRICES.ac;
		settings.priceDc = EGYPT_PRICES.dc;
		settings.fuelPrice95 = EGYPT_PRICES.petrol['95'];
		settings.fuelPrice92 = EGYPT_PRICES.petrol['92'];
		settings.litresPer100km = EGYPT_PRICES.litresPer100km;
		settings.fuelGrade = '95';
	}

	function longDate(iso: string): string {
		return new Date(`${iso}T12:00:00`).toLocaleDateString(intlLocale(), {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		});
	}
</script>

<div class="mx-auto max-w-4xl space-y-12">
	{#if !shared && loaded}
		<section aria-labelledby="record" class="space-y-4">
			<div class="flex flex-wrap items-end justify-between gap-4">
				<div class="space-y-1">
					<h2 id="record" class="text-xl font-semibold tracking-tight">{m.dataPage.record}</h2>
					<p class="text-sm text-muted-foreground">
						{m.dataPage.recordHint}
					</p>
				</div>
				<input
					bind:this={input}
					type="file"
					multiple
					accept=".csv,.zip"
					class="sr-only"
					aria-label={m.dataPage.addNewer}
					onchange={(event) => {
						add(event.currentTarget.files);
						// So that picking the same files again still counts as a pick.
						event.currentTarget.value = '';
					}}
				/>
				<Button onclick={() => input?.click()}>
					<PlusIcon class="size-4" />
					{m.dataPage.addNewer}
				</Button>
			</div>

			<Card.Root>
				<Card.Content class="space-y-6">
					<dl class="flex flex-wrap gap-x-10 gap-y-4">
						<div>
							<dt class="eyebrow">{m.dataPage.recorded}</dt>
							<dd
								class="text-3xl font-bold tracking-tight tabular-nums"
								style="color: var(--viz-1)"
							>
								{m.dataPage.days(num(loaded.recordedDays))}
							</dd>
						</div>
						<div>
							<dt class="eyebrow">{m.dataPage.trips}</dt>
							<dd
								class="text-3xl font-bold tracking-tight tabular-nums"
								style="color: var(--viz-3)"
							>
								{num(loaded.trips.length)}
							</dd>
						</div>
						<div>
							<dt class="eyebrow">{m.dataPage.distance}</dt>
							<dd
								class="text-3xl font-bold tracking-tight tabular-nums"
								style="color: var(--viz-4)"
							>
								{distance(totalKm)}
							</dd>
						</div>
					</dl>

					<div
						role="img"
						aria-label={m.dataPage.monthsCovered(
							months.map((month) => `${month.label}, ${Math.round(month.share * 100)}%`).join('; ')
						)}
						class="grid gap-1.5"
						style="grid-template-columns: repeat({Math.max(months.length, 1)}, minmax(0, 1fr))"
					>
						{#each months as month (month.month)}
							<div class="flex min-w-0 flex-col gap-1.5">
								<span class="h-3.5 overflow-hidden rounded bg-muted">
									<span
										class="block h-full rounded"
										style="width: {Math.round(
											month.share * 100
										)}%; background: linear-gradient(90deg, color-mix(in oklab, var(--viz-1) 55%, transparent), var(--viz-1))"
									></span>
								</span>
								<span class="truncate text-xs text-muted-foreground">{month.label}</span>
							</div>
						{/each}
					</div>

					{#if !data.isDemo}
						<div class="flex flex-wrap items-center gap-3 border-t pt-4">
							<p class="flex-1 text-sm text-muted-foreground">
								{#if lapsed}
									{m.dataPage.lapsed(dateOnly(loaded.endTime))}
								{:else if requestBy}
									{m.dataPage.requestBefore(dateOnly(requestBy))}
								{/if}
							</p>
							<a
								href="https://www.xpeng.com/data-act"
								target="_blank"
								rel="noreferrer noopener"
								class={buttonVariants({ variant: 'outline', size: 'sm' })}
							>
								{m.dataPage.requestAtXpeng}
								<ArrowUpRightIcon class="size-4" />
							</a>
						</div>
					{/if}

					{#if history.count > 0}
						<details class="group border-t pt-4">
							<summary
								class="flex cursor-pointer list-none items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
							>
								<ChevronRightIcon
									class="size-4 transition-transform group-open:rotate-90 rtl:-scale-x-100"
								/>
								{m.dataPage.imported(history.count)}
							</summary>
							<ExportLibrary />
						</details>
					{/if}
				</Card.Content>
			</Card.Root>
		</section>
	{/if}

	<section aria-labelledby="prefs" class="space-y-4">
		<h2 id="prefs" class="text-xl font-semibold tracking-tight">{m.dataPage.preferences}</h2>
		<Card.Root class="py-0">
			<Card.Content class="divide-y px-6">
				<div class="space-y-1 py-5">
					<p class="text-[15px] font-medium">{m.dataPage.prices}</p>
					<p class="text-sm text-muted-foreground">
						{m.dataPage.pricesHint(longDate(PRICES_AS_OF.charging), longDate(PRICES_AS_OF.petrol))}
					</p>
				</div>
				<div class="flex flex-wrap items-center gap-4 py-5">
					<div class="min-w-60 flex-1">
						<p id="vehicle-type" class="text-[15px] font-medium">{m.welcome.vehicle}</p>
						<p class="text-sm text-muted-foreground">
							{settings.vehicleType === 'reev' ? m.welcome.reevHint : m.dataPage.vehicleEvHint}
						</p>
					</div>
					<div
						role="radiogroup"
						aria-labelledby="vehicle-type"
						class="inline-flex rounded-lg border p-1"
					>
						{#each VEHICLES as type (type)}
							<button
								type="button"
								role="radio"
								aria-checked={settings.vehicleType === type}
								class="h-9 min-w-24 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent aria-checked:bg-primary aria-checked:text-primary-foreground aria-checked:hover:bg-primary"
								onclick={() => (settings.vehicleType = type)}
							>
								{type === 'ev' ? m.welcome.ev : m.welcome.reev}
							</button>
						{/each}
					</div>
				</div>
				{#each priceRows as row (row.id)}
					<div class="flex flex-wrap items-center gap-4 py-5">
						<div class="min-w-60 flex-1">
							<Label for={row.id} class="text-[15px]">{row.label}</Label>
							<p class="text-sm text-muted-foreground">{row.hint}</p>
						</div>
						<div class="flex items-center gap-2">
							<Input
								id={row.id}
								type="number"
								inputmode="decimal"
								step={row.step}
								min="0"
								class="w-28 tabular-nums"
								value={row.get()}
								oninput={(event) => {
									const next = event.currentTarget.valueAsNumber;
									if (Number.isFinite(next) && next >= 0) row.set(next);
								}}
							/>
							<span class="w-20 text-sm text-muted-foreground">{row.unit}</span>
						</div>
					</div>
					{#if row.id === 'price-dc' && settings.vehicleType === 'reev'}
						<div class="flex flex-wrap items-center gap-4 py-5">
							<div class="min-w-60 flex-1">
								<p id="fuel-grade" class="text-[15px] font-medium">{m.dataPage.fuelGrade}</p>
								<p class="text-sm text-muted-foreground">{m.dataPage.fuelGradeHint}</p>
							</div>
							<div
								role="radiogroup"
								aria-labelledby="fuel-grade"
								class="inline-flex rounded-lg border p-1"
							>
								{#each FUEL_GRADES as grade (grade)}
									<button
										type="button"
										role="radio"
										aria-checked={settings.fuelGrade === grade}
										class="h-9 min-w-24 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent aria-checked:bg-primary aria-checked:text-primary-foreground aria-checked:hover:bg-primary"
										onclick={() => (settings.fuelGrade = grade)}
									>
										{m.dataPage.octane(grade)}
									</button>
								{/each}
							</div>
						</div>
					{/if}
				{/each}
				<div class="py-4">
					<Button variant="outline" size="sm" onclick={resetPrices}>{m.dataPage.resetPrices}</Button
					>
				</div>
				<div class="flex flex-wrap items-center gap-4 py-5">
					<div class="min-w-60 flex-1">
						<Label for="currency" class="text-[15px]">{m.dataPage.currency}</Label>
						<p class="text-sm text-muted-foreground">{m.dataPage.currencyHint}</p>
					</div>
					<select
						id="currency"
						class="h-9 w-56 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs"
						bind:value={settings.currency}
					>
						{#each CURRENCIES as code (code)}
							<option value={code}>{code}</option>
						{/each}
					</select>
				</div>
				<div class="flex flex-wrap items-center gap-4 py-5">
					<div class="min-w-60 flex-1">
						<Label for="distance-unit" class="text-[15px]">{m.dataPage.distanceUnit}</Label>
						<p class="text-sm text-muted-foreground">{m.dataPage.distanceUnitHint}</p>
					</div>
					<select
						id="distance-unit"
						class="h-9 w-56 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs"
						bind:value={settings.distanceUnit}
					>
						<option value="km">{m.dataPage.kilometres}</option>
						<option value="mi">{m.dataPage.miles}</option>
					</select>
				</div>
				<div class="flex flex-wrap items-center gap-4 py-5">
					<div class="min-w-60 flex-1">
						<Label for="tz" class="text-[15px]">{m.dataPage.timeZone}</Label>
						<p class="text-sm text-muted-foreground">
							{m.dataPage.timeZoneHint}
						</p>
					</div>
					<Input id="tz" value={settings.timeZone} readonly class="w-56 font-mono text-xs" />
				</div>
				<div class="flex flex-wrap items-center gap-4 py-5">
					<div class="min-w-60 flex-1">
						<Label for="language" class="text-[15px]">{m.dataPage.language}</Label>
						<p class="text-sm text-muted-foreground">{m.dataPage.languageHint}</p>
					</div>
					<select
						id="language"
						class="h-9 w-56 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs"
						value={i18n.locale}
						onchange={(event) => {
							const next = event.currentTarget.value;
							if (isLocale(next)) setLocale(next);
						}}
					>
						{#each LOCALES as option (option.code)}
							<option value={option.code} lang={option.code}>{option.label}</option>
						{/each}
					</select>
				</div>
				{#if !shared}
					<div class="flex flex-wrap items-center gap-4 py-5">
						<div class="min-w-60 flex-1">
							<Label for="vin" class="text-[15px]">{m.dataPage.showVin}</Label>
							<p class="text-sm text-muted-foreground">
								{m.dataPage.showVinHint}
								<span class="font-mono text-xs">
									{settings.revealVin ? data.dataset?.vin : maskVin(data.dataset?.vin ?? '')}
								</span>
							</p>
						</div>
						<Switch id="vin" bind:checked={settings.revealVin} />
					</div>
				{/if}
			</Card.Content>
		</Card.Root>
	</section>

	{#if ACCOUNTS_ENABLED}
		<section aria-labelledby="account" class="space-y-4">
			<div class="space-y-1">
				<h2 id="account" class="text-xl font-semibold tracking-tight">{m.dataPage.account}</h2>
				<p class="text-sm text-muted-foreground">{m.dataPage.accountHint}</p>
			</div>
			<Card.Root class="py-0">
				<Card.Content class="divide-y px-6">
					{#if account.signedIn && account.user}
						<div class="flex flex-wrap items-center gap-4 py-5">
							<div class="min-w-60 flex-1">
								<p class="text-[15px] font-medium">{account.user.email}</p>
								<p class="text-sm text-muted-foreground">
									{m.dataPage.accountDoes}
								</p>
							</div>
						</div>
						{#each accountLinks as link (link.href)}
							<a
								href={withBase(link.href)}
								class="-mx-6 flex items-center gap-4 px-6 py-5 transition-colors hover:bg-accent/50"
							>
								<span class="flex-1">
									<span class="block text-[15px] font-medium">{link.title}</span>
									<span class="text-sm text-muted-foreground">{link.body}</span>
								</span>
								<ChevronRightIcon class="size-4 text-muted-foreground rtl:-scale-x-100" />
							</a>
						{/each}
					{:else}
						<div class="flex flex-wrap items-center gap-4 py-5">
							<p class="min-w-60 flex-1 text-sm text-muted-foreground">
								{m.dataPage.signInPitch}
							</p>
							<AccountMenu />
						</div>
					{/if}
				</Card.Content>
			</Card.Root>
		</section>
	{/if}
</div>
