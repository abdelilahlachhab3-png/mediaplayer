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
  fullscreenExit: 'M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z',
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
  cloud: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z',
  quran: 'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z',
  replay: 'M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  heartOutline: 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z',
  settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z',
  upload: 'M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z',
  refresh: 'M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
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

/* ================= YouTube ================= */
// Identifiant d'une vidéo YouTube (watch, youtu.be, shorts, embed, live ; www., m., music.)
function youtubeId(url) {
  try {
    const u = new URL(url);
    const h = u.hostname.replace(/^(www|m|music)\./, '');
    let id = null;
    if (h === 'youtu.be') id = u.pathname.split('/')[1];
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
      id = u.searchParams.get('v') || (u.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/) || [])[2];
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
const ytWatchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;

/* Lecteur unique pour le reste de l'application : il se comporte comme l'élément <video>
   (src, play, pause, currentTime, duration, volume, événements…), mais confie les liens
   YouTube au lecteur officiel intégré de YouTube (les vidéos YouTube ne sont pas des fichiers
   lisibles directement, et leurs conditions imposent leur lecteur). */
function createPlayer(video) {
  const bus = new EventTarget();
  const fire = (t) => bus.dispatchEvent(new Event(t));
  const yt = { on: false, id: null, p: null, ready: false, api: null, paused: true, ended: false, dur: NaN, meta: false,
    wantPlay: false, seek: null, timer: null, err: 0, host: null };
  ['play', 'pause', 'ended', 'error', 'loadedmetadata', 'durationchange', 'timeupdate', 'seeking']
    .forEach((t) => video.addEventListener(t, () => { if (!yt.on) fire(t); }));
  video.addEventListener('volumechange', () => fire('volumechange'));

  function loadApi() {
    if (yt.api) return yt.api;
    yt.api = new Promise((resolve, reject) => {
      if (window.YT?.Player) return resolve();
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prevReady?.(); resolve(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { yt.api = null; s.remove(); reject(new Error('api')); };
      document.head.append(s);
    });
    return yt.api;
  }
  const now = () => {
    if (yt.seek && Date.now() - yt.seek.at < 800) return yt.seek.t; // juste après un saut, YouTube renvoie encore l'ancienne position
    try { return yt.p?.getCurrentTime?.() || 0; } catch { return 0; }
  };
  function tick() {
    if (!yt.on || !yt.ready) return;
    const d = yt.p.getDuration?.() || 0;
    if (d > 0 && d !== yt.dur) {
      yt.dur = d;
      fire('durationchange');
      if (!yt.meta) { yt.meta = true; fire('loadedmetadata'); }
    }
    if (!yt.paused) fire('timeupdate');
  }
  function onState(e) {
    if (!yt.on) return;
    const S = window.YT.PlayerState;
    yt.ended = e.data === S.ENDED;
    if (e.data === S.PLAYING) {
      if (yt.paused) { yt.paused = false; fire('play'); }
      tick();
    } else if (e.data === S.PAUSED) {
      if (!yt.paused) { yt.paused = true; fire('pause'); }
    } else if (e.data === S.ENDED) {
      if (!yt.paused) { yt.paused = true; fire('pause'); }
      fire('ended');
    }
  }
  function applySettings() {
    yt.p.setVolume(Math.round(video.volume * 100));
    if (video.muted) yt.p.mute(); else yt.p.unMute();
    yt.p.setPlaybackRate(video.playbackRate);
  }
  async function open(id) {
    yt.on = true; yt.id = id; yt.paused = true; yt.dur = NaN; yt.meta = false; yt.ended = false;
    yt.wantPlay = false; yt.seek = null; yt.err = 0;
    video.pause(); video.removeAttribute('src'); video.load();
    stage.classList.add('is-yt');
    try { await loadApi(); } catch {
      if (yt.id === id) { yt.err = -1; fire('error'); }
      return;
    }
    if (!yt.on || yt.id !== id) return;
    if (yt.p) {
      if (!yt.ready) return; // onReady chargera la vidéo voulue
      if (yt.wantPlay) yt.p.loadVideoById(id); else yt.p.cueVideoById(id);
      applySettings();
      return;
    }
    if (!yt.host) {
      yt.host = document.createElement('div');
      yt.host.className = 'yt-wrap';
      yt.host.innerHTML = '<div></div>';
      video.after(yt.host);
    }
    yt.p = new window.YT.Player(yt.host.firstChild, {
      host: 'https://www.youtube-nocookie.com',
      width: '100%', height: '100%',
      playerVars: { playsinline: 1, controls: 0, rel: 0, fs: 0, disablekb: 1, iv_load_policy: 3, modestbranding: 1 },
      events: {
        onReady: () => {
          yt.ready = true;
          if (!yt.on) return;
          if (yt.wantPlay) yt.p.loadVideoById(yt.id); else yt.p.cueVideoById(yt.id);
          applySettings();
        },
        onStateChange: onState,
        onError: (e) => { if (yt.on) { yt.err = e.data; fire('error'); } },
      },
    });
    yt.timer = yt.timer || setInterval(tick, 250);
  }
  function close() {
    if (!yt.on) return;
    yt.on = false; yt.id = null;
    try { yt.p?.stopVideo?.(); } catch { /* lecteur pas prêt */ }
    stage.classList.remove('is-yt');
    if (!yt.paused) { yt.paused = true; fire('pause'); }
  }

  return {
    addEventListener: (...a) => bus.addEventListener(...a),
    get src() { return yt.on ? ytWatchUrl(yt.id) : video.src; },
    set src(v) {
      const id = youtubeId(v);
      if (id) return open(id);
      close();
      video.src = v;
    },
    getAttribute: (n) => (yt.on && n === 'src' ? ytWatchUrl(yt.id) : video.getAttribute(n)),
    removeAttribute(n) { if (n === 'src') close(); video.removeAttribute(n); },
    load: () => video.load(),
    play() {
      if (!yt.on) return video.play();
      yt.wantPlay = true;
      if (yt.ready) yt.p.playVideo();
      return Promise.resolve();
    },
    pause() {
      if (!yt.on) return video.pause();
      yt.wantPlay = false;
      if (yt.ready) yt.p.pauseVideo();
    },
    get paused() { return yt.on ? yt.paused : video.paused; },
    get duration() { return yt.on ? yt.dur : video.duration; },
    get currentTime() { return yt.on ? now() : video.currentTime; },
    set currentTime(t) {
      if (!yt.on) { video.currentTime = t; return; }
      if (!yt.ready) return;
      yt.seek = { t, at: Date.now() };
      yt.p.seekTo(t, true);
      fire('seeking');
      fire('timeupdate');
    },
    get seeking() { return yt.on ? false : video.seeking; },
    get ended() { return yt.on ? yt.ended : video.ended; },
    get readyState() { return yt.on ? (yt.meta ? 4 : 0) : video.readyState; },
    get playbackRate() { return video.playbackRate; },
    set playbackRate(r) { video.playbackRate = r; if (yt.on && yt.ready) yt.p.setPlaybackRate(r); },
    get volume() { return video.volume; },
    set volume(v) { video.volume = v; if (yt.ready) yt.p.setVolume(Math.round(v * 100)); },
    get muted() { return video.muted; },
    set muted(m) { video.muted = m; if (yt.ready) { if (m) yt.p.mute(); else yt.p.unMute(); } },
    requestPictureInPicture: () => (yt.on ? Promise.reject(new Error('youtube')) : video.requestPictureInPicture()),
    get webkitEnterFullscreen() { return !yt.on && video.webkitEnterFullscreen ? () => video.webkitEnterFullscreen() : undefined; },
    get isYoutube() { return yt.on; },
    // Message d'erreur YouTube lisible (0 = pas une erreur YouTube)
    get ytError() { return yt.on ? yt.err : 0; },
    // Titre et chaîne de la vidéo YouTube en cours
    ytMeta() {
      if (!yt.on || !yt.ready) return null;
      try { const d = yt.p.getVideoData(); return d?.title ? { title: d.title, author: d.author || '' } : null; } catch { return null; }
    },
  };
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

/* ================= Paramètres ================= */
const APP_VERSION = '2.0.3';
const SETTINGS_DEFAULT = { theme: 'dark', resume: true, autoNext: true };
let settings = { ...SETTINGS_DEFAULT };
try { settings = { ...SETTINGS_DEFAULT, ...JSON.parse(localStorage.getItem('settings') || '{}') }; } catch { /* valeurs par défaut */ }
const saveSettings = () => localStorage.setItem('settings', JSON.stringify(settings));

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
const stage = $('#stage');
const player = createPlayer($('#player'));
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

/* Répétition d'un passage A-B : count = nombre de lectures voulues (0 = sans fin), played = lecture en cours */
const ab = { a: null, b: null, count: 0, played: 1, prev: 0, timer: null };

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
  const yid = !i.blob && youtubeId(i.url);
  const badge = i.blob ? '<span class="pill">hors-ligne</span>'
    : yid ? '<span class="pill yt">YouTube</span>' : '<span class="pill stream">en ligne</span>';
  const fav = i.fav ? `<span class="fav-mark" title="Favori">${svg('heart')}</span>` : '';
  const pos = settings.resume && positions[i.id];
  const resume = pos && i.duration
    ? `<div class="resume" title="Reprise à ${fmtTime(pos)}"><i style="width:${Math.min(100, (pos / i.duration) * 100).toFixed(1)}%"></i></div>`
    : '';
  const main = i.blob
    ? `<button data-act="save" title="Enregistrer sur l'appareil">${svg('save')}</button>`
    : yid ? ''
    : `<button data-act="dl" title="Télécharger pour l'écoute hors-ligne">${svg('download')}</button>`;
  const thumb = yid
    ? `<div class="thumb video yt" style="background-image:url('https://i.ytimg.com/vi/${yid}/mqdefault.jpg')"></div>`
    : `<div class="thumb ${i.kind}">${svg(i.kind === 'audio' ? 'music' : 'movie')}</div>`;
  return `<li class="item ${i.id === state.currentId ? 'active' : ''}" data-id="${i.id}">
    ${thumb}
    <div class="info">
      <div class="name-row"><span class="name" dir="auto" title="${esc(i.name)}">${esc(i.name)}</span>${fav}${badge}</div>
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
    if (pl?.virtual && !pl.items.length) msg = "Aucun favori pour l'instant.<br>Touchez ♡ à côté du titre en cours de lecture, ou menu ⋮ d'un média → « Ajouter aux favoris ».";
    else if (pl && !pl.items.some(findItem)) msg = "Cette playlist est vide.<br>Menu ⋮ d'un média → « Ajouter à une playlist ».";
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
    { label: it.fav ? 'Retirer des favoris' : 'Ajouter aux favoris', icon: it.fav ? 'heart' : 'heartOutline', action: () => toggleFav(it) },
    { label: 'Renommer', icon: 'edit', action: () => openRename(it) },
    { label: 'Ajouter à une playlist', icon: 'playlistAdd', action: () => openPlaylistPicker(it) },
  ];
  if (pl && !pl.virtual) {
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
    if (it.url) entries.push({ label: `Libérer l'espace (${fmtSize(it.blob.size)}) — garder en ligne`, icon: 'cloud', action: () => freeItems([it], it.name) });
  } else if (youtubeId(it.url)) {
    entries.push({ label: 'Ouvrir dans YouTube', icon: 'link', action: () => window.open(it.url, '_blank', 'noopener') });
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
/* Playlist virtuelle « Favoris » : construite à la volée à partir des médias marqués ❤ */
const FAV_ID = '__fav';
function favPlaylist() {
  const items = state.items.filter((i) => i.fav).sort((a, b) => (b.favAt || 0) - (a.favAt || 0)).map((i) => i.id);
  return { id: FAV_ID, name: 'Favoris', virtual: true, items };
}
function findPl(id) { return id === FAV_ID ? favPlaylist() : state.playlists.find((p) => p.id === id); }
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
  const pls = [favPlaylist(), ...state.playlists].filter((p) => !q || p.name.toLowerCase().includes(q));
  if (!pls.length) { ul.innerHTML = '<li class="empty-list">Aucun résultat.</li>'; return; }
  ul.innerHTML = pls.map((p) => `<li class="item" data-pl="${p.id}">
    <div class="thumb ${p.virtual ? 'fav' : 'pl'}">${svg(p.virtual ? 'heart' : 'queue')}</div>
    <div class="info"><div class="name" dir="auto" title="${esc(p.name)}">${esc(p.name)}</div><div class="meta">${plStats(p)}</div></div>
    <div class="actions"><button data-act="pl-play" title="Lire">${svg('play')}</button>
      <button data-act="pl-more" title="Plus d'options">${svg('more')}</button></div>
  </li>`).join('') + (state.playlists.length || q ? ''
    : `<li class="empty-list small">Créez vos propres playlists avec « Nouvelle playlist ».</li>`);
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
    ...(() => {
      const freeable = pl.items.map(findItem).filter((i) => i?.blob && i.url);
      return freeable.length ? [{ label: `Libérer l'espace (${fmtSize(sizeOf(freeable))})`, icon: 'cloud', action: () => freeItems(freeable, pl.name) }] : [];
    })(),
    ...(pl.virtual ? [] : [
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
    ]),
  ]);
}

