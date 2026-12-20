<!--
  The foot of the public pages: authorship, licence, the other pages, in the
  language being read where they have one, and the language itself.
-->
<script lang="ts">
	import { withBase } from '#lib/paths.js';
	import { localHref, m } from '#lib/i18n/index.svelte.js';
	import MadeBy from './MadeBy.svelte';
	import { REPO_URL } from '#lib/seo.js';
	import LocaleSwitch from './LocaleSwitch.svelte';

	const links = $derived(
		[
			{ href: '/features', label: m.site.features },
			{ href: '/guides', label: m.site.guides },
			{ href: '/faq', label: m.site.faq }
		].map((link) => ({ ...link, href: localHref(link.href) }))
	);
</script>

<footer
	class="relative flex flex-wrap items-center gap-x-6 gap-y-2 border-t px-4 py-5 text-xs text-muted-foreground sm:px-8 lg:px-12"
>
	<MadeBy />
	<p class="me-auto">
		{m.landing.openSource}
		<a
			href="{REPO_URL}/blob/main/LICENSE"
			class="underline underline-offset-4 hover:text-foreground"
			target="_blank"
			rel="noreferrer noopener">{m.landing.licence}</a
		>{m.landing.notAffiliated}
	</p>
	{#each links as link (link.href)}
		<a href={withBase(link.href)} class="underline underline-offset-4 hover:text-foreground"
			>{link.label}</a
		>
	{/each}
	<LocaleSwitch />
</footer>
