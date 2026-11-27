// THE WORLD IN ONE DAY — make.fun news-image-20261127 entry
//
// This program is intentionally tiny: the newspaper image is already
// finished (entry.png, sitting next to this file), so all we do here is
// place a copy of it where the make.fun runner expects the output.
//
// The runner tells us where to write through the MAKEFUN_OUTPUT_DIR
// environment variable. If it is not set, we fall back to /output,
// which is the conventional output directory for these entries.

import { copyFileSync } from "node:fs";
import { join } from "node:path";

// Resolve the destination folder: honour the runner's directory when
// provided, otherwise use the default output location.
const DEFAULT_OUTPUT_DIR = "/output";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;

// Copy the finished front page into the output folder, keeping the
// same filename so the entry can be found as entry.png.
copyFileSync(
  new URL("./entry.png", import.meta.url),
  join(outputDir, "entry.png"),
);
