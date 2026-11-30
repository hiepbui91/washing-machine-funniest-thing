// The Funniest Thing Your Washing Machine Would Say — make.fun entry (program/v1).
// Writes exactly one line: the funniest thing a washing machine would say,
// in the machine's own first-person voice. The gate requires
// /output/entry.txt to be UTF-8 text of 1..280 characters including the
// trailing newline, so the line itself is kept well under the cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: the joke is built on blame-shifting, which is the machine's
// whole attitude here. "I didn't volunteer" + "you plugged me in" locks
// the voice to a machine — no fridge, kettle or doorbell could say it —
// and the turn lands on the last clause: the owner walks away as if the
// gym-sock smell were the machine's fault, when the machine is the one
// stuck living inside it. I tightened the opener from "I never
// volunteered for this" to "I didn't volunteer for this" so the line
// starts faster and reads like something actually said out loud.
// Stuffing + plugging in + walking away are all drum-and-door actions,
// so the laugh comes out of the wash itself.
const LINE =
  "I didn't volunteer for this — you plugged me in, stuffed me with gym socks, and walked away like the smell was my fault.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
