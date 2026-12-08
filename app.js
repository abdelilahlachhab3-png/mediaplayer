'use strict';

/* ================= Icônes ================= */
const ICONS = {
  play: 'M8 5v14l11-7z',
  pause: 'M6 5h4v14H6zM14 5h4v14h-4z',
  prev: 'M6 6h2v12H6zm3.5 6 8.5 6V6z',
  next: 'M16 6h2v12h-2zM6 18l8.5-6L6 6z',
  shuffle: 'M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z',
  repeat: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
  volume: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
  mute: 'M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45c.03-.2.05-.41.05-.63zM19 12c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a9 9 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z',
  fullscreen: 'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z',
  pip: 'M19 11h-8v6h8v-6zm4 8V4.98C23 3.88 22.1 3 21 3H3c-1.1 0-2 .88-2 1.98V19c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2zm-2 .02H3V4.97h18v14.05z',
  download: 'M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z',
  save: 'M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67 2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2z',
  share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 0 0 21 5a3 3 0 1 0-5.91.7L8.04 9.81A2.99 2.99 0 0 0 3 12a3 3 0 0 0 5.04 2.19l7.12 4.16c-.05.21-.08.43-.08.65A2.92 2.92 0 1 0 18 16.08z',
  delete: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  music: 'M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z',
  movie: 'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z',
  link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4a5 5 0 0 0 0-10z',
  add: 'M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z',
  install: 'M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5z',
  close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  playlistAdd: 'M14 10H3v2h11v-2zm0-4H3v2h11V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM3 16h7v-2H3v2z',
  queue: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
  timer: 'M12.34 2.02C6.59 1.82 2 6.42 2 12c0 5.52 4.48 10 10 10 3.71 0 6.93-2.02 8.66-5.02-7.51-.25-12.09-8.43-8.32-14.96z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  up: 'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z',
  down: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z',
  minus: 'M19 13H5v-2h14v2z',
  quran: 'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z',
  replay: 'M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z',
};
const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
function setIcon(el, name) {
  const old = el.querySelector(':scope > svg');
  if (old) old.remove();
  el.insertAdjacentHTML('afterbegin', svg(name));
}
document.querySelectorAll('[data-icon]').forEach((el) => setIcon(el, el.dataset.icon));

/* ================= Utilitaires ================= */
const $ = (s) => document.querySelector(s);
const AUDIO_EXT = ['mp3', 'm4a', 'aac', 'wav', 'ogg', 'oga', 'opus', 'flac', 'weba', 'wma', 'amr'];
const VIDEO_EXT = ['mp4', 'webm', 'mkv', 'mov', 'm4v', 'ogv', '3gp', 'avi', 'ts'];
function extOf(s = '') {
  const last = s.split(/[?#]/)[0].split('/').pop();
  const i = last.lastIndexOf('.');
  return i > 0 ? last.slice(i + 1).toLowerCase() : '';
}

function kindOf(mime = '', name = '') {
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('video/')) return 'video';
  const ext = extOf(name);
  if (AUDIO_EXT.includes(ext)) return 'audio';
  if (VIDEO_EXT.includes(ext)) return 'video';
  return null;
}
const stripExt = (n) => n.replace(/\.[a-z0-9]{2,5}$/i, '');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));

function fmtTime(s) {
  if (!isFinite(s) || s < 0) return '0:00';
  s = Math.floor(s);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}
function fmtSize(b) {
  if (!b) return '';
  const u = ['o', 'Ko', 'Mo', 'Go']; let i = 0;
  while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
  return `${b.toFixed(b < 10 && i ? 1 : 0)} ${u[i]}`;
}
function nameFromUrl(url) {
  try {
    const last = decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop() || '');
    return last || new URL(url).hostname;
  } catch { return 'Média'; }
}
function toast(msg, type = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), type === 'error' ? 6000 : 3000);
}

/* ================= Base de données (IndexedDB) ================= */
const DB = {
  db: null,
  open() {
    return new Promise((resolve, reject) => {
      const r = indexedDB.open('mediaplayer', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('media', { keyPath: 'id' });
      r.onsuccess = () => { this.db = r.result; resolve(); };
      r.onerror = () => reject(r.error);
    });
  },
  req(mode, fn) {
    return new Promise((resolve, reject) => {
      const r = fn(this.db.transaction('media', mode).objectStore('media'));
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
  },
  all() { return this.req('readonly', (s) => s.getAll()); },
  put(item) { return this.req('readwrite', (s) => s.put(item)); },
  del(id) { return this.req('readwrite', (s) => s.delete(id)); },
};

/* ================= État ================= */
const state = {
  items: [],
  currentId: null,
  filter: 'all',
  search: '',
  shuffle: localStorage.getItem('shuffle') === '1',
  repeat: localStorage.getItem('repeat') || 'off', // off | all | one
  proxy: false,
  playlists: loadPlaylists(),
  openPlaylist: null, // playlist affichée dans l'onglet « Playlists »
  queue: [],          // ordre de lecture (liste affichée au moment du clic)
};
const player = $('#player');
const stage = $('#stage');
let currentURL = null;
const findItem = (id) => state.items.find((i) => i.id === id);

/* Reprise de lecture : position mémorisée pour les médias de 5 min ou plus */
const RESUME_MIN = 300;
let positions = {};
try { positions = JSON.parse(localStorage.getItem('positions')) || {}; } catch { positions = {}; }
const persistPositions = () => localStorage.setItem('positions', JSON.stringify(positions));
let pendingResume = null;
let lastPosSave = 0;

/* Minuteur de veille */
const sleep = { end: 0, endOfTrack: false, tick: null, fading: false };

function visibleItems() {
  const q = state.search;
  const match = (i) => !q || i.name.toLowerCase().includes(q);
  const pl = currentPlaylist();
  if (pl) return pl.items.map(findItem).filter(Boolean).filter(match);
  return state.items
    .filter((i) => state.filter === 'all' || state.filter === 'playlists'
      || (state.filter === 'offline' ? !!i.blob : i.kind === state.filter))
    .filter(match)
    .sort((a, b) => b.added - a.added);
}
// Liste utilisée par suivant / précédent : celle d'où la lecture a été lancée
function queueItems() {
  if (state.queue.includes(state.currentId)) {
    const q = state.queue.map(findItem).filter(Boolean);
    if (q.length) return q;
  }
  return visibleItems();
}

/* ================= Liste ================= */
function itemHTML(i) {
  const meta = [
    i.artist || (i.kind === 'audio' ? 'Audio' : 'Vidéo'),
    i.duration ? fmtTime(i.duration) : '',
    fmtSize(i.size),
  ].filter(Boolean).map((p) => `<bdi>${esc(p)}</bdi>`).join(' · ');
  const badge = i.blob ? '<span class="pill">hors-ligne</span>' : '<span class="pill stream">en ligne</span>';
  const pos = positions[i.id];
  const resume = pos && i.duration
    ? `<div class="resume" title="Reprise à ${fmtTime(pos)}"><i style="width:${Math.min(100, (pos / i.duration) * 100).toFixed(1)}%"></i></div>`
    : '';
  const main = i.blob
    ? `<button data-act="save" title="Enregistrer sur l'appareil">${svg('save')}</button>`
    : `<button data-act="dl" title="Télécharger pour l'écoute hors-ligne">${svg('download')}</button>`;
  return `<li class="item ${i.id === state.currentId ? 'active' : ''}" data-id="${i.id}">
    <div class="thumb ${i.kind}">${svg(i.kind === 'audio' ? 'music' : 'movie')}</div>
    <div class="info">
      <div class="name-row"><span class="name" dir="auto" title="${esc(i.name)}">${esc(i.name)}</span>${badge}</div>
      <div class="meta">${meta}</div>${resume}
    </div>
    <div class="actions">${main}<button data-act="more" title="Plus d'options">${svg('more')}</button></div>
  </li>`;
}

function renderList() {
  const ul = $('#list');
  const pl = currentPlaylist();
  renderListHead(pl);
  if (state.filter === 'playlists' && !pl) return renderPlaylists(ul);
  const list = visibleItems();
  if (!list.length) {
    let msg = 'Aucun résultat.';
    if (pl && !pl.items.some(findItem)) msg = "Cette playlist est vide.<br>Menu ⋮ d'un média → « Ajouter à une playlist ».";
    else if (!state.items.length) msg = 'Votre bibliothèque est vide.<br>Ouvrez des fichiers ou ajoutez un lien.';
    ul.innerHTML = `<li class="empty-list">${msg}</li>`;
    return;
  }
  ul.innerHTML = list.map(itemHTML).join('');
}

$('#list').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  const act = btn?.dataset.act;
  const plLi = e.target.closest('[data-pl]');
  if (plLi) {
    const pl = findPl(plLi.dataset.pl);
    if (!pl) return;
    if (act === 'pl-play') return playPlaylist(pl);
    if (act === 'pl-more') return showPlaylistMenu(btn, pl);
    return openPlaylist(pl.id);
  }
  const li = e.target.closest('.item');
  if (!li) return;
  const item = findItem(li.dataset.id);
  if (!item) return;
  if (!act) {
    state.queue = visibleItems().map((i) => i.id);
    return load(item.id, true);
  }
  if (act === 'save') saveToDevice(item);
  else if (act === 'dl') downloadMedia(item.url, item.name, item.id);
  else if (act === 'more') showItemMenu(btn, item);
});

document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === t));
  // Un 2e clic sur « Playlists » revient à la liste des playlists
  if (t.dataset.filter === 'playlists') state.openPlaylist = null;
  state.filter = t.dataset.filter;
  renderList();
  $('#list').scrollTop = 0;
}));

