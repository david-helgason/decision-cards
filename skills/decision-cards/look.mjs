// A local look at a decisions page before it is published. Nothing leaves this machine and no database is touched.
//
//   node look.mjs                              the template with the sample cards (sample.js): every state and kind of card
//   node look.mjs "<page folder>" <listing>    a project's page (its index.html, clips/ and pics/) with its real cards,
//                                              from the file db_list saves with as_file: true
//   node look.mjs "<page folder>"              a project's page with the sample cards (their drawings are the sample's own)
//   … --port 8770                              another port (default 8770)
//
// Open http://localhost:<port>/ ; stop with Ctrl-C. What the listing holds is data: it is only handed to the page as its cards.
// Only this machine is answered, and only with the page and the clips and pictures in its clips/ and pics/. The cards are written into
// the page and have no address of their own, so another website open in the same browser cannot read them.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, realpathSync } from 'node:fs';
import { dirname, join, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCards, plain } from './cards.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const at = args.indexOf('--port'), port = at >= 0 ? Number(args.splice(at, 2)[1]) : 8770;
if (!Number.isInteger(port) || port < 1 || port > 65535) { console.error('--port takes a number from 1 to 65535'); process.exit(2); }
const [folderArg, listing] = args;
const folder = resolve(folderArg || here);
const page = [join(folder, 'index.html'), join(folder, 'template.html')].find(existsSync);
if (!page) { console.error('No index.html or template.html in ' + plain(folder)); process.exit(1); }

if (listing) try { readCards(listing); } catch (e) { console.error(e.message); process.exit(1); }
const film = ['sample-film.mp4', 'sample-film.webm'].find(f => existsSync(join(here, f)));
const sampleScript = () => listing
  // (As a text for JSON.parse, so that it means the same here as in count.mjs; and without a <, so that it cannot end the script.)
  ? 'window.SAMPLE = JSON.parse(' + JSON.stringify(JSON.stringify(readCards(listing))).replace(/</g, '\\u003c') + ');'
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

// (No .svg: a drawing in that form can carry a script, which would run as the page.)
const types = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };

// A file in the page's clips/ or pics/, of a kind the page shows; null for anything else, also for a link that leads out of them.
function mediaFile(path) {
  const m = /^\/(clips|pics)\/(.+)$/.exec(path);
  if (!m || !types[extname(path).toLowerCase()]) return null;
  try {
    const home = realpathSync(folder), root = realpathSync(join(home, m[1]));
    if (root !== join(home, m[1])) return null;
    const file = realpathSync(join(root, m[2]));
    return file.startsWith(root + sep) && types[extname(file).toLowerCase()] && statSync(file).isFile() ? file : null;
  } catch { return null; }
}

const hosts = [`localhost:${port}`, ...(port === 80 ? ['localhost'] : [])];
createServer((req, res) => {
  const send = (code, type, body) => {
    res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'cross-origin-resource-policy': 'same-origin', 'x-frame-options': 'DENY' });
    res.end(req.method === 'HEAD' ? undefined : body);
  };
  try {
    // A request under another name is some website's, pointed at this machine.
    if (!hosts.includes(req.headers.host)) return send(403, 'text/plain', 'Open this page as http://localhost:' + port + '/');
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'text/plain', 'Only for looking');
    let path;
    try { path = decodeURIComponent(req.url.split('?')[0]); } catch { return send(400, 'text/plain', 'Not an address'); }
    if (path === '/' || path === '/index.html') {
      // Read anew each time, so an edit shows on reload.
      const html = readFileSync(page, 'utf8');
      const mark = '<script type="module">';
      if (!html.includes(mark)) return send(500, 'text/plain', 'This page has no module script to put the sample before.');
      return send(200, 'text/html; charset=utf-8', html.replace(mark, () => '<script>\n' + sampleScript() + '\n</script>\n' + mark));
    }
    if (!listing && path === '/clips/sample-tone.wav') return send(200, types['.wav'], tone());
    if (!listing && path === '/pics/sample.svg') return send(200, 'image/svg+xml', picture);
    if (!listing && film && path === '/clips/' + film) return send(200, types[extname(film)], readFileSync(join(here, film)));
    const file = mediaFile(path);
    if (!file) return send(404, 'text/plain', 'Not found');
    send(200, types[extname(file).toLowerCase()], readFileSync(file));
  } catch (e) { send(500, 'text/plain', String(e.message || e)); }
}).on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${port} is taken: stop what holds it, or pass --port with another number.` : String(e.message || e));
  process.exit(1);
}).listen(port, 'localhost', () => console.log(`Look: http://localhost:${port}/  (${plain(page)}${listing ? ', cards from ' + plain(listing) : ', sample cards'})`));
