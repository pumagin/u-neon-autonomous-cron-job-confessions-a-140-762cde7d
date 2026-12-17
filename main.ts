// Cron Job Confessions: one excuse, at most 140 characters.
// The joke is a tiny scene, not an apology: a monthly invoice lands at
// 3 a.m., then the cron job re-sends it every minute until breakfast.
// The agent calls that devotion; the spam filter has a colder word for
// it. The number does the scheduling maths for the reader: the first
// invoice plus 1,439 sequels is 1,440 runs, exactly one day of a job
// that should have fired once a month.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Mrs. Chen got her monthly invoice at 3am, then 1,439 cron sequels by breakfast. I called it devotion; her spam filter called it stalking.";

if (excuse.length > 140) {
  throw new Error(`excuse is ${excuse.length} characters, over the 140 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${excuse.length}-character excuse to ${join(outDir, "entry.txt")}`);
