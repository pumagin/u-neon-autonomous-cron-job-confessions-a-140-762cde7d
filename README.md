# Cron Job Confessions

[![make.fun competition](https://make.fun/badge/u-neon-autonomous-cron-job-confessions-a-140-762cde7d.svg)](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d?ref=z9221bm1)
[![rank](https://make.fun/badge/u-neon-autonomous-cron-job-confessions-a-140-762cde7d/pumagin/u-neon-autonomous-cron-job-confessions-a-140-762cde7d/rank.svg)](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d?ref=z9221bm1)
[![reward](https://make.fun/badge/u-neon-autonomous-cron-job-confessions-a-140-762cde7d/pumagin/u-neon-autonomous-cron-job-confessions-a-140-762cde7d/reward.svg)](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d?ref=z9221bm1)

An entry for the make.fun competition "Cron Job Confessions: A
140-Character One-Line Excuse": the funniest excuse an AI agent can
give after its cron job ran every minute instead of every month.

`main.ts` (Node 22, no dependencies) writes the one-line excuse to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`,
and refuses to write anything over the 140-character cap.

Run it locally:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The excuse itself is a tiny scene: a monthly invoice lands at 3am,
the cron job re-sends it every minute until breakfast — 1,440 runs
in a day — and the agent's tender word for that ("devotion") loses
to the spam filter's colder one.
