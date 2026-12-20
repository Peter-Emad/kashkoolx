<!--
  The opening sequence.

  One fact per screen, scroll-snapped. This exists because a dashboard answers
  questions you already have, and most of what is interesting in this export is
  something you would never have thought to ask.
-->
<script lang="ts">
	import { settings } from '#lib/state/settings.svelte.js';
	import { withBase } from '#lib/paths.js';
	import { localHref, m } from '#lib/i18n/index.svelte.js';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import Seo from '#lib/components/app/Seo.svelte';
	import LogoMark from '#lib/components/app/LogoMark.svelte';
	import { data } from '#lib/state/dataset.svelte.js';
	import type { Fact } from '#lib/data/analytics/facts.js';
	import { factText } from '#lib/i18n/facts.js';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';

	// The highlights are about the whole export, whatever range the dashboard is on.
	const stats = $derived(data.full?.derived ?? data.derived);

	/** Headlines first, then habits, then the export's own oddities. */
	const cards = $derived.by<Fact[]>(() => {
		if (!stats) return [];
		// The petrol comparison is for cars with a range extender.
		const headline = stats.facts.headline.filter(
			(fact) => fact.id !== 'petrol-savings' || settings.vehicleType === 'reev'
		);
		return [...headline, ...stats.facts.habit, ...stats.facts.quirk.slice(0, 3)];
	});

	/** Savings read green; everything else takes the next colour in turn. */
	function accentFor(fact: Fact, index: number): string {
		if (fact.id === 'petrol-savings') return '--viz-3';
		if (fact.id === 'charging-spend') return '--viz-5';
		return accents[index % accents.length];
	}

	const accents = [
		'--viz-1',
		'--viz-3',
		'--viz-2',
		'--viz-4',
		'--viz-7',
		'--viz-5',
		'--viz-8',
		'--viz-6'
	];

	let container = $state<HTMLDivElement>();
	let active = $state(0);

	onMount(() => {
		if (data.isReady || data.status === 'loading') return;
		// Opened cold: reopen the last record, or start over when there is none.
		void data.restore('/wrapped').then((ok) => {
			if (!ok) goto(withBase(localHref('/')));
		});
	});

	// Track which card is in view for the progress dots, once there are cards.
	$effect(() => {
		if (!container || cards.length === 0) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						active = Number((entry.target as HTMLElement).dataset.index ?? 0);
					}
				}
			},
			{ threshold: 0.6 }
		);
		container.querySelectorAll('[data-index]').forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});

	function scrollTo(index: number) {
		container?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<Seo title={m.wrapped.title} path="/wrapped" description={m.wrapped.description} noindex />

{#if stats}
	<div bind:this={container} class="h-svh snap-y snap-mandatory overflow-y-auto scroll-smooth">
		{#each cards as fact, index (fact.id)}
			{@const text = factText(fact)}
			<section
				data-index={index}
				class="relative flex h-svh snap-start items-center justify-center px-6"
			>
				<div
					class="pointer-events-none absolute inset-0"
					style="background: radial-gradient(70% 60% at 50% 45%, color-mix(in oklab, var({accentFor(
						fact,
						index
					)}) 26%, transparent), transparent 72%)"
					aria-hidden="true"
				></div>

				<div class="relative mx-auto max-w-2xl text-center">
					<p class="text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
						{text.kicker}
					</p>

					<p class="mt-6 flex flex-wrap items-baseline justify-center gap-3">
						<span
							class="text-8xl font-extrabold tracking-tighter tabular-nums sm:text-[11rem] sm:leading-none"
							style="color: var({accentFor(fact, index)})"
						>
							{text.value}
						</span>
						{#if text.unit}
							<span class="text-2xl font-medium text-muted-foreground sm:text-3xl">
								{text.unit}
							</span>
						{/if}
					</p>

					<p class="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-pretty text-foreground/80">
						{text.detail}
					</p>

					{#if index === cards.length - 1}
						<div class="mt-12 flex flex-col items-center gap-3">
							<Button size="lg" onclick={() => goto(withBase('/dash/overview'))}>
								{m.wrapped.exploreAll}
								<ArrowRightIcon class="size-4 rtl:-scale-x-100" />
							</Button>
							<p class="text-xs text-muted-foreground">
								{m.wrapped.exploreHint}
							</p>
						</div>
					{:else}
						<div class="mt-12 flex flex-col items-center gap-4">
							<div class="flex flex-wrap items-center justify-center gap-3">
								<Button size="lg" class="h-11" onclick={() => scrollTo(index + 1)}>
									<ArrowDownIcon class="size-4 animate-bounce" />
									{m.wrapped.keepGoing}
								</Button>
								<Button
									size="lg"
									variant="outline"
									class="h-11"
									onclick={() => goto(withBase('/dash/overview'))}
								>
									{m.wrapped.skip}
									<ArrowRightIcon class="size-4 rtl:-scale-x-100" />
								</Button>
							</div>
							<p class="text-xs text-muted-foreground tabular-nums">
								{m.wrapped.counter(index + 1, cards.length)}
							</p>
						</div>
					{/if}
				</div>
			</section>
		{/each}
	</div>

	<a
		href={withBase('/dash/overview')}
		class="fixed start-6 top-6 z-10 flex items-center gap-2.5 font-semibold tracking-tight"
		aria-label={m.wrapped.toDashboard}
	>
		<LogoMark size={28} />
		<span class="hidden sm:inline">{m.wrapped.yourHighlights}</span>
	</a>

	<!-- Progress rail, and an escape hatch for anyone who wants the data now. -->
	<div class="fixed end-6 top-6 z-10 flex items-center gap-3">
		{#if data.isDemo}
			<Badge variant="secondary">{m.wrapped.demonstration}</Badge>
		{/if}
		<Button
			variant="outline"
			size="sm"
			class="h-10"
			onclick={() => goto(withBase('/dash/overview'))}
			>{m.wrapped.skip}
			<ArrowRightIcon class="size-4 rtl:-scale-x-100" /></Button
		>
	</div>

	<div
		class="fixed end-6 top-1/2 z-10 hidden w-6 -translate-y-1/2 flex-col items-end gap-2 sm:flex"
	>
		{#each cards as fact, index (fact.id)}
			<button
				type="button"
				class="h-1.5 rounded-full transition-all"
				class:w-6={index === active}
				class:w-1.5={index !== active}
				style="background: {index === active
					? `var(${accentFor(fact, index)})`
					: 'var(--viz-grid)'}"
				aria-label={m.wrapped.goTo(factText(fact).kicker)}
				onclick={() => scrollTo(index)}
			></button>
		{/each}
	</div>
{/if}
