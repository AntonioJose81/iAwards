/* ==========================================================================
   iAWARDS CONNECT — MODULAR NFC CAPSULE RUNTIME (/p/capsule.js)
   Reads ?id=<slug> -> loads ./data/<slug>.json -> renders active modules
   ========================================================================== */

const DEFAULT_ID = 'waykup-2026';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function initDialogFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const isOutside = (e, d) => {
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    let downOut = false;
    dialog.addEventListener('pointerdown', (e) => { downOut = isOutside(e, dialog); });
    dialog.addEventListener('pointerup', (e) => { if (downOut && isOutside(e, dialog)) dialog.close(); });
  });
}

function initAudioModule(audioData) {
  const mod = document.getElementById('mod-audio');
  const titleEl = document.getElementById('audio-heading');
  const subEl = document.getElementById('audio-subtitle');
  const audioEl = document.getElementById('audio-el');
  const playBtn = document.getElementById('audio-play-btn');
  const playIcon = document.getElementById('audio-play-icon');
  const seekEl = document.getElementById('audio-seek');
  const timeEl = document.getElementById('audio-time');
  const barsEl = document.getElementById('audio-bars');
  const trWrap = document.getElementById('audio-transcript-wrap');
  const trText = document.getElementById('audio-transcript');

  if (!audioData?.src || !mod || !audioEl) return;

  mod.hidden = false;
  if (titleEl) titleEl.textContent = audioData.title || 'Escucha tu mensaje oficial';
  if (subEl) subEl.textContent = audioData.subtitle || 'Audio conmemorativo del trofeo';
  audioEl.src = audioData.src;

  if (audioData.transcript && trWrap && trText) {
    trText.textContent = audioData.transcript;
    trWrap.hidden = false;
  }

  const updatePlayingUI = (playing) => {
    if (playIcon) playIcon.textContent = playing ? '❚❚' : '▶';
    playBtn?.setAttribute('aria-label', playing ? 'Pausar audio' : 'Reproducir audio');
    barsEl?.classList.toggle('is-playing', playing);
  };

  playBtn?.addEventListener('click', () => {
    if (audioEl.paused) {
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  });

  audioEl.addEventListener('play', () => updatePlayingUI(true));
  audioEl.addEventListener('pause', () => updatePlayingUI(false));
  audioEl.addEventListener('ended', () => updatePlayingUI(false));

  audioEl.addEventListener('loadedmetadata', () => {
    if (timeEl) timeEl.textContent = `00:00 / ${formatTime(audioEl.duration)}`;
  });

  audioEl.addEventListener('timeupdate', () => {
    if (!audioEl.duration) return;
    if (seekEl) seekEl.value = String((audioEl.currentTime / audioEl.duration) * 100);
    if (timeEl) timeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
  });

  seekEl?.addEventListener('input', () => {
    if (!audioEl.duration) return;
    audioEl.currentTime = (Number(seekEl.value) / 100) * audioEl.duration;
  });
}

function initYoutubeModule(ytData) {
  const mod = document.getElementById('mod-youtube');
  const titleEl = document.getElementById('video-heading');
  const frameWrap = document.getElementById('yt-frame');
  if (!ytData?.videoId || !mod || !frameWrap) return;

  const cleanId = String(ytData.videoId).replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleanId) return;

  mod.hidden = false;
  if (titleEl) titleEl.textContent = ytData.title || 'Vídeo del momento';
  frameWrap.classList.toggle('is-vertical', ytData.aspect === '9:16');

  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${cleanId}?rel=0&modestbranding=1`;
  iframe.title = ytData.title || 'Vídeo del trofeo iAwards';
  iframe.loading = 'lazy';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  frameWrap.append(iframe);
}

function initGalleryModule(photos) {
  const mod = document.getElementById('mod-gallery');
  const grid = document.getElementById('gallery-grid');
  const countEl = document.getElementById('gallery-count');
  const lightbox = document.getElementById('cap-lightbox');
  const lbImg = document.getElementById('cap-lb-img');
  const lbCap = document.getElementById('cap-lb-caption');
  const lbCounter = document.getElementById('cap-lb-counter');
  const lbDl = document.getElementById('cap-lb-download');
  const lbClose = document.getElementById('cap-lb-close');

  if (!Array.isArray(photos) || !photos.length || !mod || !grid) return;

  mod.hidden = false;
  if (countEl) countEl.textContent = `${photos.length} fotos`;

  photos.forEach((photo, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cap-photo-btn';
    btn.setAttribute('aria-label', photo.caption || `Ver foto ${idx + 1}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption || `Foto ${idx + 1}`;
    img.loading = 'lazy';
    btn.append(img);

    btn.addEventListener('click', () => {
      if (lbImg) {
        lbImg.src = photo.src;
        lbImg.alt = photo.caption || '';
      }
      if (lbCap) lbCap.textContent = photo.caption || '';
      if (lbCounter) lbCounter.textContent = `${idx + 1} / ${photos.length}`;
      if (lbDl) lbDl.href = photo.src;
      lightbox?.showModal();
    });

    grid.append(btn);
  });

  lbClose?.addEventListener('click', () => lightbox?.close());
}

