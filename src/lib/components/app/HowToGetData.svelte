<!--
  Getting the file from XPeng, step by step. This is where owners get stuck,
  not inside the app: a site in English, boxes to tick, a download that is not
  an e-mail, and a ZIP that must not be unzipped. XPeng's own button labels
  are shown as they appear there, so they can be matched on screen.
-->
<script lang="ts">
	import { m } from '#lib/i18n/index.svelte.js';
	import { buttonVariants } from '#lib/components/ui/button/index.js';
	import LogInIcon from '@lucide/svelte/icons/log-in';
	import ListChecksIcon from '@lucide/svelte/icons/list-checks';
	import DownloadIcon from '@lucide/svelte/icons/download';
	import UploadIcon from '@lucide/svelte/icons/upload';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';

	const ICONS = [LogInIcon, ListChecksIcon, DownloadIcon, UploadIcon];
</script>

<section
	id="getting-your-export"
	aria-labelledby="steps"
	class="scroll-mt-6 rounded-2xl border bg-card p-6"
>
	<h2 id="steps" class="text-lg font-semibold">{m.howto.title}</h2>
	<p class="mt-1 text-sm text-muted-foreground">{m.howto.lede}</p>

	<ol class="mt-5 space-y-5">
		{#each m.howto.steps as step, index (index)}
			{@const Icon = ICONS[index] ?? UploadIcon}
			<li class="flex gap-3.5">
				<span
					class="grid size-10 shrink-0 place-items-center rounded-full border bg-background"
					aria-hidden="true"
				>
					<Icon class="size-5" />
				</span>
				<div class="min-w-0 space-y-1.5">
					<p class="text-[15px] leading-snug font-semibold">
						<span class="text-muted-foreground tabular-nums">{index + 1}.</span>
						{step.title}
					</p>
					<p class="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
					{#if step.buttons.length}
						<p class="flex flex-wrap gap-1.5 rtl:justify-end" dir="ltr">
							{#each step.buttons as label (label)}
								<span
									class="rounded-md border bg-background px-2 py-0.5 font-mono text-xs text-foreground"
									>{label}</span
								>
							{/each}
						</p>
					{/if}
				</div>
			</li>
		{/each}
	</ol>

	<a
		href="https://www.xpeng.com/data-act"
		target="_blank"
		rel="noreferrer noopener"
		class="{buttonVariants({ size: 'lg' })} mt-6 h-11 w-full"
	>
		{m.howto.open}
		<ArrowUpRightIcon class="size-4 rtl:-scale-x-100" aria-hidden="true" />
	</a>

	<div
		class="mt-4 flex gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm leading-relaxed"
	>
		<TriangleAlertIcon class="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
		<p>{m.howto.warning}</p>
	</div>
</section>
