<!--
  A small ⓘ next to a word that needs explaining: kWh, AC and DC, regen.
  Tapping it shows one or two plain sentences; it works the same by mouse,
  keyboard and touch, which a hover-only tooltip would not.
-->
<script lang="ts">
	import * as Popover from '#lib/components/ui/popover/index.js';
	import { m } from '#lib/i18n/index.svelte.js';
	import InfoIcon from '@lucide/svelte/icons/info';

	interface Props {
		/** What is being explained, for the button's label. */
		term: string;
		text: string;
	}

	let { term, text }: Props = $props();
</script>

<Popover.Root>
	<Popover.Trigger
		class="-m-2 inline-flex size-8 shrink-0 items-center justify-center rounded-full align-middle text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
		aria-label={m.glossary.what(term)}
	>
		<InfoIcon class="size-3.5" aria-hidden="true" />
	</Popover.Trigger>
	<Popover.Content class="w-72 text-sm leading-relaxed tracking-normal normal-case">
		<p class="font-semibold">{term}</p>
		<p class="mt-1 text-muted-foreground">{text}</p>
	</Popover.Content>
</Popover.Root>
