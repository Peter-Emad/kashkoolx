<script lang="ts">
	import { withBase, unbase } from '#lib/paths.js';
	import './layout.css';
	import 'uplot/dist/uPlot.min.css';
	import { ModeWatcher } from 'mode-watcher';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	import OfflineSupport from '#lib/components/app/OfflineSupport.svelte';
	import Welcome from '#lib/components/app/Welcome.svelte';
	import { restorePrefs, settings, storePrefs } from '#lib/state/settings.svelte.js';
	import MovedPage from '#lib/components/app/MovedPage.svelte';
	import { page } from '$app/state';
	import { untrack } from 'svelte';
	import { applyLocale, restoreLocale, storeLocale, type Locale } from '#lib/i18n/index.svelte.js';
	import { isLocalizedRoute } from '#lib/i18n/paths.js';
	import geistLatin from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url';
	import {
		AUTHOR,
		AUTHOR_URL,
		MOVED_TO,
		SITE_DESCRIPTION,
		SITE_NAME,
		SITE_URL,
		REPO_URL,
		UPSTREAM_URL,
		absolute
	} from '#lib/seo.js';

	let { children } = $props();

	// A superseded deployment is export-only: every page but the legal ones
	// becomes the pointer at the new address.
	const superseded = $derived(MOVED_TO && !unbase(page.url.pathname).startsWith('/legal'));

	// The public pages are in the language of their address. It is set before
	// anything renders, so each prerendered page — they all share this module —
	// is in its own language and hydration finds the same text.
	function addressLocale(): Locale | null {
		if (!isLocalizedRoute(page.route.id)) return null;
		return page.params.lang === 'ar' ? 'ar' : 'en';
	}
	applyLocale(addressLocale() ?? 'en');

	// Moving between the public pages, the address keeps deciding.
	$effect.pre(() => {
		const next = addressLocale();
		if (next) untrack(() => applyLocale(next));
	});

	// Everywhere else the stored choice applies, after hydration, so the
	// prerendered English and the first client render agree; leaving the
	// public pages hands the language back to it.
	$effect(() => {
		const fromAddress = addressLocale();
		// Arriving on /ar keeps the dashboard in Arabic too.
		if (fromAddress) untrack(() => storeLocale(fromAddress));
		else untrack(restoreLocale);
	});

	// Preferences from an earlier visit, then kept in step with every change.
	let prefsReady = $state(false);
	$effect(() => {
		untrack(restorePrefs);
		prefsReady = true;
	});
	$effect(() => {
		if (!prefsReady) return;
		// Read every field, so a change to any of them stores them all.
		void [
			settings.onboarded,
			settings.vehicleType,
			settings.fuelGrade,
			settings.priceAc,
			settings.priceDc,
			settings.fuelPrice95,
			settings.fuelPrice92,
			settings.litresPer100km
		];
		untrack(storePrefs);
	});

	// Describes the app to search engines as what it is: a free, install-free
	// tool that runs in the browser. Serialised here because Svelte will not
	// take a nested <script> tag in markup.
	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebApplication',
				name: SITE_NAME,
				alternateName: 'كشكولX',
				description: SITE_DESCRIPTION,
				applicationCategory: 'UtilitiesApplication',
				applicationSubCategory: 'Vehicle data viewer',
				operatingSystem: 'Any browser',
				browserRequirements: 'Requires JavaScript and Web Workers',
				inLanguage: ['en', 'ar'],
				isAccessibleForFree: true,
				license: 'https://opensource.org/licenses/MIT',
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'EGP' },
				featureList: [
					'Reads the XPeng EU Data Act export (CSV or ZIP) in the browser, without uploading it',
					'Trips second by second: speed, power and state of charge',
					'Charging sessions with energy integrated from pack voltage and current',
					'Battery standby drain and real-world range',
					'Driving style g-g diagram',
					'Driving logbook draft as PDF, spreadsheet or CSV',
					'Combines monthly exports into one continuous record',
					'Works offline'
				],
				about: { '@type': 'Brand', name: 'XPeng' },
				author: { '@type': 'Person', name: AUTHOR, url: AUTHOR_URL },
				sameAs: [REPO_URL, UPSTREAM_URL],
				...(SITE_URL ? { url: SITE_URL } : {}),
				...(absolute('/og.png') ? { image: absolute('/og.png') } : {})
			},
			{
				'@type': 'WebSite',
				name: SITE_NAME,
				description: SITE_DESCRIPTION,
				inLanguage: ['en', 'ar'],
				publisher: { '@type': 'Person', name: AUTHOR, url: AUTHOR_URL },
				...(SITE_URL ? { url: SITE_URL } : {})
			}
		]
	});
</script>

<svelte:head>
	<!-- Otherwise found only once the stylesheet has arrived. -->
	<link
		rel="preload"
		href={withBase(geistLatin)}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link rel="icon" href={withBase('/favicon.svg')} type="image/svg+xml" />
	<link rel="icon" href={withBase('/favicon.ico')} sizes="32x32" />
	<link rel="apple-touch-icon" href={withBase('/apple-touch-icon.png')} />
	<link rel="manifest" href={withBase('/site.webmanifest')} />
	<meta name="color-scheme" content="dark light" />
	<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
	<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#121215" />
	<meta name="author" content={AUTHOR} />
	<meta name="application-name" content={SITE_NAME} />
	{@html `<script type="application/ld+json">${structuredData}<\/script>`}
</svelte:head>

{#if prefsReady && !settings.onboarded}
	<Welcome />
{/if}

<!-- Dark by default: the charts were stepped for a dark surface first. -->
<ModeWatcher defaultMode="dark" />
<!-- Lifted on phones, clear of the dashboard's tab bar. -->
<Toaster mobileOffset={{ bottom: 'calc(4.5rem + env(safe-area-inset-bottom))' }} />
<OfflineSupport />

{#if superseded}
	<MovedPage />
{:else}
	{@render children()}
{/if}
