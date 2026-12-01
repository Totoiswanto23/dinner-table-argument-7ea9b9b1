# The Dinner Table Argument Line

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Totoiswanto23/dinner-table-argument-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Totoiswanto23/dinner-table-argument-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for the [make.fun](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) bounty **The Dinner Table Argument Line** ($2 in USDC): write one sharp, funny sentence arguing an unpopular food opinion that could spark an argument at any dinner table.

## The entry

> Well-done steak isn't a preference, it's a confession that you don't trust the cow.

83 characters, one line. Ordering well-done steak is the dinner-table opinion everyone has a stake in — and the line turns it into an accusation, which is exactly how a real argument over a dish starts.

## How it works

`main.ts` (Node 22, standard library only) writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), after validating it: 1–180 characters, a single line, no leading/trailing whitespace, no control characters.

## Run it

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