/* --- Favoris --- */
async function toggleFav(it) {
  it.fav = !it.fav;
  if (it.fav) it.favAt = Date.now(); else { delete it.fav; delete it.favAt; }
  try { await DB.put(it); } catch { /* conservé en mémoire pour cette session */ }
  if (it.id === state.currentId) {
    syncFavBtn();
    const btn = $('#btn-fav');
    btn.classList.remove('pulse');
    if (it.fav) { void btn.offsetWidth; btn.classList.add('pulse'); }
  }
  renderList();
  toast(it.fav ? `❤ Ajouté aux favoris` : 'Retiré des favoris');
}
function syncFavBtn() {
  const btn = $('#btn-fav');
  const it = findItem(state.currentId);
  btn.hidden = !it;
  if (!it) return;
  setIcon(btn, it.fav ? 'heart' : 'heartOutline');
  btn.classList.toggle('on', !!it.fav);
  btn.title = it.fav ? 'Retirer des favoris (H)' : 'Ajouter aux favoris (H)';
  btn.setAttribute('aria-pressed', it.fav ? 'true' : 'false');
}
$('#btn-fav').addEventListener('click', () => { const it = findItem(state.currentId); if (it) toggleFav(it); });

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
  if (state.currentId !== id) clearAb(true);
  state.currentId = id;
  pendingResume = settings.resume && positions[id] ? { id, t: positions[id] } : null;
  localStorage.setItem('last', id);
  if (currentURL) { URL.revokeObjectURL(currentURL); currentURL = null; }
  if (it.blob) { currentURL = URL.createObjectURL(it.blob); player.src = currentURL; }
  else player.src = it.url;
  player.playbackRate = Number($('#speed').value);
  stage.classList.remove('empty');
  stage.classList.toggle('is-audio', it.kind === 'audio');
  $('#np-title').textContent = it.name;
  const isYt = !it.blob && !!youtubeId(it.url);
  $('#np-sub').textContent = (it.artist || (it.kind === 'audio' ? 'Audio' : 'Vidéo')) + (it.blob ? ' · hors-ligne' : isYt ? ' · YouTube' : ' · streaming');
  document.title = it.name + ' — MediaPlayer';
  $('#btn-pip').disabled = it.kind === 'audio' || isYt || !document.pictureInPictureEnabled;
  syncFavBtn();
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
  if (abActive() && abLoop()) return; // B est à la toute fin du média
  if (positions[state.currentId]) { delete positions[state.currentId]; persistPositions(); }
  if (sleep.endOfTrack) {
    setSleep(0, true);
    toast('Minuteur de veille : lecture arrêtée 🌙');
    return renderList();
  }
  if (state.repeat === 'one') { player.currentTime = 0; player.play(); }
  else if (settings.autoNext) step(1, true);
});

