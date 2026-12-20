# What the Fridge Grumbles at 2 AM

[![make.fun bounty](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/nguyenhuong74/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/rank.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/nguyenhuong74/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/reward.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

> "You bought 'just in case' hot sauce in March; it's December, so congratulations, I'm its legal guardian now."

One funny line, at most 139 characters, in a refrigerator's own cold, put-upon voice at 2 AM. Everyone owns that just-in-case bottle; the fridge has been raising it since March and would like custody formally acknowledged.

## How it works

`main.ts` (Node 22, standard library only) holds the chosen line as a constant. The comments at the top document five original candidate lines and a brief self-review of why the chosen one wins on voice, one-read punchline, freshness, and staying one line. At runtime the script validates that the line is a single line of 1–139 characters with no URL or @account-name, writes it (with a trailing newline) to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed), and prints the line plus its character count.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-fridge node main.ts
cat /tmp/out-fridge/entry.txt
```

Requires Node 22 (runs TypeScript directly). No dependencies.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
