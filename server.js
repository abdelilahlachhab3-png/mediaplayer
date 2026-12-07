// Serveur MediaPlayer — aucune dépendance (Node.js >= 18)
// - sert l'application (dossier public/)
// - /proxy?url=... : relaie un téléchargement quand le site source bloque le CORS
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { Readable } = require('stream');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function isForbiddenHost(hostname) {
  const h = hostname.toLowerCase();
  return h === 'localhost' || h.endsWith('.localhost') || h === '0.0.0.0' ||
    h.startsWith('127.') || h === '[::1]' || h === '::1';
}

async function handleProxy(req, res, target) {
  let url;
  try { url = new URL(target); } catch { res.writeHead(400); return res.end('URL invalide'); }
  if (!/^https?:$/.test(url.protocol) || isForbiddenHost(url.hostname)) {
    res.writeHead(400); return res.end('URL refusée');
  }
  const ctrl = new AbortController();
  req.on('close', () => ctrl.abort());
  try {
    const headers = { 'user-agent': 'Mozilla/5.0 (MediaPlayer)' };
    if (req.headers.range) headers.range = req.headers.range;
    const upstream = await fetch(url, { headers, redirect: 'follow', signal: ctrl.signal });
    const out = { 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
    for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'content-disposition']) {
      const v = upstream.headers.get(h);
      if (v) out[h] = v;
    }
    res.writeHead(upstream.status, out);
    if (!upstream.body) return res.end();
    Readable.fromWeb(upstream.body).on('error', () => res.destroy()).pipe(res);
  } catch (e) {
    if (!res.headersSent) { res.writeHead(502); res.end('Échec du téléchargement : ' + e.message); }
    else res.destroy();
  }
}

function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Introuvable'); }
    res.writeHead(200, {
      'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'content-length': st.size,
      'cache-control': 'no-cache',
    });
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, 'http://x');
  if (pathname === '/api/ping') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ app: 'mediaplayer', proxy: true }));
  }
  if (pathname === '/proxy') return handleProxy(req, res, searchParams.get('url') || '');
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveStatic(req, res, pathname);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n  🎵 MediaPlayer est lancé\n');
  console.log(`  Sur ce PC      : http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const ni of list || []) {
      if (ni.family === 'IPv4' && !ni.internal) console.log(`  Sur le téléphone : http://${ni.address}:${PORT}  (même Wi-Fi)`);
    }
  }
  console.log('\n  Ctrl+C pour arrêter.\n');
});
