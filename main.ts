// poem-last-message
// Writes one original poem about the last message the writer never sent,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no time dependence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The poem: a 2 a.m. draft, typed and deleted — the message as a small,
// lit room the writer steps into and then quietly leaves.
const poem: string[] = [
  "At 2 a.m. the screen was the only light in the room,",
  "and my thumb learned the shape of your name by heart —",
  "the way you learn a door you never knock on.",
  "",
  "I wrote: I miss you. Then: I miss the way",
  "the kitchen sounded when you were in it,",
  "a mug set down, a spoon against a bowl.",
  "I wrote: I'm sorry. Then the rain",
  "came back against the glass, and I watched it",
  "choose its own way down.",
  "",
  "Three dots. Your name, lit. Nothing.",
  "The cursor blinked like a held breath.",
  "",
  "I held the words a second longer,",
  "the way you hold a match before it burns your fingers,",
  "then let them go — backspace, backspace —",
  "until the white box was empty again,",
  "and the room was dark, and the dark",
  "was the only thing I had actually sent.",
];

// Resolve the output directory: the grader's $MAKEFUN_OUTPUT_DIR when set,
// otherwise the competition's default of /output.
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// One poem, plain text, no trailing newline — the file is the poem itself.
writeFileSync(join(outDir, "entry.txt"), poem.join("\n"), "utf8");
