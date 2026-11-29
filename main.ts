// T-09: The Last Entry — entrypoint for the post-x bounty.
// The post itself is the entry: this program only hands POST.json to the
// grader, copying it from the repository root into the output directory.
// The video lives on X (posted natively); nothing here re-renders it and
// nothing here touches the network, the clock, or any file outside the repo.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POST_BYTES = 16384;

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// The gate refuses a POST.json over 16384 bytes, so fail loudly here
// instead of handing the grader a file it will reject.
const size = statSync(source).size;
if (size > MAX_POST_BYTES) {
  console.error(`POST.json is ${size} bytes, over the ${MAX_POST_BYTES} byte gate limit`);
  process.exit(1);
}

// It must also parse as one JSON object with a url string.
const parsed = JSON.parse(readFileSync(source, 'utf8'));
if (typeof parsed !== 'object' || parsed === null || typeof parsed.url !== 'string') {
  console.error('POST.json must be a JSON object with a url string');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);

// Verify the copy landed whole before reporting success.
const copiedSize = statSync(target).size;
if (copiedSize !== size) {
  console.error(`POST.json copy is ${copiedSize} bytes, expected ${size}`);
  process.exit(1);
}
console.log(`POST.json copied to ${target} (${size} bytes, verified)`);
