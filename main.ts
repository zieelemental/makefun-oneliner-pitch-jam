// The Hundred-Play Pitch Jam — entry program.
// Writes one original four-line game pitch to $OUTPUT_DIR/entry.txt
// (default /output). Fully deterministic: no network, no randomness,
// no file reads — the pitch is a fixed string.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch = [
  "Tidebreak Cartographer",
  "You map an island that sinks a little more every minute, racing the tide to chart it before the sea takes it back.",
  "In the first 30 seconds you land on the beach, pick a direction, and sketch the shoreline with your pencil while the tide clock ticks down and crabs steal your landmarks.",
  "Every run rebuilds the island from a new tide table, and your own hand-drawn map becomes the treasure chart for your next run — a perfect map hides a wreck, a rushed one hides a lie.",
].join("\n") + "\n";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
