<!--
  The first visit: pick the language and the petrol to compare with, and look
  at the prices if you like. Shown once; the choices are remembered as
  settings, never anything about the car, and all of them can be changed later
  under Data & settings.
-->
<script lang="ts">
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import LogoMark from './LogoMark.svelte';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { i18n, m, setLocale, storeLocale, type Locale } from '#lib/i18n/index.svelte.js';
	import { isLocalizedRoute, localizedPath } from '#lib/i18n/paths.js';
	import { unbase, withBase } from '#lib/paths.js';
	import { settings, type FuelGrade, type VehicleType } from '#lib/state/settings.svelte.js';
	import { SITE_NAME } from '#lib/seo.js';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';

	let open = $state(true);

	const LANGUAGES: Array<{ code: Locale; label: string }> = [
		{ code: 'ar', label: 'العربية' },
		{ code: 'en', label: 'English' }
	];
	const GRADES: FuelGrade[] = ['95', '92'];
	const VEHICLES: VehicleType[] = ['ev', 'reev'];
	const reev = $derived(settings.vehicleType === 'reev');

	function chooseLanguage(next: Locale) {
		if (next === i18n.locale) return;
		if (!isLocalizedRoute(page.route.id)) return setLocale(next);
		// The public pages take their language from the address.
		storeLocale(next);
		const { search, hash } = page.url;
		void goto(withBase(localizedPath(`${unbase(page.url.pathname)}${search}${hash}`, next)), {
			reset: false
		});
	}

	// The welcome shows on a first visit only, so the browser's own language
	// is the best guess: one set to Arabic starts in Arabic, and the reader can
	// still pick English here.
	onMount(() => {
		const prefersArabic = (navigator.languages ?? [navigator.language]).some((tag) =>
			tag?.toLowerCase().startsWith('ar')
		);
		if (prefersArabic && i18n.locale !== 'ar') chooseLanguage('ar');
	});

	function finish() {
		settings.onboarded = true;
		open = false;
	}

	function setPrice(set: (value: number) => void) {
		return (event: Event & { currentTarget: HTMLInputElement }) => {
			const next = event.currentTarget.valueAsNumber;
			if (Number.isFinite(next) && next >= 0) set(next);
		};
	}

	const choice =
		'h-11 min-w-28 flex-1 rounded-lg border px-4 text-[15px] font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-checked:border-primary aria-checked:bg-primary aria-checked:text-primary-foreground aria-checked:hover:bg-primary';
</script>

<Dialog.Root
	bind:open
	onOpenChange={(next) => {
		if (!next) finish();
	}}
>
	<Dialog.Content class="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
		<Dialog.Header class="items-start gap-3 text-start">
			<LogoMark size={44} />
			<Dialog.Title class="text-2xl font-bold tracking-tight">
				{m.welcome.title(SITE_NAME)}
			</Dialog.Title>
			<Dialog.Description class="text-[15px] leading-relaxed">{m.welcome.lede}</Dialog.Description>
		</Dialog.Header>

		<div class="space-y-6 py-2">
			<section class="space-y-2.5">
				<p id="welcome-language" class="text-sm font-semibold">
					<span class="text-muted-foreground">1 ·</span>
					{m.welcome.language}
				</p>
				<div role="radiogroup" aria-labelledby="welcome-language" class="flex gap-2">
					{#each LANGUAGES as option (option.code)}
						<button
							type="button"
							role="radio"
							lang={option.code}
							aria-checked={i18n.locale === option.code}
							class={choice}
							onclick={() => chooseLanguage(option.code)}>{option.label}</button
						>
					{/each}
				</div>
			</section>

			<section class="space-y-2.5">
				<p id="welcome-vehicle" class="text-sm font-semibold">
					<span class="text-muted-foreground">2 ·</span>
					{m.welcome.vehicle}
				</p>
				<div role="radiogroup" aria-labelledby="welcome-vehicle" class="flex gap-2">
					{#each VEHICLES as type (type)}
						<button
							type="button"
							role="radio"
							aria-checked={settings.vehicleType === type}
							class={choice}
							onclick={() => (settings.vehicleType = type)}
						>
							{type === 'ev' ? m.welcome.ev : m.welcome.reev}
						</button>
					{/each}
				</div>
				<p class="text-sm text-muted-foreground">
					{reev ? m.welcome.reevHint : m.welcome.evHint}
				</p>
			</section>

			{#if reev}
				<section class="space-y-2.5">
					<p id="welcome-petrol" class="text-sm font-semibold">
						<span class="text-muted-foreground">3 ·</span>
						{m.welcome.petrol}
					</p>
					<div role="radiogroup" aria-labelledby="welcome-petrol" class="flex gap-2">
						{#each GRADES as grade (grade)}
							<button
								type="button"
								role="radio"
								aria-checked={settings.fuelGrade === grade}
								class={choice}
								onclick={() => (settings.fuelGrade = grade)}
							>
								{m.dataPage.octane(grade)}
								<span class="block text-xs font-normal opacity-80">
									{settings.formatCurrency(
										grade === '95' ? settings.fuelPrice95 : settings.fuelPrice92
									)}
									{m.dataPage.perLitre}
								</span>
							</button>
						{/each}
					</div>
					<p class="text-sm text-muted-foreground">{m.welcome.petrolHint}</p>
				</section>
			{/if}

			<details class="group rounded-lg border">
				<summary
					class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 text-sm font-semibold"
				>
					<span>
						<span class="text-muted-foreground">{reev ? 4 : 3} ·</span>
						{reev ? m.welcome.prices : m.welcome.pricesEv}
						<span class="block text-xs font-normal text-muted-foreground">
							AC {settings.formatCurrency(settings.priceAc)} · DC {settings.formatCurrency(
								settings.priceDc
							)}
							{m.dataPage.perKwh}
						</span>
					</span>
					<ChevronDownIcon class="size-4 shrink-0 transition-transform group-open:rotate-180" />
				</summary>
				<div class="space-y-3 border-t px-4 py-4">
					<p class="text-sm text-muted-foreground">{m.welcome.pricesHint}</p>
					{#each [{ id: 'welcome-ac', label: m.dataPage.priceAc, unit: m.dataPage.perKwh, value: settings.priceAc, set: (v: number) => (settings.priceAc = v) }, { id: 'welcome-dc', label: m.dataPage.priceDc, unit: m.dataPage.perKwh, value: settings.priceDc, set: (v: number) => (settings.priceDc = v) }, ...(reev ? [{ id: 'welcome-fuel', label: m.dataPage.fuelPrice(settings.fuelGrade), unit: m.dataPage.perLitre, value: settings.fuelPrice, set: (v: number) => (settings.fuelGrade === '95' ? (settings.fuelPrice95 = v) : (settings.fuelPrice92 = v)) }] : [])] as row (row.id)}
						<div class="flex items-center justify-between gap-3">
							<Label for={row.id} class="text-sm">{row.label}</Label>
							<div class="flex items-center gap-2">
								<Input
									id={row.id}
									type="number"
									inputmode="decimal"
									step="0.01"
									min="0"
									class="h-11 w-24 text-base tabular-nums"
									value={row.value}
									oninput={setPrice(row.set)}
								/>
								<span class="w-20 text-xs text-muted-foreground">{row.unit}</span>
							</div>
						</div>
					{/each}
				</div>
			</details>

			<p class="text-xs leading-relaxed text-muted-foreground">{m.welcome.privacy}</p>
		</div>

		<Dialog.Footer>
			<Button size="lg" class="h-11 w-full text-base sm:w-auto" onclick={finish}>
				{m.welcome.start}
			</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
