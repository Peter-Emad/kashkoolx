/** Words and formats shared across the app, and the frame around every page. */

export const common = {
	done: 'Done',
	cancel: 'Cancel',
	close: 'Close',
	save: 'Save',
	saving: 'Saving…',
	copy: 'Copy',
	copied: 'Copied',
	delete: 'Delete',
	remove: 'Remove',
	retry: 'Try again',
	loading: 'Loading…',
	back: 'Back',
	next: 'Next',
	previous: 'Previous',
	none: 'None',
	noReading: 'no reading',
	demoData: 'Demo data',
	sharedWithYou: 'Shared with you',
	dashboard: 'Dashboard',
	imprint: 'Imprint',
	privacy: 'Privacy',
	terms: 'Terms',
	language: 'Language',
	themeLight: 'Switch to light mode',
	themeDark: 'Switch to dark mode',
	/** Joins a short list: "a, b and c". */
	andMore: 'and more',
	andOthers: 'and others'
};

export const welcome = {
	title: (site: string) => `Welcome to ${site}`,
	lede: 'Read the data your XPeng keeps, with costs in Egyptian pounds. A few quick choices first.',
	language: 'Language',
	vehicle: 'Your XPeng',
	ev: 'Electric (EV)',
	reev: 'Range extender (EREV)',
	evHint:
		'Costs come from your charging prices. Picked wrong? Change it any time under Data & settings.',
	reevHint:
		'The petrol engine charges the battery on long drives. Pick the petrol you fill up with.',
	petrol: 'Petrol you fill up with',
	petrolHint: 'Savings are worked out against a petrol car using this grade.',
	prices: 'Charging and petrol prices',
	pricesEv: 'Charging prices',
	pricesHint:
		'These start from current Egyptian prices. Charge at home? Use the price on your electricity bill as the AC price. You can change all of this later under Data & settings.',
	privacy:
		'Your export is never uploaded or saved. The browser only remembers these choices, your language and your theme.',
	start: 'Let’s go'
};

export const format = {
	weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
	daysHours: (days: number, hours: number) => `${days} d ${hours} h`,
	units: {
		km: 'km',
		kmh: 'km/h',
		kwhPer100km: 'kWh/100 km',
		mi: 'mi',
		mph: 'mph',
		miPerKwh: 'mi/kWh'
	},
	seconds: (s: number) => `${s} s`,
	minutes: (min: number, short: boolean) => (short ? `${min}m` : `${min} min`),
	hoursMinutes: (h: number, mm: string, short: boolean) =>
		short ? `${h}h ${mm}m` : `${h} h ${mm} min`
};

export const nav = {
	home: 'Home',
	trips: 'Trips & logbook',
	tripsShort: 'Trips',
	tripsTab: 'Trips',
	logbookTab: 'Logbook',
	energy: 'Charging & battery',
	energyShort: 'Energy',
	chargingTab: 'Charging',
	batteryTab: 'Battery',
	insights: 'Insights',
	insightsOverviewTab: 'Overview',
	drivingTab: 'Driving style',
	doorsTyresTab: 'Doors & tyres',
	explorerTab: 'Signal explorer',
	privacyTab: 'What it knows',
	leaderboard: 'Leaderboard',
	leaderboardShort: 'Boards',
	data: 'Data & settings',
	dataShort: 'Data',
	sections: 'Sections',
	areaSections: (area: string) => `${area} sections`
};

export const shell = {
	yourCar: 'Your car',
	community: 'Community',
	openExport: 'Open your export',
	replay: 'Replay the highlights',
	backToStart: (site: string) => `${site} — back to the start`,
	tripsWithoutPlace: (count: number) => `${count} trips without a place`,
	madeBy: 'Made by',
	basedOn: (name: string) => `based on ${name}`,
	demoCar: 'Demo car',
	since: (label: string, date: string) => `${label} · since ${date}`,
	upTo: (date: string) => `Up to ${date}`,
	addNewer: 'Add newer data',
	dashDescription: 'Trips, charging, battery and driving style, read out of your own XPeng export.'
};

export const progress = {
	gettingStarted: 'Getting started',
	phases: {
		reading: 'Reading files',
		parsing: 'Parsing signals',
		joining: 'Lining up the timeline',
		analyzing: 'Finding patterns',
		generating: 'Building demo data',
		storing: 'Keeping a copy in this browser',
		loading: 'Reading the kept export',
		merging: 'Joining the timelines',
		packing: 'Packing the backup',
		restoring: 'Restoring from the backup',
		uploading: 'Copying to your account',
		downloading: 'Fetching from your account'
	},
	streams: {
		status: 'Doors & tyres',
		operation: 'Driving',
		power: 'Battery & power'
	},
	part: (index: number, count: number) => `Export ${index} of ${count}`,
	bytesOf: (loaded: string, total: string) => `${loaded} of ${total}`,
	local: 'Everything is happening in this browser tab. Nothing is being uploaded.'
};

export const purpose = {
	business: 'Business',
	commute: 'Commute',
	private: 'Private',
	label: 'Label'
};

export const findings = {
	whatStandsOut: 'What stands out'
};