/* ================= Menu contextuel ================= */
const menuEl = $('#menu');
let menuAnchor = null;
// entries : { label, icon, action, danger, checked, disabled } | { title } | '-'
function showMenu(anchor, entries) {
  if (menuAnchor === anchor && !menuEl.hidden) return hideMenu();
  menuAnchor = anchor;
  menuEl.innerHTML = entries.map((e, i) => {
    if (e === '-') return '<hr>';
    if (e.title) return `<div class="menu-title">${esc(e.title)}</div>`;
    return `<button type="button" role="menuitem" data-i="${i}" class="${e.danger ? 'danger' : ''} ${e.checked ? 'checked' : ''}"
      ${e.disabled ? 'disabled' : ''}>${e.icon ? svg(e.icon) : '<span class="sp"></span>'}<span>${esc(e.label)}</span></button>`;
  }).join('');
  menuEl.onclick = (ev) => {
    const b = ev.target.closest('button[data-i]');
    if (!b) return;
    hideMenu();
    entries[b.dataset.i].action();
  };
  menuEl.hidden = false;
  const r = anchor.getBoundingClientRect();
  const m = menuEl.getBoundingClientRect();
  let top = r.bottom + 4;
  if (top + m.height > innerHeight - 8) top = Math.max(8, r.top - m.height - 4);
  const left = Math.max(8, Math.min(r.right - m.width, innerWidth - m.width - 8));
  menuEl.style.top = top + 'px';
  menuEl.style.left = left + 'px';
}
function hideMenu() { menuEl.hidden = true; menuAnchor = null; }
document.addEventListener('pointerdown', (e) => {
  if (!menuEl.hidden && !menuEl.contains(e.target) && !menuAnchor?.contains(e.target)) hideMenu();
});
window.addEventListener('resize', hideMenu);
window.addEventListener('scroll', hideMenu, { passive: true });
$('#list').addEventListener('scroll', hideMenu, { passive: true });

function showItemMenu(anchor, it) {
  const pl = currentPlaylist();
  const entries = [
    { label: 'Renommer', icon: 'edit', action: () => openRename(it) },
    { label: 'Ajouter à une playlist', icon: 'playlistAdd', action: () => openPlaylistPicker(it) },
  ];
  if (pl) {
    const idx = pl.items.indexOf(it.id);
    entries.push(
      { label: 'Monter', icon: 'up', disabled: idx <= 0, action: () => movePlItem(pl, idx, -1) },
      { label: 'Descendre', icon: 'down', disabled: idx >= pl.items.length - 1, action: () => movePlItem(pl, idx, 1) },
      { label: 'Retirer de la playlist', icon: 'minus', action: () => { pl.items.splice(idx, 1); savePlaylists(); renderList(); } },
    );
  }
  if (positions[it.id]) entries.push({ label: 'Recommencer depuis le début', icon: 'replay', action: () => resetPos(it.id) });
  if (it.blob) {
    entries.push({ label: "Enregistrer sur l'appareil", icon: 'save', action: () => saveToDevice(it) });
    if (navigator.canShare) entries.push({ label: 'Partager', icon: 'share', action: () => shareItem(it) });
  } else {
    entries.push({ label: 'Télécharger (hors-ligne)', icon: 'download', action: () => downloadMedia(it.url, it.name, it.id) });
  }
  entries.push('-', { label: 'Supprimer', icon: 'delete', danger: true, action: () => removeItem(it) });
  showMenu(anchor, entries);
}

/* ================= Playlists ================= */
function loadPlaylists() {
  try { return JSON.parse(localStorage.getItem('playlists')) || []; } catch { return []; }
}
function savePlaylists() { localStorage.setItem('playlists', JSON.stringify(state.playlists)); }
function findPl(id) { return state.playlists.find((p) => p.id === id); }
function currentPlaylist() {
  if (state.filter !== 'playlists' || !state.openPlaylist) return null;
  const pl = findPl(state.openPlaylist);
  if (!pl) state.openPlaylist = null;
  return pl || null;
}
function plStats(pl) {
  const its = pl.items.map(findItem).filter(Boolean);
  // Durée totale affichée seulement si elle est connue pour tous les médias
  const known = its.length && its.every((i) => i.duration);
  const dur = known ? its.reduce((s, i) => s + i.duration, 0) : 0;
  return `${its.length} média${its.length > 1 ? 's' : ''}${dur ? ' · ' + fmtTime(dur) : ''}`;
}
function renderListHead(pl) {
  const head = $('#list-head');
  head.hidden = state.filter !== 'playlists';
  if (head.hidden) return;
  head.innerHTML = pl
    ? `<button class="icon-btn" data-act="pl-back" title="Toutes les playlists">${svg('back')}</button>
       <div class="pl-title"><bdi dir="auto">${esc(pl.name)}</bdi><small>${plStats(pl)}</small></div>
       <button class="icon-btn" data-act="pl-more" title="Options de la playlist">${svg('more')}</button>
       <button class="icon-btn big" data-act="pl-play" title="Lire la playlist">${svg('play')}</button>`
    : `<div class="pl-title">Mes playlists</div>
       <button class="btn" data-act="pl-new">${svg('playlistAdd')}Nouvelle playlist</button>`;
}
function renderPlaylists(ul) {
  const q = state.search;
  const pls = state.playlists.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (!pls.length) {
    ul.innerHTML = `<li class="empty-list">${state.playlists.length ? 'Aucun résultat.'
      : "Aucune playlist pour l'instant.<br>Cliquez sur « Nouvelle playlist » pour en créer une."}</li>`;
    return;
  }
  ul.innerHTML = pls.map((p) => `<li class="item" data-pl="${p.id}">
    <div class="thumb pl">${svg('queue')}</div>
    <div class="info"><div class="name" dir="auto" title="${esc(p.name)}">${esc(p.name)}</div><div class="meta">${plStats(p)}</div></div>
    <div class="actions"><button data-act="pl-play" title="Lire">${svg('play')}</button>
      <button data-act="pl-more" title="Plus d'options">${svg('more')}</button></div>
  </li>`).join('');
}
$('#list-head').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const pl = currentPlaylist();
  const act = btn.dataset.act;
  if (act === 'pl-back') { state.openPlaylist = null; renderList(); }
  else if (act === 'pl-new') createPlaylist();
  else if (act === 'pl-play' && pl) playPlaylist(pl);
  else if (act === 'pl-more' && pl) showPlaylistMenu(btn, pl);
});

