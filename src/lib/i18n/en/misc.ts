export const range = {
	lastDays: (count: number) => `Last ${count} days`,
	short: { 'last-7': '7 days', 'last-30': '30 days', 'last-90': '90 days' } as Record<
		string,
		string
	>,
	all: 'All',
	everything: 'Everything',
	timeRange: 'Time range',
	timeRangeIs: (label: string) => `Time range: ${label}`,
	more: 'More',
	moreRanges: 'More time ranges',
	updating: 'Updating',
	showingOnly: (label: string) =>
		`Showing ${label} only. Totals and charts cover this range, not the whole export.`,
	showEverything: 'Show everything',
	recent: 'Recent',
	months: 'Months',
	years: 'Years',
	from: 'From',
	to: 'To',
	apply: 'Apply'
};

export const dropZone = {
	aria: 'Drop your export files here',
	title: 'Drop the ZIP or the CSV files here',
	hint: 'All parts at once is fine, and several months too. We sort and join them.',
	choose: 'Choose files'
};

export const moved = {
	backupFailed: 'The backup could not be written',
	somethingWrong: 'Something went wrong.',
	eyebrow: 'New address',
	/** Followed by the new address, set apart. */
	title: (site: string) => `${site} now lives at`,
	lede: 'This old address only lets you take your exports with you. The dashboard, accounts and the leaderboard are at the new one, and only the new one gets updates.',
	open: (host: string) => `Go to ${host}`,
	carryTitle: 'Bring your exports along',
	carryIntro:
		'Exports are kept per address, so the ones in this browser are invisible from the new one until you move them.',
	steps: (host: string) => [
		{ title: 'Back up', detail: 'Writes every export kept here into one file.' },
		{ title: `Open ${host}`, detail: 'The same app, at its new home.' },
		{
			title: 'Drop the file in',
			detail: 'Onto the start page there. Everything comes back as it was.'
		}
	],
	kept: (count: number, size: string) =>
		count === 1 ? `One export kept here, ${size}.` : `${count} exports kept here, ${size}.`,
	notKept: 'Nothing is kept in this browser, so there is nothing to carry over.',
	unavailable: 'This browser’s storage could not be read, so there is nothing to back up here.',
	backUp: 'Back up everything'
};

export const offline = {
	update: 'A newer version is available',
	updateDetail:
		'Reload to use it. Whatever is open now will have to be dropped in again afterwards.',
	reload: 'Reload',
	ready: 'Ready to work offline',
	readyDetail:
		'The app is now stored in this browser and opens without a connection. Your exports are not: drop them in again each time.'
};

/** Notices raised by the stores rather than by a page. */
export const notices = {
	nothingRecorded: 'Nothing was recorded then',
	tooLittle: (label: string) => `${label} holds too little data to show on its own.`,
	rangeFailed: 'That range could not be shown',
	somethingWrong: 'Something went wrong.',
	notKept: 'Nothing is saved',
	// The reason is a technical one; KashkoolX never saves, so it is not shown.
	notKeptDetail: (_reason: string) =>
		'Your export is read in this tab only. Close the tab and it is gone from this device.',
	kept: 'Kept in this browser',
	keptDetail:
		'This export is now stored on your device, so you can reopen it without dropping the files in again. Remove it whenever you like from the start page.',
	notCopied: 'This export was not copied to your account',
	restored: (count: number) => (count === 1 ? 'Restored one export' : `Restored ${count} exports`),
	restoredSkipped: (count: number) => `${count} could not be read by this version of the app.`,
	restoredListed: 'They are listed below, ready to open.',
	candidateOne: (board: string | null, rank: number) =>
		`Your ${board ? board.toLowerCase() : 'trip'} would be #${rank} this month`,
	candidateMany: (count: number) => `${count} of your trips would make this month’s boards`,
	candidateDetail:
		'Nothing has been published. Have a look and decide whether to put your name to it.',
	see: 'See',
	logbookUnreadable: 'The logbook could not be read from this browser.'
};

export const loadErrors = {
	notExport: "This doesn't look like your XPeng data file",
	notExportNamed: (name: string) => `“${name}” isn't part of an XPeng data export`,
	notExportHint:
		'Drop the ZIP exactly as it downloaded from xpeng.com/data-act. Don’t unzip it, rename it, or send it through WhatsApp first: that can change the files.',
	empty: 'The file is empty, or the download did not finish',
	emptyHint:
		'Download the ZIP again from xpeng.com/data-act. The download link works for seven days.',
	twoCars: 'These files are from two different cars',
	twoCarsHint: 'Open each car’s files on their own.',
	backup: 'This is a backup from another app, not an XPeng export',
	generic: 'The file could not be read',
	genericHint:
		'Download the ZIP again from xpeng.com/data-act and drop it in as it is. If it still fails, tell us on GitHub.',
	partial: 'Some of your data is missing',
	partialHint:
		'The export was requested without every data category, so some pages will stay empty. Next time, tick “Select all” on xpeng.com/data-act.'
};

/** Asking for a bug report; see `#lib/report`. */
export const report = {
	title: 'Something went wrong',
	detail:
		'This looks like a bug in KashkoolX. Reporting it on GitHub helps get it fixed. You see the report before anything is sent.',
	action: 'Report',
	link: 'Report this problem on GitHub'
};

export const errors = {
	unreachable: 'KashkoolX could not be reached.',
	checkConnection: 'Check your connection and try again.',
	server: 'Something went wrong on the server.',
	fetch: 'That could not be fetched from your account.',
	localStore: 'The local store could not be read.',
	linkRequest: 'The link could not be requested.',
	saveFailed: 'That could not be saved.',
	noLogbookNote: 'There is no logbook open to keep this note in.',
	noLogbookNotes: 'There is no logbook open to keep these notes in.'
};
