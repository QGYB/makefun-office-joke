// make.fun entry: "The One-Sentence Office Joke-Off".
// Writes one original office-life joke (one sentence, under 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'My email sign-offs follow a precise scale: "Thanks!" means fine, "Thanks" means noted, and "Thanks." means I\'ve started a document about you.';

const length = [...LINE].length;
if (length < 1 || length > 199 || LINE.includes('\n') || LINE !== LINE.trim()) {
  throw new Error(`entry must be one line of 1 to 199 characters, got ${length}`);
}
// Exactly one sentence: ignore punctuation inside quotation marks, then allow only the final stop.
const outsideQuotes = LINE.replace(/"[^"]*"/g, '""');
if (/[.!?]/.test(outsideQuotes.slice(0, -1)) || !/[.!?]$/.test(outsideQuotes)) {
  throw new Error('entry must be exactly one sentence');
}

const dir = process.env.OUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
