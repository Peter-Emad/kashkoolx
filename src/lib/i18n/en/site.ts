/** The public pages around the app: features and FAQ, and the links between them. */

export const site = {
	features: 'Features',
	faq: 'FAQ',
	guides: 'Guides',
	readExport: 'Read your export',
	/** The landing page's title after the site name, and its meta description. */
	tagline: 'XPeng data viewer for Egypt: trips, charging costs & logbook',
	description:
		'KashkoolX turns your XPeng data export into trips, charging costs in Egyptian pounds, battery health and driving style, in Arabic or English. Read in your browser — nothing is uploaded or saved.'
};

export const featuresPage = {
	title: 'Features',
	description:
		'Everything KashkoolX makes of an XPeng data export: trips, charging costs at Egyptian AC and DC prices, battery, driving style and a trip logbook.',
	eyebrow: 'Features',
	headline: 'Everything the export can tell you.',
	lede: 'The file XPeng sends is raw signals and nothing else: no trips, no charging sessions, no summary. All of it is worked out in your browser.',
	groups: [
		{
			title: 'Read the month',
			items: [
				{
					title: 'Every trip, second by second',
					body: 'Speed, power and state of charge for each journey, next to the list so the next trip is a keypress away. Hovering any chart reads out that instant in all of them.'
				},
				{
					title: 'Charging sessions',
					body: "Found from the plug's power signal and joined across the naps the car takes mid-charge. Each one is marked AC or DC, and energy is integrated from pack voltage and current, so regeneration is never mistaken for charging."
				},
				{
					title: 'Battery behaviour',
					body: 'Standby drain while parked, the range a full charge really gives, and your charge limit and charging schedule — reported only when the data shows them.'
				},
				{
					title: 'Driving style',
					body: 'Every second of driving placed by the forces on the car in a g-g diagram, beside speed and pedal histograms and your hardest braking.'
				},
				{
					title: 'Doors and tyres',
					body: 'Door openings by weekday and hour, which redraw your routine without a single location. Tyre pressures per wheel, which follow the weather.'
				},
				{
					title: 'What the file knows about you',
					body: 'A plain account of what the export gives away about your daily life — none of which needs a map coordinate.'
				},
				{
					title: 'Signal explorer',
					body: 'Any column in the export, plotted. Signals the app has never heard of are parsed and plottable too.'
				},
				{
					title: 'Any time range',
					body: 'Narrow everything to the last week, a month, a year or dates you pick. Trip and charging lists download as CSV, spreadsheet or PDF.'
				}
			]
		},
		{
			title: 'What it costs, in pounds',
			items: [
				{
					title: 'AC and DC priced separately',
					body: 'Every session is costed at its own price: AC for slow charging at home or a public AC charger, DC for fast charging. Both start from current Egyptian public charging prices.'
				},
				{
					title: 'Range-extender cars',
					body: 'The export has no petrol data. Enter what you spent on petrol for the period, and the total covers charging and petrol together.'
				},
				{
					title: 'Your own prices',
					body: 'Charge at home, or pay a different network? Change any price under Data, and every cost on the dashboard follows.'
				}
			]
		},
		{
			title: 'Keep a logbook',
			items: [
				{
					title: 'Where, why, and a note',
					body: 'The export has no location data, so each trip takes an origin, a destination, a purpose and a comment from you.'
				},
				{
					title: 'Type a place once',
					body: 'Where the last trip ended is offered as where this one starts. Beyond that, suggestions come from trips you labelled: same distance, same hour, the way back.'
				},
				{
					title: 'Ready to hand over',
					body: 'The logbook downloads as CSV, spreadsheet or PDF for the range on screen, with what each trip cost. Download it before you close the tab: nothing is saved.'
				}
			]
		},
		{
			title: 'Private by design',
			items: [
				{
					title: 'Nothing uploaded, nothing saved',
					body: 'The export is read in this tab and lives only in its memory. Close the tab and it is gone from the device.'
				},
				{
					title: 'One continuous record',
					body: 'Drop several months in at once and they join into a single timeline. Where two overlap the newer wins, and days no export covers are marked unrecorded.'
				},
				{
					title: 'Open source',
					body: 'Static files on GitHub Pages, built in the open. No accounts, no server, no analytics.'
				},
				{
					title: 'Works offline',
					body: 'After the first visit the app opens without a connection, and installs as an app from the browser menu.'
				}
			]
		}
	],
	ctaTitle: 'See it with your own month',
	ctaBody: 'No export yet? The demo month shows every feature on a generated car.'
};

