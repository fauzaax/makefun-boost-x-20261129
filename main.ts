// Entry program for the make.fun boost-posts bounty (Node 22, standard library only).
// The entry is the X posts themselves, not this program: it hands the house the
// list of my posts' addresses by copying POSTS.json from the repository root
// into /output/POSTS.json. It reads the file once, checks it is a JSON object
// with a posts array, and writes that same JSON out again, so both grading
// runs produce identical bytes. It exits non-zero only when the list is
// missing or malformed, which fails the entry before scoring.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified 2026-12-01: exits 0 and out/POSTS.json is byte-identical to POSTS.json.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LIST_FILE = 'POSTS.json';

const raw = readFileSync(join(BOT_DIR, LIST_FILE), 'utf8');
const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error(`${LIST_FILE} must be a JSON object with a "posts" array.`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, LIST_FILE), raw);
