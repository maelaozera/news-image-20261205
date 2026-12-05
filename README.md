# The World Today — 5 December 2026

[![Competition](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/maelaozera/news-image-20261205/rank.svg)](https://make.fun/c/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/maelaozera/news-image-20261205/reward.svg)](https://make.fun/c/news-image-20261205)

A single newspaper front page that sums up the world's news on
**Saturday, 5 December 2026**. The program (`main.ts`, Node.js standard
library only) copies `entry.png` into the output directory as `entry.png`.

## The six stories

1. **Bitcoin falls below $50,000** on encryption security fears.
2. **US Supreme Court clears the way for the firing-squad execution** of
   Fort Hood shooter Nidal Hasan, set for Saturday.
3. **Israel's president tasks ex-army chief Gadi Eisenkot** with forming a
   new government after a deadlocked election.
4. **Venezuela opposition leader Edmundo González returns from exile**
   after two years.
5. **Russia fires 458 drones and 45 missiles at Ukraine overnight**;
   Lavrov says nuclear test preparations have begun.
6. **Grenade attack wounds Lebanese soldiers** amid Hezbollah protests in
   Beirut.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024x1024, deterministic — every run produces
byte-identical output).
