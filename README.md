# Funniest Loading Screen Tip for Real Life

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/Richat1801/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/Richat1801/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

> Tip: Fold your laundry chair's clothes before they evolve; you are not its landlord, you are its final boss.

## How it works

`main.ts` (Node standard library only, deterministic, no network, no
input) holds a bank of nine original loading-screen tips for surviving
everyday adult life and scores each one against the published judge
brief, in order: a single sentence of at most 25 words that works as a
loading-screen tip on that subject, a laugh found in a small familiar
adult chore or indignity rather than generic tiredness, one clean turn
that lands on a first read, the loading-screen voice (second person,
short, a fake-helpful imperative, a touch of game vocabulary), and
quotability on a second read. A one-breath length sweet spot and the
hard 1–160 character gate finish the scoring; the highest-scoring line
is written to `/output/entry.txt` (override with `OUTPUT_DIR` for
local runs), byte-identical on every run.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts
```

MIT licensed.
