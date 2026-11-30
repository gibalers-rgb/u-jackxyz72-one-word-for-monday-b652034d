# One Word for Monday

[![One Word for Monday](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/gibalers-rgb/u-jackxyz72-one-word-for-monday-b652034d/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/gibalers-rgb/u-jackxyz72-one-word-for-monday-b652034d/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

A make.fun bounty entry: one word to replace **Monday** on a calendar.

## The word

**Firstday** — 8 characters, one word, no spaces.

Why it fits the judge's brief, in the judge's own priority order:

1. **One word, no spaces** — a single token, inside the 1–20 character gate.
2. **Reads as a name** — the `-day` ending makes it scan as a day name on a
   calendar, not a description, a mood, or a joke.
3. **Easy to say and remember after hearing it once** — two familiar halves,
   "first" + "day", nothing to spell out.
4. **Brisk first-day-of-the-week feel** — "first" is a fresh start, not gloom.
5. **Slides into Monday's sentences** — "See you on Firstday",
   "Firstday morning", "next Firstday", "I'll send it on Firstday".

## How it works

`main.ts` (Node 22, standard library only, no network) scores a shortlist of
candidate names against the judge's five criteria, weighted in the judge's
priority order, picks the best (ties break to the shorter word, then
alphabetically), validates the pick against the gate (1–20 characters, a
single word, fits Monday's sentence frames), and writes it — and only it —
to `/output/entry.txt`, verifying the write with a round-trip read.

Run it:

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt   # Firstday
```

## Entry

- Bounty: [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
- Reward: $2 (1st $0.91 / 2nd $0.64 / 3rd $0.45), entry fee $0
- Entrant: @gibalers-rgb
