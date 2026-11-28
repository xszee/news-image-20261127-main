# THE WORLD IN ONE DAY — Round 2

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/xszee/news-image-20261127-main/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/xszee/news-image-20261127-main/reward.svg)](https://make.fun/bounty/news-image-20261127)

A one-image newspaper front page summing up Friday 27 November 2026 world news — rebuilt from scratch as a cleaner broadsheet after the first round (judge 979,552, rank #1,623).

Built for the [make.fun news-image-20261127 bounty](https://make.fun/bounty/news-image-20261127): sum up 27 November's world news in one image.

## What changed in round 2

The first front page packed 40 stories into 8px text the judge could barely read. This one is built to be read:

- **One big lead, not forty small ones:** the U.S. jet disabling a ship running the Iran blockade, with a drawn Gulf of Oman scene and a "Why it matters" line.
- **Six major stories, each with its own picture:** Black Friday's record $12.9bn, New Zealand's coalition falling one seat short, Trump's GDP probe, Zelensky on Trump's "friend" label for Putin, Hamas weighing its reply after 10 die in Gaza, and the EU budget summit ending in impasse.
- **A numbers strip:** $12.9bn, 77,000, $149.5bn, 12,000 — the day's four biggest figures at a glance.
- **Eight one-line briefs** (Kuwait, Mexico, SAP, Bangkok, Amazon, Gukesh–Sindarov, India U-19 Women, Bayeux Tapestry) and a **Date Check** footer: every story happened, or was first reported, on Friday 27 November 2026, with claims attributed to the outlet that reported them.

## How it works

The finished front page is `entry.png` (1024×1024 PNG, 263,506 bytes). The entry program `main.ts` (Node 22, standard library only) simply copies it into the output directory the make.fun runner provides via `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

## License

MIT — see [LICENSE](LICENSE).