function createPlaylist() {
  const name = prompt('Nom de la nouvelle playlist :', '')?.trim();
  if (!name) return;
  state.playlists.push({ id: uid(), name, items: [], created: Date.now() });
  savePlaylists();
  renderList();
  toast(`Playlist « ${name} » créée`);
}
function openPlaylist(id) {
  state.openPlaylist = id;
  renderList();
  $('#list').scrollTop = 0;
}
function playPlaylist(pl, shuffle = false) {
  const ids = pl.items.filter(findItem);
  if (!ids.length) return toast('Cette playlist est vide.', 'error');
  state.queue = ids;
  if (shuffle && !state.shuffle) {
    state.shuffle = true;
    localStorage.setItem('shuffle', '1');
    syncModes();
  }
  load(shuffle ? ids[Math.floor(Math.random() * ids.length)] : ids[0], true);
}
function movePlItem(pl, idx, dir) {
  const j = idx + dir;
  if (idx < 0 || j < 0 || j >= pl.items.length) return;
  [pl.items[idx], pl.items[j]] = [pl.items[j], pl.items[idx]];
  savePlaylists();
  renderList();
}
// Télécharge tous les médias de la playlist qui ne sont pas encore hors-ligne
function downloadPlaylist(pl) {
  const busy = new Set([...downloads.values()].map((d) => d.url));
  const todo = pl.items.map(findItem).filter((i) => i && !i.blob && i.url && !busy.has(i.url));
  if (!todo.length) return toast(busy.size ? 'Les médias restants sont déjà en cours de téléchargement.' : 'Tout est déjà téléchargé ✔');
  toast(`Téléchargement de ${todo.length} média${todo.length > 1 ? 's' : ''}…`);
  todo.forEach((i) => downloadMedia(i.url, i.name, i.id, { artist: i.artist || '', quiet: true }));
}
function showPlaylistMenu(anchor, pl) {
  const missing = pl.items.map(findItem).filter((i) => i && !i.blob && i.url).length;
  showMenu(anchor, [
    { label: 'Lire', icon: 'play', action: () => playPlaylist(pl) },
    { label: 'Lire en aléatoire', icon: 'shuffle', action: () => playPlaylist(pl, true) },
    { label: missing ? `Télécharger toute la playlist (${missing})` : 'Tout est téléchargé ✔', icon: 'download', disabled: !missing, action: () => downloadPlaylist(pl) },
    { label: 'Renommer', icon: 'edit', action: () => {
      const n = prompt('Nouveau nom :', pl.name)?.trim();
      if (n) { pl.name = n; savePlaylists(); renderList(); }
    } },
    '-',
    { label: 'Supprimer la playlist', icon: 'delete', danger: true, action: () => {
      if (!confirm(`Supprimer la playlist « ${pl.name} » ?\nLes médias restent dans la bibliothèque.`)) return;
      state.playlists = state.playlists.filter((p) => p !== pl);
      savePlaylists();
      renderList();
    } },
  ]);
}

/* --- Renommer un média --- */
const renameDialog = $('#rename-dialog');
let renameItem = null;
function openRename(it) {
  renameItem = it;
  $('#rename-name').value = it.name;
  $('#rename-artist').value = it.artist || '';
  renameDialog.returnValue = '';
  renameDialog.showModal();
  $('#rename-name').select();
}
renameDialog.addEventListener('close', async () => {
  const it = renameItem;
  renameItem = null;
  if (renameDialog.returnValue !== 'ok' || !it) return;
  const name = $('#rename-name').value.trim();
  const artist = $('#rename-artist').value.trim();
  if (!name || (name === it.name && artist === (it.artist || ''))) return;
  it.name = name;
  if (artist) it.artist = artist; else delete it.artist;
  try { await DB.put(it); } catch { return toast("Impossible d'enregistrer le nouveau nom.", 'error'); }
  if (it.id === state.currentId) {
    $('#np-title').textContent = it.name;
    $('#np-sub').textContent = (it.artist || (it.kind === 'audio' ? 'Audio' : 'Vidéo')) + (it.blob ? ' · hors-ligne' : ' · streaming');
    document.title = it.name + ' — MediaPlayer';
    updateMediaSession(it);
  }
  renderList();
  toast(`Renommé en « ${it.name} »`);
});

/* --- Fenêtre « Ajouter à une playlist » --- */
const plDialog = $('#pl-dialog');
let pickerItem = null;
function openPlaylistPicker(it) {
  pickerItem = it;
  $('#pl-dialog-item').textContent = it.name;
  $('#pl-new-name').value = '';
  renderPicker();
  plDialog.showModal();
}
function renderPicker() {
  $('#pl-choices').innerHTML = state.playlists.length
    ? state.playlists.map((p) => `<li><label>
        <input type="checkbox" data-pl="${p.id}" ${p.items.includes(pickerItem.id) ? 'checked' : ''}>
        <span>${esc(p.name)}</span><small>${p.items.filter(findItem).length}</small></label></li>`).join('')
    : '<li class="hint">Aucune playlist : créez-en une ci-dessous.</li>';
}
$('#pl-choices').addEventListener('change', (e) => {
  const pl = findPl(e.target.dataset.pl);
  if (!pl || !pickerItem) return;
  if (e.target.checked) { if (!pl.items.includes(pickerItem.id)) pl.items.push(pickerItem.id); }
  else pl.items = pl.items.filter((id) => id !== pickerItem.id);
  savePlaylists();
  renderPicker();
  renderList();
});
function createFromPicker() {
  const name = $('#pl-new-name').value.trim();
  if (!name) return $('#pl-new-name').focus();
  state.playlists.push({ id: uid(), name, items: [pickerItem.id], created: Date.now() });
  savePlaylists();
  $('#pl-new-name').value = '';
  renderPicker();
  renderList();
  toast(`Ajouté à « ${name} »`);
}
$('#pl-new-btn').addEventListener('click', createFromPicker);
$('#pl-new-name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); createFromPicker(); }
});
$('#search').addEventListener('input', (e) => { state.search = e.target.value.trim().toLowerCase(); renderList(); });

/* ================= Lecture ================= */
function load(id, autoplay) {
  const it = findItem(id);
  if (!it) return;
  if (state.currentId && state.currentId !== id) savePos(true);
  state.currentId = id;
  pendingResume = positions[id] ? { id, t: positions[id] } : null;
  localStorage.setItem('last', id);
  if (currentURL) { URL.revokeObjectURL(currentURL); currentURL = null; }
  if (it.blob) { currentURL = URL.createObjectURL(it.blob); player.src = currentURL; }
  else player.src = it.url;
  player.playbackRate = Number($('#speed').value);
  stage.classList.remove('empty');
  stage.classList.toggle('is-audio', it.kind === 'audio');
  $('#np-title').textContent = it.name;
  $('#np-sub').textContent = (it.artist || (it.kind === 'audio' ? 'Audio' : 'Vidéo')) + (it.blob ? ' · hors-ligne' : ' · streaming');
  document.title = it.name + ' — MediaPlayer';
  $('#btn-pip').disabled = it.kind === 'audio' || !document.pictureInPictureEnabled;
  updateMediaSession(it);
  renderList();
  if (autoplay) player.play().catch(() => {});
}

function togglePlay() {
  if (!state.currentId) {
    const list = visibleItems();
    state.queue = list.map((i) => i.id);
    if (list[0]) load(list[0].id, true);
    return;
  }
  if (player.paused) player.play().catch(() => {}); else player.pause();
}

function step(dir, auto = false) {
  const list = queueItems();
  if (!list.length) return;
  if (state.shuffle && list.length > 1) {
    let r;
    do r = list[Math.floor(Math.random() * list.length)]; while (r.id === state.currentId);
    return load(r.id, true);
  }
  let idx = list.findIndex((i) => i.id === state.currentId) + dir;
  if (idx >= list.length) {
    if (auto && state.repeat === 'off') return;
    idx = 0;
  }
  if (idx < 0) idx = list.length - 1;
  load(list[idx].id, true);
}
function prev() {
  if (player.currentTime > 3) player.currentTime = 0; else step(-1);
}

player.addEventListener('play', syncPlayState);
player.addEventListener('pause', () => {
  syncPlayState();
  if (savePos(true)) renderList();
});
player.addEventListener('ended', () => {
  if (positions[state.currentId]) { delete positions[state.currentId]; persistPositions(); }
  if (sleep.endOfTrack) {
    setSleep(0, true);
    toast('Minuteur de veille : lecture arrêtée 🌙');
    return renderList();
  }
  if (state.repeat === 'one') { player.currentTime = 0; player.play(); } else step(1, true);
});