/* --- Reprise de lecture --- */
// Retourne true si la position mémorisée a changé
function savePos(force) {
  const id = state.currentId;
  const d = player.duration;
  if (!id || !settings.resume || pendingResume || !isFinite(d) || d < RESUME_MIN) return false;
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
  const yerr = player.ytError;
  if (yerr === 101 || yerr === 150) toast("Cette vidéo YouTube ne peut pas être lue ici : son propriétaire l'interdit hors de YouTube, ou elle n'est plus disponible. Ouvrez-la dans l'application YouTube (menu ⋮).", 'error');
  else if (yerr === 100) toast('Cette vidéo YouTube est introuvable (supprimée ou privée).', 'error');
  else if (yerr === -1) toast('Impossible de joindre YouTube. Vérifiez votre connexion Internet.', 'error');
  else if (yerr) toast('YouTube ne peut pas lire cette vidéo.', 'error');
  else toast('Impossible de lire ce média (format non pris en charge ou lien invalide).', 'error');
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
  // Vidéo YouTube ajoutée sans nom : on prend son vrai titre et sa chaîne
  const meta = player.ytMeta();
  if (it && meta && (it.ytAuto || it.name === youtubeId(it.url))) {
    it.name = meta.title;
    if (!it.artist && meta.author) it.artist = meta.author;
    delete it.ytAuto;
    $('#np-title').textContent = it.name;
    document.title = it.name + ' — MediaPlayer';
    updateMediaSession(it);
    DB.put(it).catch(() => {});
    renderList();
  }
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
player.addEventListener('durationchange', () => { $('#t-dur').textContent = fmtTime(player.duration); syncAb(); });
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
// En plein écran, si la barre était cachée, le premier toucher la fait seulement réapparaître
$('#stage-play').addEventListener('click', () => { if (fsWasIdle) { fsWasIdle = false; return; } togglePlay(); });
// Double-clic (souris) = plein écran ; ignoré au doigt, où deux touchers rapprochés
// (afficher la barre puis mettre en pause) feraient sortir du plein écran par surprise.
let lastPointerType = 'mouse';
$('#stage-play').addEventListener('pointerdown', (e) => { lastPointerType = e.pointerType; });
$('#stage-play').addEventListener('dblclick', () => { if (lastPointerType !== 'touch') toggleFullscreen(); });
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

/* --- Plein écran avec les commandes ---
   Seul l'élément en plein écran est affiché : on y déplace la barre de commandes,
   le menu et les notifications, puis on les remet en place à la sortie. */
const controlsEl = $('#controls');
const controlsNext = controlsEl.nextElementSibling; // pour la remettre exactement à sa place
let fsTimer = null;
let fsWasIdle = false;
let overControls = false; // souris (pas le doigt : sur écran tactile le « survol » reste collé) sur la barre
controlsEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') overControls = true; });
controlsEl.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { overControls = false; fsWake(); } });
document.addEventListener('fullscreenchange', () => {
  const fs = document.fullscreenElement === stage;
  hideMenu();
  if (fs) stage.append(controlsEl, $('#menu'), $('#toasts'));
  else {
    document.body.insertBefore(controlsEl, controlsNext);
    document.body.append($('#menu'), $('#toasts'));
  }
  stage.classList.toggle('fs', fs);
  overControls = false;
  syncControlsH(); // la barre n'a pas la même hauteur en plein écran : on remesure à la sortie
  setIcon($('#btn-full'), fs ? 'fullscreenExit' : 'fullscreen');
  $('#btn-full').title = fs ? 'Quitter le plein écran (F)' : 'Plein écran (F)';
  fsWake();
});
// Vidéo en lecture : la barre se cache après 3 s sans mouvement, et revient au moindre geste
function fsWake() {
  stage.classList.remove('idle');
  clearTimeout(fsTimer);
  if (!stage.classList.contains('fs') || stage.classList.contains('is-audio')) return;
  fsTimer = setTimeout(() => {
    if (!player.paused && menuEl.hidden && !overControls) stage.classList.add('idle');
  }, 3000);
}
stage.addEventListener('pointermove', fsWake);
stage.addEventListener('pointerdown', () => { fsWasIdle = stage.classList.contains('idle'); fsWake(); }, true);
stage.addEventListener('keydown', fsWake);
player.addEventListener('play', fsWake);
player.addEventListener('pause', fsWake);
$('#btn-pip').addEventListener('click', async () => {
  try {
    if (document.pictureInPictureElement) await document.exitPictureInPicture();
    else await player.requestPictureInPicture();
  } catch { toast("Image dans l'image indisponible.", 'error'); }
});