export const faqPage = {
	title: 'FAQ',
	description:
		'Questions about KashkoolX: getting your XPeng data export in Egypt, privacy, charging prices, combining months and the logbook.',
	eyebrow: 'FAQ',
	headline: 'Questions, answered.',
	lede: 'Something missing?',
	contact: 'Ask on',
	groups: [
		{
			title: 'Getting your data',
			items: [
				{
					q: 'How do I get my export?',
					a: [
						'Log in at xpeng.com/data-act with the XPeng account your car is linked to, select all data and the last 30 days, and send the request. The ZIP is usually ready to download within minutes, for seven days. Owners with cars registered in Egypt can request it too. [The request guide](/guides/request-xpeng-data) goes through it step by step.'
					]
				},
				{
					q: 'Which files does KashkoolX need?',
					a: [
						'The CSV files in that ZIP — driving status, driving operation and power & energy. Long months spill into extra parts. Drop the ZIP as downloaded, or all the files at once.'
					]
				},
				{
					q: 'What is in the XPeng data export?',
					a: [
						'Raw signals at one sample a second while the car is awake: speed, acceleration, steering, pedals, motors, battery, charging, doors, windows and tyre pressures. There are no locations. [The export format guide](/guides/xpeng-export-format) lists every file and column.'
					]
				},
				{
					q: 'Which XPeng models does it work with?',
					a: [
						'KashkoolX reads the export format rather than a list of models: if your files are named like DA…_dwd_opp_gdpr_veh_driving_status_di.csv, it opens them, and it takes the model name from the file itself.'
					]
				},
				{
					q: 'Why does an export only cover thirty days?',
					a: [
						'XPeng hands out a rolling thirty days per request, and an older month cannot be requested later. Ask again every month, keep the ZIP files, and drop them in together to see one long record.'
					]
				},
				{
					q: 'Can I try it without an export?',
					a: [
						'Yes. The demo month is generated in your browser, with commutes, a weekend trip, home AC charging and a DC fast-charging stop.'
					]
				}
			]
		},
		{
			title: 'Prices',
			items: [
				{
					q: 'Where do the charging prices come from?',
					a: [
						'They start from the public charging prices of Infinity EV, which publishes its rates: EGP 3.97 per kWh on AC and EGP 7.67 on DC, in force since 5 April 2026. Other networks and home electricity cost differently, so change them under Data to match what you pay.'
					]
				},
				{
					q: 'My XPeng has a range extender. Is the petrol included?',
					a: [
						'Not automatically: the export has no fuel data at all — no fuel level, litres or engine signal. Enter what you spent on petrol for the period on the home page, and the total shows charging and petrol together. Trips where the engine charged the battery are marked REx.'
					]
				},
				{
					q: 'I charge at home. Which price should I use?',
					a: [
						'The price per kWh on your electricity bill, as the AC price. Home tariffs in Egypt rise with how much the household uses each month, so the bracket you usually land in is the honest number.'
					]
				}
			]
		},
		{
			title: 'Privacy',
			items: [
				{
					q: 'Is my export uploaded anywhere?',
					a: [
						'No. The files are read by a worker inside the page. There is no server and no account, so there is nowhere to upload them to.'
					]
				},
				{
					q: 'Is anything saved on my device?',
					a: [
						'No. The export lives in the tab’s memory only and is gone when you close it. The browser only remembers settings: your language, light or dark theme, car type and charging prices.'
					]
				},
				{
					q: 'Does the export contain my locations?',
					a: [
						'No, there is no location data in it at all. That is why the logbook asks you where a trip went. The door and charging signals still reveal a lot about your routine; the app shows you what.'
					]
				},
				{
					q: 'What about the vehicle identification number?',
					a: [
						'It is on every row of the export. The app keeps it masked unless you ask to see it, so screenshots are safe to share. Never send the export file itself to anyone.'
					]
				}
			]
		},
		{
			title: 'Using it',
			items: [
				{
					q: 'Can I combine several months?',
					a: [
						'Yes. Drop several exports from the same car in at once and they open as one timeline. Where two overlap the newer one wins, and gaps no export covers are marked unrecorded rather than counted as days parked.'
					]
				},
				{
					q: 'Will my notes still be there next time?',
					a: [
						'No: nothing is saved. Download the logbook as CSV, spreadsheet or PDF before you close the tab.'
					]
				},
				{
					q: 'Does it work offline?',
					a: [
						'Yes, after the first visit, and the browser can install the app in a window of its own. Your export is dropped in again each time.'
					]
				},
				{
					q: 'Why is my charge limit or charging schedule missing?',
					a: [
						'They are only reported when the data shows them clearly. A car that always charges to full has no limit to report.'
					]
				}
			]
		},
		{
			title: 'About',
			items: [
				{
					q: 'What does it cost?',
					a: ['Nothing. KashkoolX is free and open source under the MIT licence.']
				},
				{
					q: 'Who made it?',
					a: [
						'KashkoolX is made for XPeng owners in Egypt and built on [LogbooX](https://github.com/schliflo/logboox), the open-source viewer by schliflo. It adds Arabic, Egyptian charging prices, and leaves out the accounts.'
					]
				},
				{
					q: 'What is the EU Data Act?',
					a: [
						'An EU regulation, applicable since 12 September 2025, that gives the users of connected products such as cars the right to the data those products generate — free of charge and machine-readable. [The Data Act guide](/guides/eu-data-act-car-data) explains what that means for drivers.'
					]
				},
				{
					q: 'Is this an XPeng app?',
					a: [
						'No. KashkoolX is an independent project, not affiliated with or endorsed by XPeng. It reads the export XPeng provides under the EU Data Act.'
					]
				}
			]
		}
	]
};