/* --- Reprise de lecture --- */
// Retourne true si la position mémorisée a changé
function savePos(force) {
  const id = state.currentId;
  const d = player.duration;
  if (!id || pendingResume || !isFinite(d) || d < RESUME_MIN) return false;
  const now = Date.now();
  if (!force && now - lastPosSave < 5000) return false;
  lastPosSave = now;
  const t = player.currentTime;
  const before = positions[id];
  if (t < 10 || t > d - 15) delete positions[id];
  else positions[id] = Math.floor(t);
  if (before === positions[id]) return false;
  persistPositions();
  const bar = document.querySelector(`.item[data-id="${id}"] .resume i`);
  if (bar && positions[id]) bar.style.width = ((positions[id] / d) * 100).toFixed(1) + '%';
  return true;
}
function resetPos(id) {
  delete positions[id];
  persistPositions();
  if (id === state.currentId) { pendingResume = null; player.currentTime = 0; }
  renderList();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) savePos(true); });
window.addEventListener('pagehide', () => savePos(true));
player.addEventListener('error', () => {
  if (!player.getAttribute('src')) return;
  toast('Impossible de lire ce média (format non pris en charge ou lien invalide).', 'error');
});
player.addEventListener('loadedmetadata', () => {
  if (pendingResume && pendingResume.id === state.currentId) {
    const t = pendingResume.t;
    pendingResume = null;
    if (isFinite(player.duration) && t < player.duration - 15) {
      player.currentTime = t;
      toast(`Reprise à ${fmtTime(t)}`);
    }
  }
  const it = findItem(state.currentId);
  if (it && isFinite(player.duration) && !it.duration) {
    it.duration = player.duration;
    DB.put(it).catch(() => {});
    renderList();
  }
});

function syncPlayState() {
  const playing = !player.paused;
  setIcon($('#btn-play'), playing ? 'pause' : 'play');
  stage.classList.toggle('playing', playing);
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
}

/* --- Barre de progression --- */
const seek = $('#seek');
let seeking = false;
const setFill = (input, ratio) => input.style.setProperty('--p', (ratio * 100).toFixed(2) + '%');
player.addEventListener('timeupdate', () => {
  savePos(false);
  $('#t-cur').textContent = fmtTime(player.currentTime);
  if (!seeking && player.duration) {
    const r = player.currentTime / player.duration;
    seek.value = Math.round(r * 1000);
    setFill(seek, r);
  }
});
player.addEventListener('durationchange', () => { $('#t-dur').textContent = fmtTime(player.duration); });
seek.addEventListener('input', () => {
  seeking = true;
  setFill(seek, seek.value / 1000);
  if (player.duration) $('#t-cur').textContent = fmtTime((seek.value / 1000) * player.duration);
});
seek.addEventListener('change', () => {
  if (player.duration) player.currentTime = (seek.value / 1000) * player.duration;
  seeking = false;
});

/* --- Volume / vitesse --- */
const vol = $('#volume');
vol.value = localStorage.getItem('volume') ?? 1;
player.volume = Number(vol.value);
setFill(vol, player.volume);
vol.addEventListener('input', () => {
  player.volume = Number(vol.value);
  player.muted = player.volume === 0;
});
player.addEventListener('volumechange', () => {
  setFill(vol, player.muted ? 0 : player.volume);
  setIcon($('#btn-mute'), player.muted || player.volume === 0 ? 'mute' : 'volume');
  if (!sleep.fading) localStorage.setItem('volume', player.volume);
});
$('#btn-mute').addEventListener('click', () => { player.muted = !player.muted; });
$('#speed').addEventListener('change', (e) => { player.playbackRate = Number(e.target.value); });

/* --- Boutons --- */
$('#btn-play').addEventListener('click', togglePlay);
$('#stage-play').addEventListener('click', togglePlay);
$('#stage-play').addEventListener('dblclick', toggleFullscreen);
$('#btn-next').addEventListener('click', () => step(1));
$('#btn-prev').addEventListener('click', prev);
$('#btn-shuffle').addEventListener('click', () => {
  state.shuffle = !state.shuffle;
  localStorage.setItem('shuffle', state.shuffle ? '1' : '0');
  syncModes();
  toast(state.shuffle ? 'Lecture aléatoire activée' : 'Lecture aléatoire désactivée');
});
$('#btn-repeat').addEventListener('click', () => {
  state.repeat = { off: 'all', all: 'one', one: 'off' }[state.repeat];
  localStorage.setItem('repeat', state.repeat);
  syncModes();
  toast({ off: 'Répétition désactivée', all: 'Répéter toute la liste', one: 'Répéter ce média' }[state.repeat]);
});
function syncModes() {
  $('#btn-shuffle').classList.toggle('on', state.shuffle);
  $('#btn-repeat').classList.toggle('on', state.repeat !== 'off');
  $('#repeat-one').hidden = state.repeat !== 'one';
}

function toggleFullscreen() {
  if (document.fullscreenElement) return document.exitFullscreen();
  if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
  else if (player.webkitEnterFullscreen) player.webkitEnterFullscreen(); // iPhone
}
$('#btn-full').addEventListener('click', toggleFullscreen);
$('#btn-pip').addEventListener('click', async () => {
  try {
    if (document.pictureInPictureElement) await document.exitPictureInPicture();
    else await player.requestPictureInPicture();
  } catch { toast("Image dans l'image indisponible.", 'error'); }
});

/* --- Minuteur de veille --- */
const SLEEP_MINUTES = [5, 10, 15, 30, 45, 60, 90];
$('#btn-sleep').addEventListener('click', (e) => {
  const active = !!(sleep.end || sleep.endOfTrack);
  const label = (m) => (m < 60 ? `${m} minutes` : m === 60 ? '1 heure' : '1 h 30');
  const entries = [
    { title: active ? sleepLabel() : 'Arrêter la lecture dans…' },
    ...SLEEP_MINUTES.map((m) => ({ label: label(m), action: () => setSleep(m) })),
    { label: 'À la fin du média en cours', checked: sleep.endOfTrack, action: () => setSleep('end') },
  ];
  if (active) entries.push('-', { label: 'Désactiver le minuteur', icon: 'close', action: () => setSleep(0) });
  showMenu(e.currentTarget, entries);
});
function setSleep(v, silent = false) {
  clearInterval(sleep.tick);
  sleep.tick = null;
  sleep.end = 0;
  sleep.endOfTrack = false;
  if (v === 'end') {
    sleep.endOfTrack = true;
    toast("La lecture s'arrêtera à la fin du média en cours 🌙");
  } else if (v) {
    sleep.end = Date.now() + v * 60000;
    sleep.tick = setInterval(sleepTick, 1000);
    toast(`Arrêt de la lecture dans ${v < 60 ? v + ' min' : fmtTime(v * 60).replace(/:00$/, ' h')} 🌙`);
  } else if (!silent) toast('Minuteur de veille désactivé');
  syncSleep();
}
function sleepTick() {
  if (!sleep.end) return;
  if (Date.now() >= sleep.end) stopForSleep(); else syncSleep();
}
function sleepLabel() {
  if (sleep.endOfTrack) return 'Arrêt à la fin du média en cours';
  if (sleep.end) return 'Arrêt dans ' + fmtTime((sleep.end - Date.now()) / 1000);
  return 'Minuteur de veille';
}
function syncSleep() {
  const btn = $('#btn-sleep');
  const badge = $('#sleep-badge');
  btn.classList.toggle('on', !!(sleep.end || sleep.endOfTrack));
  badge.hidden = !sleep.end;
  if (sleep.end) badge.textContent = Math.max(1, Math.ceil((sleep.end - Date.now()) / 60000));
  btn.title = sleepLabel();
}
// Baisse progressive du volume pendant 8 s, puis pause
function stopForSleep() {
  setSleep(0, true);
  if (player.paused) return;
  const startVol = player.volume;
  const steps = 40;
  let n = 0;
  sleep.fading = true;
  const fade = setInterval(() => {
    n++;
    player.volume = Math.max(0, startVol * (1 - n / steps));
    if (n >= steps) {
      clearInterval(fade);
      player.pause();
      player.volume = startVol;
      sleep.fading = false;
      toast('Minuteur de veille : lecture arrêtée 🌙');
    }
  }, 200);
}

