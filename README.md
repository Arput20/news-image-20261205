# The world in one day — 5 December 2026 world news

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Arput20/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Arput20/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for make.fun's `news-image-20261205` competition ($100, top 50 share;
1st $20). One image sums up Saturday 5 December 2026's world news.

## The image

- **Hero column — Kyiv under fire:** Russian ballistic missiles slammed
  homes in Kyiv on Dec 5, killing at least 2 and injuring 12, with
  children feared trapped under rubble. Fifth consecutive day of strikes
  on the capital; 11 killed and 77 injured across Ukraine in the past
  day; 71 drones launched overnight, 44 downed.
- **Putin in India:** Putin's first visit to India since the invasion;
  Modi broke protocol, greeted him at the airport himself and rode with
  him to his residence. 23rd India-Russia Annual Summit; Putin promises
  "uninterrupted" oil despite Trump's tariffs. India is now the biggest
  buyer of Russian seaborne oil; the US imposed an extra 25% tariff on
  Indian goods over it.
- **Abu Dhabi talks:** US-Russia-Ukraine trilateral talks ended with no
  major breakthrough despite proposed security guarantees; US envoys
  Jared Kushner and Steve Witkoff now head to Moscow to meet Putin, then
  to Dublin to meet Zelensky.
- **Trump on Iran:** Trump says the US does not need a peace deal with
  Iran; the naval blockade of Iranian ports continues; Rubio says the
  Strait of Hormuz must reopen "one way or the other".
- **Ticker:** EU frees €1.79B for Ukraine to buy SAMP/T air defence;
  Putin skips the Dec 14–15 G20 in Florida, Lavrov leads the delegation;
  Sudan: UN humanitarian compound attacked; Pakistan deploys troops to
  defend Saudi Arabia; Israel builds a barrier in southern Gaza and
  strikes in Lebanon; US flight disruptions and East Coast power outages.

Layout is new for this entry: left vertical hero column, right side
stacked three rows, foot ticker. All text on the image was set
programmatically by the drawing script
(`../news-image-20261205-panels/draw.py`, kept out of the repo); the image
carries no photograph and no real-person face.

## The program

`main.ts` (Node 22, standard library only) validates `entry.png` — a
JPEG, 1024×1024, under 1 MiB — and copies it unchanged to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR` when set):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
