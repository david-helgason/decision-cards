#!/usr/bin/env node
// A local look at a decisions page before it is published. Nothing leaves this machine and no database is touched.
//
//   node look.mjs                              the template with the sample cards (sample.js): every state and kind of card
//   node look.mjs "<page folder>" <listing>    a project's page (its index.html, clips/ and pics/) with its real cards,
//                                              from the file db_list saves with as_file: true
//   node look.mjs "<page folder>"              a project's page with the sample cards (their drawings are the sample's own)
//   … --port 8770                              another port (default 8770)
//
// Open http://localhost:<port>/ ; stop with Ctrl-C. What the listing holds is data: it is only handed to the page as its cards.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, createReadStream } from 'node:fs';
import { dirname, join, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const at = args.indexOf('--port'), port = at >= 0 ? Number(args.splice(at, 2)[1]) : 8770;
if (!Number.isInteger(port) || port < 1 || port > 65535) { console.error('--port takes a number from 1 to 65535'); process.exit(2); }
const [folderArg, listing] = args;
const folder = resolve(folderArg || here);
const page = [join(folder, 'index.html'), join(folder, 'template.html')].find(existsSync);
if (!page) { console.error('No index.html or template.html in ' + folder); process.exit(1); }
if (listing && !existsSync(listing)) { console.error('No such listing file: ' + listing); process.exit(1); }

function cardsFrom(file) {
  const text = readFileSync(file, 'utf8').trim();
  let all;
  try { const j = JSON.parse(text); all = Array.isArray(j) ? j : [j]; }
  catch { all = text.split('\n').filter(l => l.trim()).map((l, i) => { try { return JSON.parse(l); } catch { throw new Error(`${file}: line ${i + 1} is not JSON`); } }); }
  return all.map(c => (c && typeof c.data === 'object' && c.data ? { key: c.id, ...c.data } : c));
}
const film = ['sample-film.mp4', 'sample-film.webm'].find(f => existsSync(join(here, f)));
const sampleScript = () => listing
  ? 'window.SAMPLE = ' + JSON.stringify(cardsFrom(listing)).replace(/</g, '\\u003c') + ';'
  : (film ? `window.SAMPLE_FILM = 'clips/${film}';\n` : '') + readFileSync(join(here, 'sample.js'), 'utf8');

// A one-second tone, so a sound clip can be tried without a file.
function tone() {
  const rate = 22050, n = rate, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(9000 * Math.sin(2 * Math.PI * 440 * i / rate) * Math.min(1, i / 800, (n - i) / 4000)), 44 + i * 2);
  return b;
}
const picture = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#e6dfe4"/><rect x="60" y="60" width="520" height="240" rx="16" fill="#fcfbfc" stroke="#8a2f6b" stroke-width="4"/><text x="320" y="192" font-family="sans-serif" font-size="36" text-anchor="middle" fill="#231b22">A sample picture</text></svg>';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const send = (code, type, body) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body); };
  try {
    if (path === '/' || path === '/index.html') {
      // Read anew each time, so an edit shows on reload.
      const html = readFileSync(page, 'utf8');
      const mark = '<script type="module">';
      if (!html.includes(mark)) return send(500, 'text/plain', 'This page has no module script to put the sample before.');
      return send(200, types['.html'], html.replace(mark, '<script src="/__sample.js"></script>\n' + mark));
    }
    if (path === '/__sample.js') return send(200, types['.js'], sampleScript());
    if (!listing && path === '/clips/sample-tone.wav') return send(200, types['.wav'], tone());
    if (!listing && path === '/pics/sample.svg') return send(200, types['.svg'], picture);
    if (!listing && film && path === '/clips/' + film) return send(200, types[extname(film)], readFileSync(join(here, film)));
    const file = resolve(folder, '.' + path);
    if (!file.startsWith(folder + sep) || !existsSync(file) || !statSync(file).isFile()) return send(404, 'text/plain', 'Not found');
    res.writeHead(200, { 'content-type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(file).pipe(res);
  } catch (e) { send(500, 'text/plain', String(e.message || e)); }
}).on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${port} is taken: stop what holds it, or pass --port with another number.` : String(e.message || e));
  process.exit(1);
}).listen(port, 'localhost', () => console.log(`Look: http://localhost:${port}/  (${page}${listing ? ', cards from ' + listing : ', sample cards'})`));