/* --- Raccourcis clavier --- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideMenu();
  if (document.querySelector('dialog[open]')) return;
  if (e.target.matches('input, select, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  const actions = {
    ' ': togglePlay, k: togglePlay,
    arrowright: () => { player.currentTime = Math.min(player.duration || 0, player.currentTime + 5); },
    arrowleft: () => { player.currentTime = Math.max(0, player.currentTime - 5); },
    arrowup: () => { player.volume = Math.min(1, player.volume + 0.05); vol.value = player.volume; },
    arrowdown: () => { player.volume = Math.max(0, player.volume - 0.05); vol.value = player.volume; },
    n: () => step(1), p: prev, m: () => { player.muted = !player.muted; },
    f: toggleFullscreen, s: () => $('#btn-shuffle').click(), r: () => $('#btn-repeat').click(),
  };
  if (actions[k]) { e.preventDefault(); actions[k](); }
});

/* --- Contrôles écran verrouillé / casque (Media Session) --- */
function updateMediaSession(it) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: it.name,
    artist: it.artist || (it.kind === 'audio' ? 'Audio' : 'Vidéo'),
    album: 'MediaPlayer',
    artwork: [
      { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
  });
}
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession;
  const set = (a, fn) => { try { ms.setActionHandler(a, fn); } catch { /* non pris en charge */ } };
  set('play', () => player.play());
  set('pause', () => player.pause());
  set('previoustrack', prev);
  set('nexttrack', () => step(1));
  set('seekbackward', (d) => { player.currentTime = Math.max(0, player.currentTime - (d.seekOffset || 10)); });
  set('seekforward', (d) => { player.currentTime = Math.min(player.duration || 0, player.currentTime + (d.seekOffset || 10)); });
  set('seekto', (d) => { player.currentTime = d.seekTime; });
}

/* ================= Ajout de fichiers locaux ================= */
async function addFiles(files) {
  let added = 0, skipped = 0, firstId = null;
  for (const f of files) {
    const kind = kindOf(f.type, f.name);
    if (!kind) { skipped++; continue; }
    const item = {
      id: uid(), name: stripExt(f.name), filename: f.name, kind,
      mime: f.type, size: f.size, blob: f, added: Date.now() + added,
    };
    try {
      await DB.put(item);
    } catch {
      toast(`Espace insuffisant pour « ${f.name} ».`, 'error');
      continue;
    }
    state.items.push(item);
    firstId ??= item.id;
    added++;
  }
  renderList();
  updateStorage();
  if (added) toast(`${added} fichier${added > 1 ? 's' : ''} ajouté${added > 1 ? 's' : ''}`);
  if (skipped) toast(`${skipped} fichier(s) ignoré(s) : ce ne sont pas des audios/vidéos.`, 'error');
  if (firstId && (!state.currentId || player.paused)) load(firstId, true);
}
$('#btn-open').addEventListener('click', () => $('#file-input').click());
$('#file-input').addEventListener('change', (e) => { addFiles([...e.target.files]); e.target.value = ''; });

let dragDepth = 0;
window.addEventListener('dragenter', (e) => {
  if (![...e.dataTransfer.types].includes('Files')) return;
  dragDepth++; document.body.classList.add('dragging');
});
window.addEventListener('dragleave', () => { if (--dragDepth <= 0) { dragDepth = 0; document.body.classList.remove('dragging'); } });
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0; document.body.classList.remove('dragging');
  if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]);
});