/* --- Reculer / avancer de 10 s --- */
function skip(sec) {
  if (!state.currentId || !isFinite(player.duration)) return;
  player.currentTime = Math.min(Math.max(0, player.currentTime + sec), Math.max(0, player.duration - 0.1));
}
$('#btn-back10').addEventListener('click', () => skip(-10));
$('#btn-fwd10').addEventListener('click', () => skip(10));

/* --- Répéter un passage A-B (mémorisation) --- */
// 1er clic : début A · 2e clic : fin B (la boucle démarre) · ensuite : menu (nombre de fois, désactiver)
const abActive = () => ab.a !== null && ab.b !== null;
$('#btn-ab').addEventListener('click', (e) => {
  if (!state.currentId || !isFinite(player.duration)) return toast("Lancez d'abord un média.");
  const t = player.currentTime;
  if (ab.a === null) {
    ab.a = t;
    toast(`Début du passage (A) : ${fmtTime(t)}. Cliquez à nouveau sur A-B à la fin du passage.`);
  } else if (ab.b === null) {
    if (t <= ab.a + 1) return toast('La fin (B) doit être après le début (A). Avancez la lecture puis recliquez.', 'error');
    ab.b = t;
    ab.count = 0;
    ab.played = 1;
    player.currentTime = ab.a;
    ab.prev = ab.a;
    clearInterval(ab.timer);
    ab.timer = setInterval(abCheck, 50); // vérification fine pour reboucler pile sur B
    toast(`Répétition de ${fmtTime(ab.a)} à ${fmtTime(ab.b)} — cliquez sur A-B pour choisir le nombre de fois`);
  } else {
    const label = (n) => (n ? `${n} fois` : 'Sans fin');
    showMenu(e.currentTarget, [
      { title: `Passage ${fmtTime(ab.a)} → ${fmtTime(ab.b)}${ab.count ? ` · lecture ${ab.played}/${ab.count}` : ''}` },
      ...[3, 5, 7, 10, 0].map((n) => ({ label: label(n), checked: ab.count === n, action: () => { ab.count = n; ab.played = 1; syncAb(); toast(`Le passage sera répété : ${label(n).toLowerCase()}`); } })),
      '-',
      { label: 'Recommencer le passage', icon: 'replay', action: () => { ab.played = 1; player.currentTime = ab.a; syncAb(); } },
      { label: 'Désactiver la répétition', icon: 'close', action: () => clearAb() },
    ]);
  }
  syncAb();
});
function abCheck() {
  if (!abActive()) return;
  const t = player.currentTime;
  // Un saut manuel (barre de progression, ±10 s) ne doit pas déclencher la boucle :
  // on ne reboucle que si la lecture vient de franchir B (moins d'1 s après B).
  if (player.seeking) { ab.prev = t; return; }
  if (ab.prev < ab.b && t >= ab.b && t < ab.b + 1) abLoop();
  else ab.prev = t;
}
player.addEventListener('seeking', () => { ab.prev = player.currentTime; });
// Appelé quand B est atteint ; renvoie true si la lecture repart de A
function abLoop() {
  if (!ab.count || ab.played < ab.count) {
    ab.played++;
    player.currentTime = ab.a;
    ab.prev = ab.a;
    if (player.paused) player.play().catch(() => {});
    syncAb();
    return true;
  }
  clearAb(true);
  toast('Répétition du passage terminée ✔');
  return false;
}
function clearAb(silent = false) {
  const was = ab.a !== null;
  clearInterval(ab.timer);
  Object.assign(ab, { a: null, b: null, count: 0, played: 1, timer: null });
  syncAb();
  if (was && !silent) toast('Répétition désactivée');
}
function syncAb() {
  const btn = $('#btn-ab');
  const badge = $('#ab-badge');
  const range = $('#ab-range');
  btn.classList.toggle('on', abActive());
  btn.classList.toggle('half', ab.a !== null && ab.b === null);
  badge.hidden = !abActive();
  badge.textContent = ab.count ? `${Math.min(ab.played, ab.count)}/${ab.count}` : '∞';
  btn.title = abActive() ? `Passage ${fmtTime(ab.a)} → ${fmtTime(ab.b)} (cliquer pour les options)`
    : ab.a !== null ? 'Cliquer pour marquer la fin du passage (B)' : 'Répéter un passage A-B (A)';
  const d = player.duration;
  range.hidden = ab.a === null || !isFinite(d) || !d;
  if (range.hidden) return;
  const pos = (t) => `calc(7px + (100% - 14px) * ${(t / d).toFixed(5)})`;
  range.classList.toggle('only-a', ab.b === null);
  range.style.left = pos(ab.a);
  range.style.width = ab.b === null ? '0px' : `calc((100% - 14px) * ${((ab.b - ab.a) / d).toFixed(5)})`;
}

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
  if (e.target.matches?.('input, select, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  const actions = {
    ' ': togglePlay, k: togglePlay,
    arrowright: () => { player.currentTime = Math.min(player.duration || 0, player.currentTime + 5); },
    arrowleft: () => { player.currentTime = Math.max(0, player.currentTime - 5); },
    arrowup: () => { player.volume = Math.min(1, player.volume + 0.05); vol.value = player.volume; },
    arrowdown: () => { player.volume = Math.max(0, player.volume - 0.05); vol.value = player.volume; },
    n: () => step(1), p: prev, m: () => { player.muted = !player.muted; },
    f: toggleFullscreen, s: () => $('#btn-shuffle').click(), r: () => $('#btn-repeat').click(),
    a: () => $('#btn-ab').click(), j: () => skip(-10), l: () => skip(10),
    h: () => { const it = findItem(state.currentId); if (it) toggleFav(it); },
    '?': () => openSettings(true),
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
  if (action === 'download' && youtubeId(url)) {
    toast('Les vidéos YouTube ne se téléchargent pas : elle est ajoutée pour être lue en ligne.');
    return addStream(url, name);
  }
  if (action === 'stream') addStream(url, name);
  if (action === 'download') downloadMedia(url, name);
});

