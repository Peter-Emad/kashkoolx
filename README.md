# KashkoolX · كشكولX

**See what your XPeng records — trips, charging costs in Egyptian pounds,
battery and driving style — in Arabic or English, right in your browser.**

**اعرف عربيتك XPeng بتسجل إيه: المشاوير، وتكلفة الشحن بالجنيه، والبطارية،
وأسلوب السواقة — بالعربي أو الإنجليزي، وكله جوه المتصفح.**

👉 **<https://peter-emad.github.io/kashkoolx>**

KashkoolX reads the vehicle data export XPeng hands owners under the EU Data
Act, including owners with cars registered in Egypt. It is built on
[LogbooX](https://github.com/schliflo/logboox) by schliflo, and adapted for
Egypt: Egyptian Arabic with a right-to-left layout, costs at Egyptian charging
prices, and a simple, step-by-step start for people seeing their car data for
the first time.

**Nothing is uploaded and nothing is saved.** The export is read inside the
page and lives in the tab's memory: close the tab and it is gone. There are no
accounts, no server and no analytics — the site is static files on GitHub
Pages, built from this repository.

## What it looks like

All screenshots use the built-in demonstration month, so no real vehicle
appears in them.

![The welcome screen in Arabic: language, car type and charging prices](docs/screenshots/welcome.jpg)

A first visit asks for the language (Arabic browsers start in Arabic) and
whether the car is battery-only (EV) or has a petrol range extender (EREV).
Charging prices can be adjusted right there, or later under Data & settings.

![The start page, with the steps for getting the file from XPeng](docs/screenshots/landing.jpg)

The start page walks through getting the file from xpeng.com/data-act, with
XPeng's own button labels, and warns not to unzip or share it.

![What you spent on charging: a carousel of cards for the period on screen](docs/screenshots/costs.jpg)

The dashboard opens with what the period on screen cost: the total, the cost
per 100 km and per day, the share on DC, and the priciest charge. EREV owners
can add what they spent on petrol to see both together.

![The trip list with each trip's cost and cost per 100 km](docs/screenshots/trips.jpg)

![A highlight: what you spent on charging this month](docs/screenshots/highlight-spent.jpg)

![The dashboard in Arabic, right to left](docs/screenshots/arabic.jpg)

<img src="docs/screenshots/mobile-arabic.jpg" alt="The Arabic dashboard on a phone" width="320">

## Getting your data

1. Log in at [xpeng.com/data-act](https://www.xpeng.com/data-act) with the
   XPeng account your car is linked to.
2. Select every data category and the last 30 days, and send the request.
3. Download the ZIP when it is ready — usually within minutes; the link lasts
   seven days.
4. Drop the ZIP, as downloaded, on the start page.

XPeng only gives out a rolling thirty days, and an older month cannot be
requested later, so request it every month and keep the ZIP files. Dropped in
together, several months join into one record.

## What KashkoolX adds to LogbooX

- **Egyptian Arabic**, with a right-to-left layout, the Cairo typeface, Arabic
  units, and English one click away.
- **Costs in Egyptian pounds.** AC and DC charging are priced separately,
  starting from Infinity EV's public prices (EGP 3.97 and EGP 7.67 per kWh from
  5 April 2026). Charging at home? Enter the price on your electricity bill as
  the AC price.
- **Range-extender (EREV) cars:** the export carries no fuel data at all — no
  fuel level, litres or engine signal — so petrol can't be read from it. Owners
  can enter what they spent on petrol for the period, and trips where the
  engine charged the battery are marked `REx` instead of showing negative
  consumption.
- **Spending first:** a carousel of what the period cost opens the dashboard;
  cost per trip and per 100 km in the trip list; a monthly cost table; and
  what you spent in the opening highlights, which can be skipped at any point.
- **Plain language:** tap-to-read explanations of kWh, AC/DC and consumption,
  a glossary in the FAQ, and clear Arabic or English advice when a file
  won't open.
- **A Friday–Saturday weekend**, and a demo month shaped on real Cairo driving:
  short trips in slow traffic, evenings out, a run to the coast with a DC stop.
- **Nothing saved:** exports and trip notes stay in memory. The browser
  remembers settings only — language, theme, car type and charging prices.

Left out from LogbooX: accounts, cloud copies, reminder e-mails, share links,
the API and the leaderboards, all of which need a server.

## Running it

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm test         # unit tests
pnpm check        # types
BASE_PATH=/kashkoolx pnpm build   # the static site, as GitHub Pages serves it
```

Pushing to `main` runs the checks and publishes the site through
[`.github/workflows/pages.yml`](.github/workflows/pages.yml). Every internal
link goes through `src/lib/paths.ts`, so the app works at the root in
development and under `/kashkoolx` on Pages.

Never commit a real export: every row carries the car's VIN. The
`.samples/` folder is git-ignored for local testing.

## Credits and licence

Built on [LogbooX](https://github.com/schliflo/logboox) by Florian
Schlittenbauer (schliflo) — the parser, analytics and dashboard are his work.
MIT, see [LICENSE](LICENSE). Not affiliated with, or endorsed by, XPeng.