/* ================= Liens : streaming & téléchargement ================= */
const dialog = $('#url-dialog');
$('#btn-url').addEventListener('click', () => openUrlDialog());
function openUrlDialog(url = '', name = '') {
  $('#url-input').value = url;
  $('#url-name').value = name;
  dialog.returnValue = '';
  dialog.showModal();
}
dialog.addEventListener('close', () => {
  const action = dialog.returnValue;
  const url = $('#url-input').value.trim();
  const name = $('#url-name').value.trim();
  if (!url || action === 'cancel' || !action) return;
  if (!/^https?:\/\//i.test(url)) return toast('Le lien doit commencer par http:// ou https://', 'error');
  if (action === 'stream') addStream(url, name);
  if (action === 'download') downloadMedia(url, name);
});

async function addStream(url, name) {
  const existing = state.items.find((i) => i.url === url);
  if (existing) return load(existing.id, true);
  const fname = nameFromUrl(url);
  const item = {
    id: uid(), name: name || stripExt(fname), filename: fname, kind: kindOf('', url) || 'video',
    url, size: 0, added: Date.now(),
  };
  await DB.put(item);
  state.items.push(item);
  load(item.id, true);
}

// File d'attente : DL_MAX téléchargements simultanés, les autres attendent
const downloads = new Map();
const DL_MAX = 2;
const RETRY_DELAYS = [2, 5, 10, 20, 30]; // secondes entre les nouvelles tentatives après une coupure
// Bilan des téléchargements groupés, annoncé quand tout est fini :
// fail = échec passager (reprendra plus tard), lost = définitif (lien introuvable…)
const batch = { ok: 0, fail: 0, lost: 0 };

/* Liste des téléchargements à terminer, conservée sur l'appareil :
   ils reprennent tout seuls à la réouverture de l'application ou au retour de la connexion. */
function loadDlQueue() {
  try { return JSON.parse(localStorage.getItem('dlQueue')) || []; } catch { return []; }
}
function setDlQueue(q) {
  if (q.length) localStorage.setItem('dlQueue', JSON.stringify(q));
  else localStorage.removeItem('dlQueue');
}
function queueAdd(dl) {
  const q = loadDlQueue().filter((x) => x.url !== dl.url);
  q.push({ url: dl.url, name: dl.name, existingId: dl.existingId || null, artist: dl.extra.artist || '' });
  setDlQueue(q);
}
function queueRemove(url) { setDlQueue(loadDlQueue().filter((x) => x.url !== url)); }

function resumeDownloads(announce) {
  const busy = new Set([...downloads.values()].map((d) => d.url));
  const todo = loadDlQueue().filter((q) => {
    const it = q.existingId && findItem(q.existingId);
    if (it?.blob) { queueRemove(q.url); return false; } // déjà terminé
    return !busy.has(q.url);
  });
  if (!todo.length) return;
  if (announce) toast(`Reprise de ${todo.length} téléchargement${todo.length > 1 ? 's' : ''} interrompu${todo.length > 1 ? 's' : ''}…`);
  todo.forEach((q) => downloadMedia(q.url, q.name, q.existingId, { artist: q.artist, quiet: true }));
}
window.addEventListener('online', () => resumeDownloads(true));

// extra : { artist, quiet } — quiet = pas de notification par fichier (téléchargements groupés)
function downloadMedia(url, name, existingId, extra = {}) {
  const dup = [...downloads.values()].find((d) => d.url === url);
  if (dup) {
    if (!extra.quiet) toast('Ce téléchargement est déjà en cours.');
    return dup.promise;
  }
  const dl = {
    id: uid(), url, name: name || stripExt(nameFromUrl(url)), existingId, extra,
    loaded: 0, total: 0, ctrl: new AbortController(), via: '', status: '', started: false,
  };
  dl.promise = new Promise((resolve) => { dl.resolve = resolve; });
  downloads.set(dl.id, dl);
  queueAdd(dl);
  pumpDownloads();
  renderDownloads();
  return dl.promise;
}
function pumpDownloads() {
  const all = [...downloads.values()];
  const free = DL_MAX - all.filter((d) => d.started).length;
  all.filter((d) => !d.started).slice(0, Math.max(0, free)).forEach((d) => {
    d.started = true;
    runDownload(d).then(d.resolve);
  });
}
function cancelDownload(d) {
  d.ctrl.abort();
  queueRemove(d.url);
  if (!d.started) { downloads.delete(d.id); d.resolve(null); renderDownloads(); }
}

// Erreur qui ne se corrigera pas en réessayant (lien introuvable, page web…)
function permanentError(msg) { const e = new Error(msg); e.permanent = true; return e; }
const isPermanentStatus = (s) => s >= 400 && s < 500 && s !== 408 && s !== 429;

// Ouvre le flux, à partir de l'octet « from » si une partie est déjà reçue (en-tête Range)
async function openMediaStream(dl, from) {
  const opts = { signal: dl.ctrl.signal, headers: from ? { Range: `bytes=${from}-` } : {} };
  if (!dl.useProxy) {
    try {
      const res = await fetch(dl.url, opts);
      if (res.ok) return res;
      if (!state.proxy) throw (isPermanentStatus(res.status) ? permanentError : (m) => new Error(m))('HTTP ' + res.status);
    } catch (err) {
      if (dl.ctrl.signal.aborted || !state.proxy || err.permanent) throw err;
    }
    dl.useProxy = true; // le site bloque l'accès direct : on passe par le serveur local
    dl.via = ' (via le serveur)';
  }
  const res = await fetch('/proxy?url=' + encodeURIComponent(dl.url), opts);
  if (!res.ok) {
    const msg = 'le serveur source a répondu ' + res.status;
    throw isPermanentStatus(res.status) ? permanentError(msg) : new Error(msg);
  }
  return res;
}

// Attend avant de réessayer ; si l'appareil est hors connexion, attend le retour du réseau
function waitBeforeRetry(dl, attempt) {
  return new Promise((resolve, reject) => {
    const signal = dl.ctrl.signal;
    let timer = null, tick = null;
    const done = (fn) => () => {
      clearTimeout(timer); clearInterval(tick);
      window.removeEventListener('online', onOnline);
      signal.removeEventListener('abort', onAbort);
      fn();
    };
    const onOnline = done(resolve);
    const onAbort = done(() => reject(new DOMException('Annulé', 'AbortError')));
    signal.addEventListener('abort', onAbort);
    if (!navigator.onLine) {
      dl.status = 'Pas de connexion — reprise automatique dès son retour…';
      window.addEventListener('online', onOnline);
    } else {
      let left = RETRY_DELAYS[attempt - 1];
      const show = () => { dl.status = `Connexion interrompue — nouvelle tentative dans ${left} s (${attempt}/${RETRY_DELAYS.length})`; renderDownloads(); };
      show();
      tick = setInterval(() => { left = Math.max(0, left - 1); show(); }, 1000);
      timer = setTimeout(done(resolve), left * 1000);
    }
    renderDownloads();
  });
}

async function runDownload(dl) {
  const { url, ctrl, existingId, extra } = dl;
  try {
    const chunks = [];
    let res, mime = '', fname = '', attempt = 0, lastPaint = 0;
    for (;;) {
      try {
        res = await openMediaStream(dl, dl.loaded);
        if (dl.loaded && res.status !== 206) { chunks.length = 0; dl.loaded = 0; } // reprise refusée : on recommence
        if (!dl.loaded) {
          mime = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
          if (/^text\/|json|xml/.test(mime)) throw permanentError("ce lien mène à une page web, pas à un fichier audio/vidéo");
          dl.total = Number(res.headers.get('content-length')) || 0;
          fname = filenameFromHeaders(res);
        }
        dl.status = '';
        const reader = res.body.getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          dl.loaded += value.length;
          attempt = 0; // des données arrivent : le compteur de tentatives repart à zéro
          if (performance.now() - lastPaint > 150) { lastPaint = performance.now(); renderDownloads(); }
        }
        if (dl.total && dl.loaded < dl.total) throw new Error('téléchargement incomplet');
        break;
      } catch (err) {
        if (ctrl.signal.aborted || err.permanent || ++attempt > RETRY_DELAYS.length) throw err;
        await waitBeforeRetry(dl, attempt);
      }
    }
    fname = fname || nameFromUrl(url);
    const kind = kindOf(mime, fname) || kindOf('', url) || 'video';
    const blob = new Blob(chunks, { type: mime && mime !== 'application/octet-stream' ? mime : '' });

    let item = existingId && findItem(existingId);
    if (!item) {
      item = { id: uid(), name: dl.name, url, added: Date.now() };
      state.items.push(item);
    }
    Object.assign(item, { blob, size: blob.size, mime, kind, filename: fname });
    if (extra.artist) item.artist = extra.artist;
    await DB.put(item);
    queueRemove(url);
    renderList();
    updateStorage();
    if (extra.quiet) batch.ok++;
    else toast(`✔ « ${item.name} » téléchargé — disponible hors-ligne`);
    return item;
  } catch (err) {
    if (ctrl.signal.aborted) { if (!extra.quiet) toast('Téléchargement annulé.'); }
    else if (err.name === 'QuotaExceededError') {
      toast("Espace de stockage insuffisant sur l'appareil : téléchargements arrêtés.", 'error');
      [...downloads.values()].forEach(cancelDownload);
      queueRemove(url);
    } else {
      // Erreur définitive : on l'oublie. Sinon il reste dans la liste et reprendra plus tard.
      if (err.permanent) queueRemove(url);
      if (extra.quiet) batch[err.permanent ? 'lost' : 'fail']++;
      if (err instanceof TypeError && !state.proxy && !err.permanent) {
        toast(`« ${dl.name} » : connexion impossible. Il reprendra à la prochaine ouverture ou au retour du réseau.`, 'error');
      } else toast(`Échec du téléchargement de « ${dl.name} » : ${err.message}`, 'error');
    }
    return null;
  } finally {
    downloads.delete(dl.id);
    renderDownloads();
    pumpDownloads();
    if (!downloads.size && batch.ok + batch.fail + batch.lost) {
      const { ok, fail, lost } = batch;
      if (!fail && !lost) toast(`✔ Tous les téléchargements sont terminés (${ok}) — disponibles hors-ligne`);
      else {
        toast(`Téléchargements terminés : ${[
          `${ok} réussi(s)`,
          fail ? `${fail} interrompu(s), qui reprendront à la prochaine ouverture` : '',
          lost ? `${lost} introuvable(s) sur le serveur` : '',
        ].filter(Boolean).join(', ')}.`, 'error');
      }
      batch.ok = batch.fail = batch.lost = 0;
    }
  }
}

function filenameFromHeaders(res) {
  const cd = res.headers.get('content-disposition') || '';
  const m = cd.match(/filename\*=UTF-8''([^;]+)/i) || cd.match(/filename="?([^";]+)"?/i);
  try { return m ? decodeURIComponent(m[1]) : ''; } catch { return m[1]; }
}

/* --- Fenêtre des téléchargements déplaçable (souris et doigt) --- */
const dlBox = $('#downloads');
const dlHead = dlBox.querySelector('.downloads-head');
let dlPos = null; // { x, y } choisi par l'utilisateur, sinon position par défaut (en bas à droite)
let dlMoving = false; // vrai pendant un glisser : les rafraîchissements ne doivent pas replacer la fenêtre
try { dlPos = JSON.parse(localStorage.getItem('dlPos')); } catch { dlPos = null; }
function placeDownloads(x, y) {
  const maxX = Math.max(0, innerWidth - dlBox.offsetWidth);
  const maxY = Math.max(0, innerHeight - dlBox.offsetHeight);
  x = Math.min(Math.max(0, x), maxX);
  y = Math.min(Math.max(0, y), maxY);
  Object.assign(dlBox.style, { left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto' });
}
function resetDownloadsPos() {
  dlPos = null;
  localStorage.removeItem('dlPos');
  Object.assign(dlBox.style, { left: '', top: '', right: '', bottom: '' });
}
dlHead.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.target.closest('button')) return;
  e.preventDefault();
  const r = dlBox.getBoundingClientRect();
  const dx = e.clientX - r.left;
  const dy = e.clientY - r.top;
  dlHead.setPointerCapture(e.pointerId);
  dlMoving = true;
  dlBox.classList.add('moving');
  const move = (ev) => placeDownloads(ev.clientX - dx, ev.clientY - dy);
  const end = () => {
    dlHead.removeEventListener('pointermove', move);
    dlHead.removeEventListener('pointerup', end);
    dlHead.removeEventListener('pointercancel', end);
    dlMoving = false;
    dlBox.classList.remove('moving');
    if (!dlBox.style.left) return; // simple clic sans déplacement
    const b = dlBox.getBoundingClientRect();
    dlPos = { x: Math.round(b.left), y: Math.round(b.top) };
    localStorage.setItem('dlPos', JSON.stringify(dlPos));
  };
  dlHead.addEventListener('pointermove', move);
  dlHead.addEventListener('pointerup', end);
  dlHead.addEventListener('pointercancel', end);
});
dlHead.addEventListener('dblclick', (e) => { if (!e.target.closest('button')) resetDownloadsPos(); });
// Garde la fenêtre visible si l'écran change de taille ou si la liste s'allonge
window.addEventListener('resize', () => { if (dlPos && !dlBox.hidden && !dlMoving) placeDownloads(dlPos.x, dlPos.y); });