async function addStream(url, name) {
  const yid = youtubeId(url);
  if (yid) url = ytWatchUrl(yid); // une seule forme de lien, pour repérer les doublons
  const existing = state.items.find((i) => i.url === url || (yid && youtubeId(i.url) === yid));
  if (existing) return load(existing.id, true);
  const fname = yid ? 'YouTube' : nameFromUrl(url);
  const item = {
    id: uid(), name: name || (yid ? 'Vidéo YouTube' : stripExt(fname)), filename: fname,
    kind: yid ? 'video' : kindOf('', url) || 'video',
    url, size: 0, added: Date.now(),
  };
  if (yid && !name) item.ytAuto = true;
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
  if (youtubeId(url)) {
    if (!extra.quiet) toast('Les vidéos YouTube ne peuvent pas être téléchargées : elles se lisent en ligne.', 'error');
    return Promise.resolve();
  }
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
    syncFavBtn();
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

/* --- Gestion du stockage : place prise par playlist, libérer l'espace --- */
const storageDialog = $('#storage-dialog');
const sizeOf = (its) => its.reduce((s, i) => s + (i.blob?.size || 0), 0);
let stGroups = [];
$('#btn-storage').addEventListener('click', () => { renderStorage(); storageDialog.showModal(); });

async function renderStorage() {
  const offline = state.items.filter((i) => i.blob);
  const est = navigator.storage?.estimate ? await navigator.storage.estimate().catch(() => ({})) : {};
  const usage = est.usage || sizeOf(offline);
  const quota = est.quota || 0;
  $('#st-summary').innerHTML = `<b>${fmtSize(usage) || '0 o'}</b> utilisés${quota ? ` sur ${fmtSize(quota)} disponibles` : ''}
    · ${offline.length} média${offline.length > 1 ? 's' : ''} hors-ligne
    ${quota ? `<div class="st-bar"><i style="width:${Math.min(100, (usage / quota) * 100).toFixed(1)}%"></i></div>` : ''}`;

  // Un groupe par playlist, plus les médias hors-ligne qui ne sont dans aucune playlist
  const inPl = new Set(state.playlists.flatMap((p) => p.items));
  stGroups = state.playlists.map((p) => ({ name: p.name, items: p.items.map(findItem).filter(Boolean) }));
  const loose = state.items.filter((i) => !inPl.has(i.id));
  if (loose.some((i) => i.blob)) stGroups.push({ name: 'Médias hors playlist', items: loose, other: true });
  stGroups.forEach((g) => { g.size = sizeOf(g.items); });
  stGroups.sort((a, b) => b.size - a.size);

  $('#st-list').innerHTML = stGroups.length ? stGroups.map((g, i) => {
    const off = g.items.filter((x) => x.blob);
    const freeable = off.filter((x) => x.url);
    const local = off.length - freeable.length;
    return `<li><div class="st-name"><b dir="auto">${esc(g.name)}</b>
        <small>${off.length}/${g.items.length} hors-ligne${local ? ` · ${local} fichier(s) de l'appareil conservé(s)` : ''}</small></div>
      <span class="st-size">${fmtSize(g.size) || '0 o'}</span>
      <button type="button" class="btn" data-g="${i}" ${freeable.length ? '' : 'disabled'}>${svg('cloud')}Libérer</button></li>`;
  }).join('') : '<li><div class="st-name"><small>Aucun média téléchargé.</small></div></li>';
}
$('#st-list').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-g]');
  if (b) freeItems(stGroups[Number(b.dataset.g)].items, stGroups[Number(b.dataset.g)].name);
});

// Supprime les fichiers téléchargés ; les médias restent (écoute en ligne, retéléchargeables).
// Les fichiers ouverts depuis l'appareil (sans lien) ne sont jamais touchés : ils seraient perdus.
async function freeItems(items, label) {
  const todo = items.filter((i) => i.blob && i.url);
  if (!todo.length) return;
  const size = sizeOf(todo);
  const n = todo.length;
  if (!confirm(`Libérer ${fmtSize(size)} — « ${label} » ?\n\n${n} média${n > 1 ? 's' : ''} resteront dans la bibliothèque et s'écouteront en ligne. Vous pourrez les retélécharger quand vous voulez.`)) return;
  for (const it of todo) {
    delete it.blob;
    it.size = 0;
    try { await DB.put(it); } catch { /* ignoré : réessayé à la prochaine modification */ }
    if (it.id === state.currentId) $('#np-sub').textContent = (it.artist || (it.kind === 'audio' ? 'Audio' : 'Vidéo')) + ' · streaming';
  }
  renderList();
  await updateStorage();
  if (storageDialog.open) renderStorage();
  toast(`✔ ${fmtSize(size)} libérés`);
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
/* ================= Mises à jour de l'application ================= */
// La nouvelle version s'installe en arrière-plan ; un bandeau propose de l'appliquer.
let swReg = null;
let updateRequested = false;
const updateBanner = $('#update-banner');
function showUpdateBanner() {
  updateBanner.hidden = false;
  $('#update-status').textContent = 'Une nouvelle version est prête.';
}
function watchInstalling(reg) {
  const w = reg.installing;
  if (!w) return;
  w.addEventListener('statechange', () => {
    if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner();
  });
}
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    swReg = reg;
    if (reg.waiting && navigator.serviceWorker.controller) showUpdateBanner();
    watchInstalling(reg);
    reg.addEventListener('updatefound', () => watchInstalling(reg));
    setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
  }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) swReg?.update().catch(() => {}); });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!updateRequested) return;
    savePos(true);
    location.reload();
  });
}
$('#update-now').addEventListener('click', () => {
  if (!swReg?.waiting) { updateBanner.hidden = true; return; }
  updateRequested = true;
  $('#update-now').disabled = true;
  $('#update-now').textContent = 'Mise à jour…';
  swReg.waiting.postMessage('skipWaiting');
});
$('#update-later').addEventListener('click', () => { updateBanner.hidden = true; });

