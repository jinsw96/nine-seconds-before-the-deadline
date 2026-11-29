// Nine seconds before the deadline — entry program (Node 22, standard library only).
// The entry itself is the X post carrying the video; this program's only job is to hand the
// gate the post's address, read from POST.json at the repository root, after checking it.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const post = JSON.parse(readFileSync(join(BOT_DIR, 'POST.json'), 'utf8')) as { url?: unknown };
const url = typeof post.url === 'string' ? post.url.trim() : '';

// A post's address is https://x.com/<handle>/status/<numeric id>; the gate rejects a placeholder.
const ADDRESS = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d{5,25}$/;
if (!ADDRESS.test(url)) {
  console.error(`POST.json does not name an X post: ${JSON.stringify(post.url)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POST.json'), `${JSON.stringify({ url }, null, 2)}\n`);
console.log(url);
