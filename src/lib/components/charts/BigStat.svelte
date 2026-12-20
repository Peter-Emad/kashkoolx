<!--
  A single number with its label and context.

  Used wherever one figure is the answer, which is often better than a chart:
  "2,953 km" needs no axes. The value carries the emphasis, the label sits
  above it in muted ink, and any supporting sentence goes below.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Explain from '#lib/components/app/Explain.svelte';

	interface Props {
		kicker: string;
		value: string;
		unit?: string;
		detail?: string;
		accent?: string;
		/** A plain explanation of the kicker's term, behind an ⓘ. */
		explain?: string;
		size?: 'sm' | 'md' | 'lg';
		children?: Snippet;
		class?: string;
	}

	let {
		kicker,
		value,
		unit,
		detail,
		accent = '--viz-1',
		explain,
		size = 'md',
		children,
		class: className = ''
	}: Props = $props();

	const valueSize = {
		sm: 'text-3xl sm:text-4xl',
		md: 'text-4xl sm:text-5xl',
		lg: 'text-6xl sm:text-8xl'
	} as const;
</script>

<div class="flex flex-col gap-2 {className}">
	<span class="inline-flex items-center gap-1.5 eyebrow">
		{kicker}
		{#if explain}<Explain term={kicker} text={explain} />{/if}
	</span>
	<span class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
		<span
			class="leading-none font-bold tracking-tight tabular-nums {valueSize[size]}"
			style="color: var({accent})"
		>
			{value}
		</span>
		{#if unit}
			<span class="text-sm font-medium whitespace-nowrap text-muted-foreground">{unit}</span>
		{/if}
	</span>
	{#if detail}
		<p class="text-sm leading-relaxed text-muted-foreground">{detail}</p>
	{/if}
	{@render children?.()}
</div>