function renderDownloads() {
  const box = dlBox;
  box.hidden = downloads.size === 0;
  const all = [...downloads.values()];
  const waiting = all.filter((d) => !d.started).length;
  $('#dl-count').textContent = waiting ? ` · ${waiting} en attente` : '';
  $('#dl-cancel-all').hidden = all.length < 2;
  $('#dl-list').innerHTML = all.filter((d) => d.started).map((d) => {
    const pct = d.total ? Math.min(100, (d.loaded / d.total) * 100) : 0;
    const info = d.total
      ? `${fmtSize(d.loaded) || '0 o'} / ${fmtSize(d.total)} — ${pct.toFixed(0)} %`
      : (d.loaded ? fmtSize(d.loaded) : 'Connexion…');
    return `<li data-id="${d.id}">
      <div class="dl-top"><span class="dl-name">${esc(d.name)}</span>
        <button class="dl-cancel" title="Annuler">${svg('close')}</button></div>
      <div class="progress ${d.total ? '' : 'indeterminate'}"><div style="width:${d.total ? pct : ''}%"></div></div>
      <div class="dl-info ${d.status ? 'warn' : ''}">${d.status ? esc(d.status) : info + esc(d.via)}</div></li>`;
  }).join('');
  if (dlPos && !box.hidden && !dlMoving) placeDownloads(dlPos.x, dlPos.y);
}
$('#dl-list').addEventListener('click', (e) => {
  if (!e.target.closest('.dl-cancel')) return;
  const d = downloads.get(e.target.closest('li').dataset.id);
  if (d) cancelDownload(d);
});
$('#dl-cancel-all').addEventListener('click', () => {
  if (!confirm('Annuler tous les téléchargements ?')) return;
  [...downloads.values()].forEach(cancelDownload);
  toast('Téléchargements annulés.');
});

/* ================= Enregistrer / partager / supprimer ================= */
function fileNameFor(it) {
  const ext = extOf(it.filename || '') || (it.mime ? it.mime.split('/')[1]?.replace('mpeg', 'mp3') : '') || (it.kind === 'audio' ? 'mp3' : 'mp4');
  return `${it.name}.${ext}`;
}
function saveToDevice(it) {
  const a = document.createElement('a');
  const href = URL.createObjectURL(it.blob);
  a.href = href;
  a.download = fileNameFor(it);
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
  toast('Enregistrement dans le dossier Téléchargements…');
}
async function shareItem(it) {
  const file = new File([it.blob], fileNameFor(it), { type: it.blob.type || it.mime || '' });
  if (!navigator.canShare?.({ files: [file] })) return saveToDevice(it);
  try { await navigator.share({ files: [file], title: it.name }); } catch { /* annulé */ }
}
async function removeItem(it) {
  if (!confirm(`Supprimer « ${it.name} » de la bibliothèque ?`)) return;
  await DB.del(it.id);
  state.items = state.items.filter((x) => x.id !== it.id);
  state.playlists.forEach((p) => { p.items = p.items.filter((x) => x !== it.id); });
  savePlaylists();
  if (positions[it.id]) { delete positions[it.id]; persistPositions(); }
  if (state.currentId === it.id) {
    player.pause();
    player.removeAttribute('src');
    player.load();
    state.currentId = null;
    if (currentURL) { URL.revokeObjectURL(currentURL); currentURL = null; }
    stage.classList.remove('is-audio');
    stage.classList.toggle('empty', true);
    $('#np-title').textContent = 'Aucun média';
    $('#np-sub').textContent = '—';
    $('#t-cur').textContent = $('#t-dur').textContent = '0:00';
    seek.value = 0; setFill(seek, 0);
    document.title = 'MediaPlayer';
  }
  renderList();
  updateStorage();
}

/* ================= Coran : import depuis mp3quran.net ================= */
// API publique : https://mp3quran.net/api/v3 — les fichiers MP3 sont téléchargeables directement.
const MQ_API = 'https://mp3quran.net/api/v3/';
const mqDialog = $('#mq-dialog');
let mqData = null;      // { moshafs: [...], suwar: Map(n → nom) }
let mqCurrent = null;   // moshaf (récitation) sélectionné
const pad3 = (n) => String(n).padStart(3, '0');
const normAr = (s) => s.toLowerCase().normalize('NFKD')
  .replace(/[ً-ٰٟ̀-ͯ]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[-'’]/g, ' ');

async function mqLoad() {
  if (mqData) return mqData;
  const get = (p) => fetch(MQ_API + p).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  const [ar, en, fr, suwar] = await Promise.all([
    get('reciters?language=ar'),
    get('reciters?language=eng').catch(() => ({ reciters: [] })),
    get('reciters?language=fr').catch(() => ({ reciters: [] })),
    get('suwar?language=ar'),
  ]);
  const latin = new Map();
  for (const r of [...en.reciters, ...fr.reciters]) latin.set(r.id, [latin.get(r.id), r.name].filter(Boolean).join(' / '));
  const moshafs = [];
  for (const r of ar.reciters) {
    for (const m of r.moshaf || []) {
      const lat = latin.get(r.id) || '';
      moshafs.push({
        id: m.id, reciter: r.name, latin: lat.split(' / ')[0], name: m.name, server: m.server,
        list: String(m.surah_list).split(',').map(Number).filter(Boolean),
        key: normAr(`${r.name} ${lat} ${m.name}`),
      });
    }
  }
  moshafs.sort((a, b) => a.reciter.localeCompare(b.reciter, 'ar'));
  mqData = { moshafs, suwar: new Map(suwar.suwar.map((s) => [s.id, s.name])) };
  return mqData;
}
const mqUrl = (m, n) => m.server + pad3(n) + '.mp3';
const mqSurahName = (n) => mqData.suwar.get(n) || 'Sourate ' + n;

async function openQuran(initial = '') {
  mqShowPick();
  $('#mq-search').value = initial;
  mqDialog.showModal();
  $('#mq-results').innerHTML = '<li class="info-msg">Chargement de la liste des récitateurs…</li>';
  try {
    await mqLoad();
  } catch {
    $('#mq-results').innerHTML = "<li class='info-msg'>Impossible de joindre mp3quran.net. Vérifiez votre connexion Internet.</li>";
    return;
  }
  mqSearch();
}
$('#btn-quran').addEventListener('click', () => openQuran());

function mqShowPick() {
  mqCurrent = null;
  $('#mq-pick').hidden = false;
  $('#mq-surahs').hidden = true;
  $('#mq-stream').hidden = $('#mq-download').hidden = true;
}

let mqTimer = null;
$('#mq-search').addEventListener('input', () => { clearTimeout(mqTimer); mqTimer = setTimeout(mqSearch, 200); });
$('#mq-search').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); mqSearch(); } });

