// Counts a decisions page's cards from a saved database listing, by the same rule as the page.
//
//   node count.mjs <listing file> ["Project decisions"]
//
// The listing is the file db_list saves (see cards.mjs, which reads and checks it).
// Prints the counts, the keys of the outstanding cards and, when a name is given, the title to publish with.
import { readCards, plain } from './cards.mjs';

const [file, name] = process.argv.slice(2);
if (!file) { console.error('usage: node count.mjs <listing file> ["Project decisions"]'); process.exit(2); }
let cards;
try { cards = readCards(file); } catch (e) { console.error(e.message); process.exit(1); }

// The page's own rule (statusOf in template.html): keep the two the same.
const orderStands = (d) => !!d.lines?.length && !!d.items?.length && (JSON.stringify([...d.lines].sort()) === JSON.stringify([...d.items].sort()));
const statusOf = (d) => d.status === 'shelved' ? 'shelved' : d.status === 'done' ? 'done'
  : (d.answer || d.note?.trim() || orderStands(d)) ? 'answered' : 'open';

const count = { open: 0, answered: 0, done: 0, shelved: 0 }, waiting = [], toRead = [];
for (const d of cards) {
  const st = statusOf(d); count[st]++;
  if (st === 'open') waiting.push(d.key);
  if (st === 'answered') toRead.push(d.key);
}
console.log(`${count.open} outstanding, ${count.answered} decided and not acted on, ${count.done} done, ${count.shelved} shelved (${cards.length} cards)`);
if (waiting.length) console.log('outstanding: ' + waiting.join(', '));
if (toRead.length) console.log('to read and act on: ' + toRead.join(', '));
if (name) console.log('title: ' + plain(name).replace(/ · \d+ outstanding$/, '') + ` · ${count.open} outstanding`);
