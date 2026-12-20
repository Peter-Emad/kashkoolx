export const howto = {
	title: 'Getting your file from XPeng',
	lede: 'About five minutes, on your phone or a computer. XPeng’s site is in English; the buttons to look for are shown below each step.',
	steps: [
		{
			title: 'Log in at xpeng.com/data-act',
			body: 'Use the same XPeng account as the app your car is linked to: e-mail, phone number or Google.',
			buttons: ['Get my data']
		},
		{
			title: 'Pick all the data and the last 30 days',
			body: 'Under your car, go to the download, tick every category with “Select all”, choose 30 days, and send the request.',
			buttons: ['Go to download', 'Select all']
		},
		{
			title: 'Download the ZIP when it is ready',
			body: 'Usually a few minutes. It appears on the same page under recent activity, not by e-mail, and the link works for seven days.',
			buttons: ['Recent activity', 'Download']
		},
		{
			title: 'Drop it here',
			body: 'Come back to this page and choose the ZIP, exactly as it downloaded.',
			buttons: []
		}
	],
	open: 'Open xpeng.com/data-act',
	warning:
		'Don’t unzip the file, rename it, or send it over WhatsApp first. And never share it: every line carries your car’s VIN.'
};

export const landing = {
	howTo: 'How to get your data',
	leaderboard: 'Leaderboard',
	promise: 'Nothing leaves this browser, and nothing is saved',
	headline: 'Your car has been keeping',
	headlineAccent: 'a very detailed diary.',
	lede: 'Drop in the export XPeng sends under the EU Data Act. You get your trips, charging and what it cost in pounds, your battery, and how much you saved against petrol.',
	demo: 'Try it with a demo month',
	noExport: 'No file yet? Here’s how to get it in five minutes',
	welcome: 'Welcome back',
	daysRecorded: (count: number) => (count === 1 ? 'day recorded' : 'days recorded'),
	demoCar: 'The demonstration car, ',
	open: 'Open my dashboard',
	joinOn: 'Drop newer files in and they join on by themselves.',
	gettingExport: 'Getting your export',
	requestAt: 'Request it at',
	steps: [
		'Select all data and the last 30 days, then download the ZIP when it is ready — usually within minutes.',
		'Drop it here. Ask again every month to build a longer record.'
	],
	imported: (count: number) => `Imported files (${count})`,
	teasers: {
		eyebrow: "What's inside the file",
		title: 'Thirty days, one sample a second.',
		lede: 'Everything below is the demo month. Yours is already sitting in your export.',
		openDemo: 'Open the demo',
		wrapped: {
			title: 'Your month, told back to you',
			body: 'Reading the files ends in a full-screen run of findings, one per screen: the things you would not have thought to ask for.'
		},
		grip: {
			title: 'How much grip you used',
			body: 'Every second of driving placed by the forces on the car. Careful driving fills a narrow cross; the outer ring is where grip runs out.'
		},
		trip: {
			title: 'Every trip, second by second',
			body: 'Speed, pedal, steering and braking at one sample a second — enough to replay individual manoeuvres, not just journeys.'
		},
		charging: {
			title: 'What charging really costs',
			body: 'Sessions found automatically, energy integrated from pack voltage and current, and what each one cost in pounds at AC or DC prices.',
			peak: (power: string) => `peak ${power}`
		},
		logbook: {
			title: 'A logbook ready to file',
			body: 'The export has no locations, so you add where each trip went and why, one keypress at a time. Then download it as a PDF, a spreadsheet or a CSV.',
			places: ['Office → Home', 'Home → Client visit', 'Home → The lake']
		},
		routine: {
			title: 'The routine you never told anyone',
			body: 'Door openings alone redraw your week: when you leave, when you return, and the days you never went out.'
		},
		boards: {
			title: 'A board for every bragging right',
			body: 'Fastest charge, longest drive, hardest launch and more. Sign in to claim a place each month; nothing is published until you say so.',
			cta: 'See the boards'
		}
	},
	about: {
		title: 'A viewer for the XPeng data export',
		body: [
			'KashkoolX is a free, open-source viewer for the vehicle data XPeng hands out under the EU Data Act, made for owners in Egypt and built on the open-source LogbooX. The export is up to three CSV files of raw signals — a month is about 340 MB and 3.6 million rows, with no trips, no charging sessions and no locations in it. KashkoolX reads them in your browser and works out the rest: every trip second by second, charging sessions with what they cost at AC and DC prices in pounds, how that compares with octane 92 or 95, standby drain and real-world range, driving style, and a trip log to download as PDF, spreadsheet or CSV.',
			'New to the export? Read [how to request your XPeng data](/guides/request-xpeng-data), [what the files contain](/guides/xpeng-export-format), [what the EU Data Act gives you](/guides/eu-data-act-car-data) and [how to draft a logbook from it](/guides/xpeng-driving-logbook).'
		]
	},
	privacyTitle: 'Nothing leaves this tab, and nothing stays behind',
	privacyOne:
		"The files are read by a worker inside this page — no upload, no analytics, nothing that travels. Nothing is saved either: the export lives in this tab's memory, and closing the tab clears it. Your vehicle identification number appears on every row of the export; here it stays masked unless you ask to see it.",
	privacyTwo:
		'There are no accounts and no server. KashkoolX is a set of static files on GitHub Pages, built in the open from its source code, so anyone can check what it does.',
	openSource: 'Open source under the',
	licence: 'MIT licence',
	notAffiliated: '. Based on LogbooX. Not affiliated with XPeng.'
};