async function mqSearch() {
  if (!mqData) return;
  const raw = $('#mq-search').value.trim();
  const ul = $('#mq-results');
  let found;
  if (/mp3quran\.net\//i.test(raw)) {
    ul.innerHTML = '<li class="info-msg">Lecture de la page…</li>';
    found = await mqFromPage(raw);
    if (found === null) return;
    if (found.length === 1) return mqOpen(found[0]);
  } else {
    const words = normAr(raw).split(/\s+/).filter(Boolean);
    found = mqData.moshafs.filter((m) => words.every((w) => m.key.includes(w)));
  }
  if (!found.length) { ul.innerHTML = '<li class="info-msg">Aucun récitateur trouvé.</li>'; return; }
  const MAX = 80;
  ul.innerHTML = found.slice(0, MAX).map((m) => `<li><button type="button" data-m="${m.id}">
      <span class="who"><b dir="auto">${esc(m.reciter)}</b><small dir="auto">${esc(m.name)}${m.latin ? ' · ' + esc(m.latin) : ''}</small></span>
      <span class="count">${m.list.length} sourates</span></button></li>`).join('')
    + (found.length > MAX ? `<li class="info-msg">… et ${found.length - MAX} autres : précisez la recherche.</li>` : '');
}
// Trouve la ou les récitations présentes sur une page mp3quran.net
async function mqFromPage(url) {
  const ul = $('#mq-results');
  let html = '';
  try {
    let res = await fetch(url).catch(() => null);
    if ((!res || !res.ok) && state.proxy) res = await fetch('/proxy?url=' + encodeURIComponent(url));
    if (!res || !res.ok) throw new Error();
    html = await res.text();
  } catch {
    ul.innerHTML = "<li class='info-msg'>Impossible de lire cette page. Tapez plutôt le nom du récitateur.</li>";
    return null;
  }
  const ids = new Set();
  for (const m of html.matchAll(/read_id&quot;:(\d+)|read_id":(\d+)|data-id="(\d+)" data-group="reads"/g)) ids.add(Number(m[1] || m[2] || m[3]));
  return mqData.moshafs.filter((m) => ids.has(m.id));
}

$('#mq-results').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-m]');
  if (b) mqOpen(mqData.moshafs.find((m) => m.id === Number(b.dataset.m)));
});
$('#mq-back').addEventListener('click', mqShowPick);

function mqOpen(m) {
  if (!m) return;
  mqCurrent = m;
  $('#mq-pick').hidden = true;
  $('#mq-surahs').hidden = false;
  $('#mq-stream').hidden = $('#mq-download').hidden = false;
  $('#mq-title').innerHTML = `<b dir="auto">${esc(m.reciter)}</b><small dir="auto">${esc(m.name)} · ${m.list.length} sourates</small>`;
  $('#mq-list').innerHTML = m.list.map((n) => {
    const have = state.items.find((i) => i.url === mqUrl(m, n));
    return `<li><label><input type="checkbox" data-n="${n}" checked>
      <i class="num">${pad3(n)}</i><span dir="auto">${esc(mqSurahName(n))}</span>
      ${have?.blob ? '<b class="pill">✔</b>' : ''}</label></li>`;
  }).join('');
  $('#mq-all').checked = true;
  mqCount();
}
function mqSelected() {
  return [...$('#mq-list').querySelectorAll('input:checked')].map((c) => Number(c.dataset.n));
}
function mqCount() {
  const n = mqSelected().length;
  const btn = $('#mq-download');
  btn.lastChild.textContent = `Télécharger (${n})`;
  btn.disabled = $('#mq-stream').disabled = !n;
  const total = $('#mq-list').querySelectorAll('input').length;
  $('#mq-all').checked = n === total;
  $('#mq-all').indeterminate = n > 0 && n < total;
}
$('#mq-list').addEventListener('change', mqCount);
$('#mq-all').addEventListener('change', (e) => {
  $('#mq-list').querySelectorAll('input').forEach((c) => { c.checked = e.target.checked; });
  mqCount();
});
$('#mq-stream').addEventListener('click', () => mqImport(false));
$('#mq-download').addEventListener('click', () => mqImport(true));

// Ajoute les sourates choisies à la bibliothèque et à une playlist, puis les télécharge si demandé.
async function mqImport(download) {
  const m = mqCurrent;
  const nums = mqSelected();
  if (!m || !nums.length) return;
  if (!DB.db) return toast('Stockage local indisponible.', 'error');
  const plName = `${m.reciter} — ${m.name}`;
  let pl = state.playlists.find((p) => p.name === plName);
  if (!pl) { pl = { id: uid(), name: plName, items: [], created: Date.now() }; state.playlists.push(pl); }

  const toFetch = [];
  let t = Date.now();
  for (const n of nums) {
    const url = mqUrl(m, n);
    let item = state.items.find((i) => i.url === url);
    if (!item) {
      item = {
        id: uid(), name: `${pad3(n)} ${mqSurahName(n)}`, artist: m.reciter, filename: pad3(n) + '.mp3',
        kind: 'audio', mime: 'audio/mpeg', url, size: 0, added: t--,
      };
      await DB.put(item);
      state.items.push(item);
    } else if (!item.artist) {
      item.artist = m.reciter;
      await DB.put(item);
    }
    if (!pl.items.includes(item.id)) pl.items.push(item.id);
    if (download && !item.blob) toFetch.push(item);
  }
  // Garde la playlist dans l'ordre des sourates
  const order = (id) => Number((findItem(id)?.filename || '').slice(0, 3)) || 999;
  if (pl.items.every((id) => findItem(id)?.url?.startsWith(m.server))) pl.items.sort((a, b) => order(a) - order(b));
  savePlaylists();

  mqDialog.close();
  // Affiche la playlist
  document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x.dataset.filter === 'playlists'));
  state.filter = 'playlists';
  openPlaylist(pl.id);

  if (!download) {
    toast(`${nums.length} sourate(s) ajoutée(s) à la playlist « ${plName} »`);
    if (player.paused) playPlaylist(pl);
    return;
  }
  if (!toFetch.length) return toast('Toutes ces sourates sont déjà téléchargées ✔');
  toast(`Téléchargement de ${toFetch.length} sourate(s)… Vous pouvez écouter pendant ce temps.`);
  // Le bilan s'affiche quand tous les téléchargements sont terminés (voir runDownload)
  toFetch.forEach((it) => downloadMedia(it.url, it.name, it.id, { artist: m.reciter, quiet: true }));
}

/* ================= Stockage ================= */
async function updateStorage() {
  if (!navigator.storage?.estimate) return;
  const { usage = 0, quota = 0 } = await navigator.storage.estimate();
  const n = state.items.filter((i) => i.blob).length;
  $('#storage').textContent = `${n} média${n > 1 ? 's' : ''} hors-ligne · ${fmtSize(usage) || '0 o'} utilisés sur ${fmtSize(quota)}`;
}

/* ================= Installation (PWA) ================= */
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvt = e;
  $('#btn-install').hidden = false;
});
$('#btn-install').addEventListener('click', async () => {
  if (!installEvt) return;
  installEvt.prompt();
  await installEvt.userChoice;
  installEvt = null;
  $('#btn-install').hidden = true;
});
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

/* Hauteur réelle de la barre du bas → les panneaux remplissent exactement l'espace au-dessus */
{
  const controls = $('#controls');
  const setH = () => document.documentElement.style.setProperty('--controls-h', controls.offsetHeight + 'px');
  setH();
  if ('ResizeObserver' in window) new ResizeObserver(setH).observe(controls);
  else window.addEventListener('resize', setH);
}

/* ================= Démarrage ================= */
(async function init() {
  syncModes();
  stage.classList.add('empty');
  try {
    await DB.open();
    state.items = await DB.all();
  } catch {
    toast("Stockage local indisponible : la bibliothèque ne sera pas conservée.", 'error');
  }
  renderList();
  updateStorage();
  navigator.storage?.persist?.().catch(() => {});

  const last = localStorage.getItem('last');
  if (last && findItem(last)) load(last, false);

  // Détecte le serveur local (relais), puis reprend les téléchargements interrompus
  fetch('api/ping').then((r) => (r.ok ? r.json() : null))
    .then((j) => { state.proxy = j?.app === 'mediaplayer'; })
    .catch(() => {})
    .finally(() => { if (DB.db) resumeDownloads(true); });

  // Lien partagé depuis une autre application (Android : « Partager » → MediaPlayer)
  const params = new URLSearchParams(location.search);
  const shared = params.get('url') || (params.get('text') || '').match(/https?:\/\/\S+/)?.[0];
  if (shared) {
    history.replaceState(null, '', location.pathname);
    if (/mp3quran\.net\//i.test(shared)) openQuran(shared);
    else openUrlDialog(shared, params.get('title') || '');
  }
})();