function initSponsorsModule(sponsors) {
  const mod = document.getElementById('mod-sponsors');
  const list = document.getElementById('sponsors-list');
  if (!Array.isArray(sponsors) || !sponsors.length || !mod || !list) return;

  mod.hidden = false;
  sponsors.forEach((sp) => {
    if (sp.url && /^https?:\/\//.test(sp.url)) {
      const a = document.createElement('a');
      a.className = 'cap-sponsor-chip';
      a.href = sp.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = `${sp.name} ↗`;
      list.append(a);
    } else {
      const span = document.createElement('span');
      span.className = 'cap-sponsor-chip';
      span.textContent = sp.name;
      list.append(span);
    }
  });
}

function initShareButton(data) {
  const btn = document.getElementById('share-btn');
  const feedback = document.getElementById('share-feedback');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const shareTitle = `${data.winner} — ${data.event}`;
    const shareText = `Descubre el trofeo conectado de ${data.winner} (${data.event})`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // User cancelled or fallback to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      if (feedback) feedback.textContent = 'Enlace del trofeo copiado al portapapeles ✓';
      setTimeout(() => {
        if (feedback) feedback.textContent = '';
      }, 2800);
    } catch {
      if (feedback) feedback.textContent = shareUrl;
    }
  });
}

async function bootCapsule() {
  initDialogFallback();

  const loadingEl = document.getElementById('capsule-loading');
  const emptyEl = document.getElementById('capsule-empty');
  const contentEl = document.getElementById('capsule-content');

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get('id') || DEFAULT_ID;
  const safeId = rawId.toLowerCase().replace(/[^a-z0-9-_]/g, '');

  try {
    const res = await fetch(`./data/${safeId}.json`, { cache: 'no-cache' });
    if (!res.ok) throw new Error('Not found');
    const data = await res.json();

    // Dynamic brand accent color
    if (data.accentColor && /^#[0-9a-fA-F]{6}$/.test(data.accentColor)) {
      document.documentElement.style.setProperty('--capsule-accent', data.accentColor);
    }

    document.title = `${data.winner} · ${data.event} | iAwards Connect`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };

    setText('cap-edition', data.edition || 'TROFEO CONECTADO');
    setText('cap-event', data.event || '');
    setText('cap-winner', data.winner || '');
    setText('cap-category', data.category || '');
    setText('cap-seal-id', `SELLO VERIFICADO · ID ${(data.id || safeId).toUpperCase()}`);

    if (data.coverImage) {
      const wrap = document.getElementById('cap-cover-wrap');
      const img = document.getElementById('cap-cover-img');
      if (wrap && img) {
        img.src = data.coverImage;
        img.alt = data.coverAlt || data.winner || 'Trofeo conectado iAwards';
        wrap.hidden = false;
      }
    }

    if (data.message) {
      const modMsg = document.getElementById('mod-message');
      const msgEl = document.getElementById('cap-message-text');
      if (modMsg && msgEl) {
        msgEl.textContent = data.message;
        modMsg.hidden = false;
      }
    }

    initAudioModule(data.audio);
    initYoutubeModule(data.youtube);
    initGalleryModule(data.gallery);
    initSponsorsModule(data.sponsors);
    initShareButton(data);

    if (loadingEl) loadingEl.hidden = true;
    if (contentEl) contentEl.hidden = false;
  } catch {
    if (loadingEl) loadingEl.hidden = true;
    if (emptyEl) emptyEl.hidden = false;
  }
}

bootCapsule();
