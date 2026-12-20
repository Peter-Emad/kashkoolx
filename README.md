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
prices, and a comparison with petrol for range-extender cars.

**Nothing is uploaded and nothing is saved.** The export is read inside the
page and lives in the tab's memory: close the tab and it is gone. There are no
accounts, no server and no analytics — the site is static files on GitHub
Pages, built from this repository.

## What it looks like

All screenshots use the built-in demonstration month, so no real vehicle
appears in them.

![The welcome screen: language, car type, petrol grade and prices](docs/screenshots/welcome.jpg)

A first visit asks for the language, whether the car is battery-only (EV) or
has a petrol range extender (EREV), and for EREV the petrol you fill up with.
Prices can be adjusted right there, or later under Data & settings.

![The start page: drop the ZIP, or try the demo month](docs/screenshots/landing.jpg)

![What the month cost: charging at AC and DC prices against octane 95](docs/screenshots/costs.jpg)

Charging is costed session by session — AC at one price, DC at another — and,
for range-extender cars, set against a petrol car on the same distance, month
by month.

![The trip list with each trip's cost and cost per 100 km](docs/screenshots/trips.jpg)

![The opening highlights: what you saved against petrol](docs/screenshots/savings.jpg)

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
- **Petrol comparison for range-extender cars:** octane 95 (EGP 26.50) or 92
  (EGP 24.50) per litre, the prices from 10 December 2026, against a petrol car
  using 8 L/100 km — every figure editable.
- **Cost per trip and per 100 km** in the trip list, a **monthly cost table**,
  and the savings in the opening highlights.
- **Range-extender trips** where the battery gained energy overall are marked
  `REx` instead of showing negative consumption. The export carries no fuel
  signal, so petrol the range extender burned is not in the costs.
- **A Friday–Saturday weekend**, and a demo month shaped on real Cairo driving:
  short trips in slow traffic, evenings out, a run to the coast with a DC stop.
- **Nothing saved:** exports and trip notes stay in memory. The browser
  remembers settings only — language, theme, car type, petrol grade and prices.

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
