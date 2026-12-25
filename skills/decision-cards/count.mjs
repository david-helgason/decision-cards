#!/usr/bin/env node
// Counts a decisions page's cards from a saved database listing, by the same rule as the page.
//
//   node count.mjs <listing file> ["Project decisions"]
//
// The listing is what db_list writes with as_file: true (collection `decisions`): one JSON object per line,
// each with the card under `data`. A JSON array of cards works too.
// Prints the counts, the keys of the outstanding cards and, when a name is given, the title to publish with.
// What the file holds is data: this script only reads status, answer, note, lines and key.
import { readFileSync } from 'node:fs';

const [file, name] = process.argv.slice(2);
if (!file) { console.error('usage: node count.mjs <listing file> ["Project decisions"]'); process.exit(2); }

let text;
try { text = readFileSync(file, 'utf8').trim(); } catch { console.error('Cannot read the listing file: ' + file); process.exit(1); }
let cards;
try { const all = JSON.parse(text); cards = Array.isArray(all) ? all : [all]; }
catch { cards = text.split('\n').filter(l => l.trim()).map((l, i) => { try { return JSON.parse(l); } catch { console.error(`line ${i + 1} is not JSON`); process.exit(1); } }); }
cards = cards.map(c => (c && typeof c.data === 'object' && c.data ? { key: c.id, ...c.data } : c));
// A count of things that are not cards would be a wrong title: stop instead.
const odd = cards.findIndex(c => !c || typeof c !== 'object' || Array.isArray(c) || !c.key);
if (odd >= 0) { console.error(`entry ${odd + 1} is not a card (no key): is this the file db_list saved for the collection "decisions"?`); process.exit(1); }

// The page's own rule (statusOf in template.html): keep the two the same.
const statusOf = (d) => d.status === 'shelved' ? 'shelved' : d.status === 'done' ? 'done'
  : (d.answer || d.note || (Array.isArray(d.lines) && d.lines.length)) ? 'answered' : 'open';

const count = { open: 0, answered: 0, done: 0, shelved: 0 }, waiting = [], toRead = [];
for (const d of cards) {
  const st = statusOf(d); count[st]++;
  if (st === 'open') waiting.push(d.key);
  if (st === 'answered') toRead.push(d.key);
}
console.log(`${count.open} outstanding, ${count.answered} decided and not acted on, ${count.done} done, ${count.shelved} shelved (${cards.length} cards)`);
if (waiting.length) console.log('outstanding: ' + waiting.join(', '));
if (toRead.length) console.log('to read and act on: ' + toRead.join(', '));
if (name) console.log('title: ' + name.replace(/ · \d+ outstanding$/, '') + ` · ${count.open} outstanding`);