/* ================= Fenêtre Paramètres ================= */
const settingsDialog = $('#settings-dialog');
const KEYS = [
  ['Espace / K', 'Lecture / pause'],
  ['← / →', 'Reculer / avancer de 5 s'],
  ['J / L', 'Reculer / avancer de 10 s'],
  ['↑ / ↓', 'Volume'],
  ['N / P', 'Média suivant / précédent'],
  ['M', 'Couper le son'],
  ['F', 'Plein écran'],
  ['S / R', 'Aléatoire / répétition'],
  ['A', 'Répéter un passage (A-B)'],
  ['H', 'Ajouter / retirer des favoris'],
  ['?', 'Ouvrir cette fenêtre'],
];
$('#set-keys').innerHTML = KEYS.map(([k, d]) =>
  `<dt>${k.split(' / ').map((x) => `<kbd>${esc(x)}</kbd>`).join(' / ')}</dt><dd>${esc(d)}</dd>`).join('');
// Pas de clavier physique sur la plupart des téléphones : la section est masquée
$('#set-keys-section').hidden = matchMedia('(hover: none) and (pointer: coarse)').matches;
$('#app-version').textContent = 'v' + APP_VERSION;

const themeMQ = matchMedia('(prefers-color-scheme: light)');
function applyTheme() {
  const t = settings.theme === 'auto' ? (themeMQ.matches ? 'light' : 'dark') : settings.theme;
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f5f3fb' : '#0f0f17');
}
themeMQ.addEventListener?.('change', () => { if (settings.theme === 'auto') applyTheme(); });

