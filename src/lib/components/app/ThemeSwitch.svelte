<!--
  Light or dark. The choice is the one thing besides the language that the
  browser remembers; it holds no data about the car.
-->
<script lang="ts">
	import { mode, toggleMode } from 'mode-watcher';
	import { m } from '#lib/i18n/index.svelte.js';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';

	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();

	const dark = $derived(mode.current !== 'light');
	const label = $derived(dark ? m.common.themeLight : m.common.themeDark);
</script>

<button
	type="button"
	onclick={toggleMode}
	aria-label={label}
	title={label}
	class="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none {className}"
>
	{#if dark}
		<SunIcon class="size-5" aria-hidden="true" />
	{:else}
		<MoonIcon class="size-5" aria-hidden="true" />
	{/if}
</button>
