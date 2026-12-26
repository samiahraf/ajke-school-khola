# আজকে স্কুল খোলা? (ajke-school-khola)

Open it and it says whether school is open today. If it is closed, it
says why, when the next school day is, and how many days are left until
the next long break.

It is Bangla first, with an English toggle. There is nothing to type
and no account to make, and after the first open it works offline.

The dates come from the Ministry of Education's 2027 holiday list for
government and private lower-secondary, secondary, higher-secondary,
undergraduate and postgraduate institutions. The list was published on
21 December 2026 and corrected on 23 December 2026; I checked it on
26 December 2026. Friday and Saturday are the weekly holidays. Besides
those, the list has 54 holiday days: four long breaks and 18 one-day
holidays. The year's exam windows are on the page too.

## What it does not cover

This list is for Class 6 to Master's level. Primary schools and
madrasas have their own lists, so they are not in here. And if your own
school sends a notice that says something different, the notice wins
over this card.

Some dates depend on the moon: Eid-ul-Fitr, Eid-ul-Azha, Shab-e-Meraj,
Shab-e-Barat, Ashura and Eid-e-Miladunnabi. The card marks those, and
their dates can move by a day.

Two places in the list were not clear, so the card is careful there.
The Eid-ul-Azha break follows the corrected list, 15–27 May 2027. The
first list said 16 May, but 15 May is a Saturday. Eid-ul-Azha itself is
expected on 17 May, moon permitting. For the half-yearly exam, reports
disagree on the last day (11 or 22 July), so the card shows only the
start, 24 June. Your school routine decides the rest.

After 31 December 2027 the card says the 2028 list is not published
yet. It does not guess.

## Run it

Open `index.html`, or serve the folder with any static server. There is
no build step and nothing to install.

## Tests

```sh
node --test tests/calendar.test.mjs
```

The tests cover the date boundaries of every long break, the weekends,
a one-day holiday touching a weekend, the countdown, the year
rollover, and the Asia/Dhaka date.

## Sources

Ministry of Education (Secondary and Higher Education Division) 2027
holiday list, 21 December 2026, corrected 23 December 2026, as reported
by Prothom Alo and transcribed at aski.study/school/holidays. Both were
read on 26 December 2026.