function syncSettingsUI() {
  $('#set-theme').querySelectorAll('button').forEach((b) => {
    const on = b.dataset.v === settings.theme;
    b.classList.toggle('active', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  $('#set-resume').checked = settings.resume;
  $('#set-autonext').checked = settings.autoNext;
}
function openSettings(keys = false) {
  syncSettingsUI();
  if (!settingsDialog.open) settingsDialog.showModal();
  if (keys && !$('#set-keys-section').hidden) $('#set-keys-section').scrollIntoView({ block: 'start' });
}
$('#btn-settings').addEventListener('click', () => openSettings());
$('#set-theme').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-v]');
  if (!b) return;
  settings.theme = b.dataset.v;
  saveSettings();
  applyTheme();
  syncSettingsUI();
});
$('#set-resume').addEventListener('change', (e) => {
  settings.resume = e.target.checked;
  if (!settings.resume) pendingResume = null;
  saveSettings();
  renderList();
});
$('#set-autonext').addEventListener('change', (e) => { settings.autoNext = e.target.checked; saveSettings(); });

$('#set-update').addEventListener('click', async () => {
  const status = $('#update-status');
  if (!swReg) {
    status.textContent = 'Mises à jour automatiques indisponibles ici : ouvrez la version publiée (https).';
    return;
  }
  status.textContent = 'Recherche…';
  try { await swReg.update(); } catch {
    status.textContent = 'Impossible de vérifier : pas de connexion Internet ?';
    return;
  }
  if (swReg.waiting) showUpdateBanner();
  else if (swReg.installing) status.textContent = 'Nouvelle version trouvée, téléchargement…';
  else status.textContent = 'Vous avez la dernière version ✔';
});

/* --- Sauvegarde / restauration --- */
// Les fichiers audio ne sont pas exportés (trop lourds) : seulement les infos des médias
// ayant un lien Internet, qui seront retéléchargeables, plus playlists, positions et réglages.
const ITEM_FIELDS = ['id', 'name', 'artist', 'url', 'kind', 'mime', 'filename', 'duration', 'added', 'fav', 'favAt'];
function buildBackup() {
  const items = state.items.filter((i) => i.url).map((i) => {
    const o = {};
    ITEM_FIELDS.forEach((f) => { if (i[f] !== undefined) o[f] = i[f]; });
    return o;
  });
  return {
    app: 'mediaplayer', format: 1, version: APP_VERSION, exported: new Date().toISOString(),
    settings, shuffle: state.shuffle, repeat: state.repeat,
    items,
    localFiles: state.items.length - items.length,
    // Les médias locaux restent référencés : utiles si la sauvegarde est restaurée sur le même appareil
    localRefs: state.items.filter((i) => !i.url).map((i) => ({ id: i.id, fav: i.fav, favAt: i.favAt })),
    playlists: state.playlists.map(({ id, name, items: ids, created }) => ({ id, name, items: ids, created })),
    positions,
  };
}
$('#set-export').addEventListener('click', () => {
  const data = buildBackup();
  const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = `mediaplayer-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
  const skipped = data.localFiles ? ` (${data.localFiles} fichier(s) de l'appareil non inclus)` : '';
  toast(`Sauvegarde exportée : ${data.items.length} média(s), ${data.playlists.length} playlist(s)${skipped}`);
});
$('#set-import').addEventListener('click', () => $('#import-input').click());
$('#import-input').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let data;
  try { data = JSON.parse(await file.text()); } catch { data = null; }
  if (data?.app !== 'mediaplayer' || !Array.isArray(data.items)) return toast("Ce fichier n'est pas une sauvegarde MediaPlayer.", 'error');
  try { await importBackup(data); } catch { toast("La restauration a échoué.", 'error'); }
});

