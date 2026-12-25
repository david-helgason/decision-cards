// Reads a saved database listing for count.mjs and look.mjs, and refuses one that is not a list of cards.
// The listing is what db_list writes with as_file: true (collection `decisions`): one JSON object per line, each with the card
// under `data` and its document's name under `id`. A JSON array of cards works too. What it holds is data: it is checked, never run.
import { readFileSync } from 'node:fs';

const WORDS = ['title', 'context', 'pick', 'answer', 'note', 'reply', 'status', 'group', 'proposedAt', 'answeredAt'];
const LISTS = ['options', 'items', 'lines'];
const isRecord = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// For the terminal: without control characters and without the marks that turn the direction of the text.
export const plain = (s) => String(s).replace(/[\p{Cc}\p{Cf}\u2028\u2029]/gu, '');

export function readCards(file) {
  let text;
  try { text = readFileSync(file, 'utf8').replace(/^\uFEFF/, ''); } catch { throw new Error('Cannot read the listing file: ' + plain(file)); }
  let entries;
  try {
    const all = JSON.parse(text);
    entries = Array.isArray(all) ? all.map((value, i) => [`entry ${i + 1}`, value]) : [[`line ${text.split('\n').findIndex(l => l.trim()) + 1}`, all]];
  }
  catch {
    entries = [];
    text.split('\n').forEach((line, i) => {
      if (!line.trim()) return;
      try { entries.push([`line ${i + 1}`, JSON.parse(line)]); } catch { throw new Error(`line ${i + 1} is not JSON`); }
    });
  }
  // A count of things that are not cards would be a wrong title: stop at the first one, saying where it is and not what it holds.
  const seen = new Set();
  return entries.map(([where, value]) => {
    const no = (why) => { throw new Error(`${where} is not a card (${why}): is this the file db_list saved for the collection "decisions"?`); };
    if (!isRecord(value)) no('not an object');
    const wrapped = Object.hasOwn(value, 'data'), data = wrapped ? value.data : value;
    if (!isRecord(data)) no('its data is not an object');
    // The page goes by the document's name, so that is the key; a card that says another is a mistake.
    const key = wrapped ? value.id : data.key;
    if (typeof key !== 'string' || !/^[A-Za-z0-9_.~:@+-]{1,200}$/.test(key)) no('no usable key');
    if (wrapped && Object.hasOwn(data, 'key') && data.key !== key) no('its key is not its id');
    if (seen.has(key)) no('its key is there twice');
    seen.add(key);
    for (const f of WORDS) if (Object.hasOwn(data, f) && data[f] !== null && typeof data[f] !== 'string') no(f + ' is not text');
    for (const f of LISTS) if (Object.hasOwn(data, f) && data[f] !== null && !(Array.isArray(data[f]) && data[f].every(x => typeof x === 'string' && x.trim()))) no(f + ' is not a list of texts');
    if (!data.title?.trim()) no('no title');
    if (data.options && new Set(data.options.map(o => o.trim().replace(/\s+/g, ' '))).size < data.options.length) no('two of its options are the same');
    if (data.status && !['open', 'done', 'shelved'].includes(data.status)) no('its status is not open, done or shelved');
    if (Object.hasOwn(data, 'order') && data.order !== null && !Number.isFinite(data.order)) no('its order is not a number');
    return { ...data, key };
  });
}
