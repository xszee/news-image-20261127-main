// THE WORLD IN ONE DAY — make.fun news-image-20261127 entry, ROUND 2
//
// Round 2 rebuilds the front page from scratch as a cleaner broadsheet:
// one big lead (the U.S. jet disabling a ship running the Iran blockade),
// six major stories with their own illustrations, a four-number strip,
// eight one-line briefs, and a Date Check footer. The first round packed
// 40 stories into 8px text the judge could barely read; this one is built
// to be read at a glance. The broadsheet itself was drawn once, by hand,
// in the workbench (newspaper2.html rendered to PNG) — this program does
// not generate it, it only delivers it.
//
// This program is intentionally tiny: the newspaper image is already
// finished (entry.png, sitting next to this file), so all we do here is
// place a copy of it where the make.fun runner expects the output.
//
// The runner tells us where to write through the MAKEFUN_OUTPUT_DIR
// environment variable. If it is not set, we fall back to /output,
// which is the conventional output directory for these entries.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The finished front page, kept next to this file. One name for both the
// source and the destination so they can never drift apart.
const ENTRY_FILENAME = "entry.png";

// Resolve the destination folder: honour the runner's directory when
// provided, otherwise use the default output location.
const DEFAULT_OUTPUT_DIR = "/output";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;

// Make sure the destination folder exists (the runner normally creates
// it, but a fresh sandbox may not have it yet). Recursive creation is a
// no-op when the folder is already there.
mkdirSync(outputDir, { recursive: true });

// Copy the finished front page into the output folder, keeping the
// same filename so the entry can be found as entry.png. The copy is
// byte-identical: no re-encoding, no resizing, no metadata changes.
copyFileSync(
  new URL(`./${ENTRY_FILENAME}`, import.meta.url),
  join(outputDir, ENTRY_FILENAME),
);