async function importBackup(data) {
  if (!DB.db) return toast('Stockage local indisponible.', 'error');
  const map = {}; // id dans la sauvegarde → id local
  const added = [];
  for (const src of data.items) {
    if (typeof src?.url !== 'string' || !/^https?:\/\//i.test(src.url)) continue;
    let it = state.items.find((i) => i.url === src.url);
    if (it) {
      if (src.fav && !it.fav) { it.fav = true; it.favAt = src.favAt || Date.now(); await DB.put(it); }
    } else {
      it = { kind: 'audio', size: 0, added: Date.now() };
      ITEM_FIELDS.forEach((f) => { if (src[f] !== undefined) it[f] = src[f]; });
      it.name = String(it.name || nameFromUrl(it.url));
      if (it.kind !== 'audio' && it.kind !== 'video') it.kind = kindOf(it.mime, it.filename || it.url) || 'audio';
      if (!it.id || findItem(it.id)) it.id = uid();
      await DB.put(it);
      state.items.push(it);
      added.push(it);
    }
    if (src.id) map[src.id] = it.id;
  }
  // Fichiers de l'appareil : retrouvés seulement s'ils existent encore ici (même appareil)
  for (const ref of data.localRefs || []) {
    const it = findItem(ref.id);
    if (!it) continue;
    map[ref.id] = it.id;
    if (ref.fav && !it.fav) { it.fav = true; it.favAt = ref.favAt || Date.now(); await DB.put(it); }
  }
  let plNew = 0;
  for (const p of data.playlists || []) {
    if (!p?.name || !Array.isArray(p.items)) continue;
    const ids = p.items.map((id) => map[id]).filter(Boolean);
    let pl = state.playlists.find((x) => x.name === p.name);
    if (!pl) { pl = { id: uid(), name: String(p.name), items: [], created: p.created || Date.now() }; state.playlists.push(pl); plNew++; }
    ids.forEach((id) => { if (!pl.items.includes(id)) pl.items.push(id); });
  }
  savePlaylists();
  let posN = 0;
  for (const [id, t] of Object.entries(data.positions || {})) {
    if (map[id] && !positions[map[id]] && Number.isFinite(t)) { positions[map[id]] = t; posN++; }
  }
  if (posN) persistPositions();
  if (data.settings && typeof data.settings === 'object') {
    for (const k of Object.keys(SETTINGS_DEFAULT)) {
      if (typeof data.settings[k] === typeof SETTINGS_DEFAULT[k]) settings[k] = data.settings[k];
    }
    saveSettings();
    applyTheme();
    syncSettingsUI();
  }
  renderList();
  syncFavBtn();
  toast(`Restauration terminée : ${added.length} média(s) ajouté(s), ${plNew} playlist(s) créée(s)`);
  const todo = added.filter((i) => !i.blob);
  if (todo.length && confirm(`Télécharger maintenant les ${todo.length} média(s) restauré(s) pour l'écoute hors-ligne ?\n\nSinon, ils s'écouteront en ligne et vous pourrez les télécharger plus tard.`)) {
    todo.forEach((i) => downloadMedia(i.url, i.name, i.id, { artist: i.artist || '', quiet: true }));
  }
}

/* Hauteur réelle de la barre du bas → les panneaux remplissent exactement l'espace au-dessus.
   Ignorée en plein écran, où la barre est superposée à la scène avec une autre hauteur. */
function syncControlsH() {
  if (stage.classList.contains('fs')) return;
  document.documentElement.style.setProperty('--controls-h', controlsEl.offsetHeight + 'px');
}
syncControlsH();
if ('ResizeObserver' in window) new ResizeObserver(syncControlsH).observe(controlsEl);
else window.addEventListener('resize', syncControlsH);

/* Téléphone : hauteur du lecteur collant → les onglets de la bibliothèque se fixent juste dessous. */
function syncStageH() {
  if (stage.classList.contains('fs')) return;
  const sticky = getComputedStyle(stage).position === 'sticky';
  document.documentElement.style.setProperty('--stage-h', (sticky ? stage.offsetHeight : 0) + 'px');
}
syncStageH();
if ('ResizeObserver' in window) new ResizeObserver(syncStageH).observe(stage);
window.addEventListener('resize', syncStageH);
new MutationObserver(syncStageH).observe(stage, { attributes: true, attributeFilter: ['class'] });

/* ================= Démarrage ================= */
(async function init() {
  applyTheme();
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
