/* ==========================================================================
   iAWARDS 2026 — INTERACTIVE ARCHITECTURE (ES MODULE)
   Zero dependencies · Native <dialog> · Real Platform Explorer · Pro Screen 2.1"
   ========================================================================== */

const REAL_SCREENS = {
  'mesa-control': {
    url: 'tu-evento.iawards.es / evento-en-directo',
    webp: 'assets/img/platform/mesa-control.webp',
    jpg: 'assets/img/platform/mesa-control.jpg',
    alt: 'Captura real de la mesa de control Evento en Directo de iAwards Live',
    caption:
      '<strong>Evento en directo:</strong> indicadores en vivo (trofeos, ganadores, pantallas y activaciones), interruptor de <em>Modo Gala</em>, conexión con la pantalla de sala, lanzamiento manual como Plan B y protección contra duplicados.',
  },
  candidatos: {
    url: 'tu-evento.iawards.es / candidatos',
    webp: 'assets/img/platform/candidatos.webp',
    jpg: 'assets/img/platform/candidatos.jpg',
    alt: 'Captura real de la gestión de candidatos en iAwards Live',
    caption:
      '<strong>Gestión de candidatos:</strong> alta rápida de finalistas con fotografía, empresa, categoría y reseña lista para proyectar en sala y mostrar en la ficha NFC.',
  },
  'trofeos-nfc': {
    url: 'tu-evento.iawards.es / trofeos-nfc',
    webp: 'assets/img/platform/trofeos-nfc.webp',
    jpg: 'assets/img/platform/trofeos-nfc.jpg',
    alt: 'Captura real de asignación de trofeos y URL permanente NFC en iAwards Live',
    caption:
      '<strong>Trofeos y NFC:</strong> cada chip NFC tiene una URL permanente. Solo eliges quién gana desde el desplegable sin regrabar nada, incluso minutos antes de la gala.',
  },
  'pantalla-sala': {
    url: 'tu-evento.iawards.es / pantalla-sala',
    webp: 'assets/img/platform/pantalla-sala.webp',
    jpg: 'assets/img/platform/pantalla-sala.jpg',
    alt: 'Captura real de la pantalla de sala en espera de iAwards Live',
    caption:
      '<strong>Pantalla de sala sincronizada:</strong> se enlaza desde cualquier navegador del recinto con una clave segura y reacciona al instante junto al trofeo ganador.',
  },
};

const PRO_SCREEN_ARCHITECTURES = {
  torsion: {
    webpSrcset: 'assets/img/trophies/pro-screen-torsion-640.webp 640w, assets/img/trophies/pro-screen-torsion.webp 1200w',
    jpg: 'assets/img/trophies/pro-screen-torsion.jpg',
    alt: 'Pro Screen — Torsión Paramétrica en impresión 3D con base de roble natural y pantalla táctil circular de 2.1 pulgadas',
    caption: 'ARQUITECTURA 01 — TORSIÓN PARAMÉTRICA · IMPRESIÓN 3D + ROBLE + PANTALLA CIRCULAR 2.1"',
  },
  eclipse: {
    webpSrcset: 'assets/img/trophies/pro-screen-eclipse-640.webp 640w, assets/img/trophies/pro-screen-eclipse.webp 1200w',
    jpg: 'assets/img/trophies/pro-screen-eclipse.jpg',
    alt: 'Pro Screen — Eclipse Ring en polímero 3D blanco hueso con aro LED bermellón y pantalla circular de 2.1 pulgadas suspendida',
    caption: 'ARQUITECTURA 02 — ECLIPSE RING · ARO LED CONTINUO + ESFERA 2.1" CONCÉNTRICA',
  },
  monolito: {
    webpSrcset: 'assets/img/trophies/pro-screen-monolito-640.webp 640w, assets/img/trophies/pro-screen-monolito.webp 1200w',
    jpg: 'assets/img/trophies/pro-screen-monolito.jpg',
    alt: 'Pro Screen — Monolito Orbital en PLA blanco con estrías verticales y pantalla circular de 2.1 pulgadas empotrada',
    caption: 'ARQUITECTURA 03 — MONOLITO ORBITAL · PLA ESTRIADO + HALO LED + PEANA NFC',
  },
  cronografo: {
    webpSrcset: 'assets/img/trophies/pro-screen-cronografo-640.webp 640w, assets/img/trophies/pro-screen-cronografo.webp 1200w',
    jpg: 'assets/img/trophies/pro-screen-cronografo.jpg',
    alt: 'Pro Screen — Cronógrafo Industrial con cuerpo grafito acanalado, frontal blanco inclinado 15° y pantalla circular 2.1 pulgadas',
    caption: 'ARQUITECTURA 04 — CRONÓGRAFO INDUSTRIAL · ESCRITORIO 15° + FRONTAL DE MARCA + ESFERA 2.1"',
  },
};

/* --------------------------------------------------------------------------
   1. LIGHT-DISMISS FALLBACK FOR <dialog closedby="any"> (Safari fallback)
   -------------------------------------------------------------------------- */
function initDialogSupport() {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-open-dialog');
      const target = targetId ? document.getElementById(targetId) : null;
      const navDrawer = document.getElementById('nav-drawer');
      if (navDrawer && navDrawer.open) navDrawer.close();
      if (target && typeof target.showModal === 'function') {
        target.showModal();
      }
    });
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = btn.closest('dialog');
      if (dlg) dlg.close();
    });
  });
}

/* --------------------------------------------------------------------------
   2. ADAPTIVE HEADER, SCROLL PROGRESS FALLBACK & EDITORIAL MENU DRAWER
   -------------------------------------------------------------------------- */
function initHeaderAndNavigation() {
  const header = document.getElementById('site-header');
  const openMenuBtn = document.getElementById('open-menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const navDrawer = document.getElementById('nav-drawer');
  const progressBar = document.getElementById('scroll-progress-bar');
  const themedSections = Array.from(document.querySelectorAll('[data-theme]'));

  const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');

  const updateHeaderOnScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 80);

    if (!supportsScrollTimeline && progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    const probeY = 48;
    for (const sec of themedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        const theme = sec.getAttribute('data-theme') || 'dark';
        if (header && header.getAttribute('data-header-theme') !== theme) {
          header.setAttribute('data-header-theme', theme);
        }
        break;
      }
    }
  };

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  window.addEventListener('resize', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  if (openMenuBtn && navDrawer) {
    openMenuBtn.addEventListener('click', () => {
      navDrawer.showModal();
      openMenuBtn.setAttribute('aria-expanded', 'true');
    });

    navDrawer.addEventListener('close', () => {
      openMenuBtn.setAttribute('aria-expanded', 'false');
    });

    closeMenuBtn?.addEventListener('click', () => navDrawer.close());

    navDrawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        navDrawer.close();
      });
    });
  }

  const heroGlow = document.getElementById('hero-glow');
  const heroSection = document.getElementById('inicio');
  if (
    heroGlow &&
    heroSection &&
    matchMedia('(prefers-reduced-motion: no-preference)').matches &&
    matchMedia('(pointer: fine)').matches
  ) {
    heroSection.addEventListener(
      'pointermove',
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 28;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        heroGlow.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
  }
}

/* --------------------------------------------------------------------------
   3. EMBEDDED HORIZONTAL FILM PLAYER + CHAPTER JUMPING
   -------------------------------------------------------------------------- */
function initCinemaPlayer() {
  const video = document.getElementById('promo-video');
  const overlay = document.getElementById('cinema-play-overlay');
  const heroWatchBtn = document.getElementById('hero-watch-film');
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));

  if (!video || !overlay) return;

  const startPlayback = () => {
    overlay.classList.add('is-hidden');
    video.play().catch(() => {});
  };

  overlay.addEventListener('click', startPlayback);

  video.addEventListener('play', () => {
    overlay.classList.add('is-hidden');
  });

  video.addEventListener('ended', () => {
    overlay.classList.remove('is-hidden');
  });

  heroWatchBtn?.addEventListener('click', () => {
    setTimeout(() => {
      startPlayback();
    }, 550);
  });

  const chapterTimes = chapterBtns.map((b) => Number(b.dataset.seek || 0));

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSec = Number(btn.dataset.seek || 0);
      video.currentTime = targetSec;
      startPlayback();
      chapterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  video.addEventListener('timeupdate', () => {
    const t = video.currentTime;
    let activeIdx = 0;
    for (let i = 0; i < chapterTimes.length; i++) {
      if (t >= chapterTimes[i]) activeIdx = i;
    }
    chapterBtns.forEach((b, idx) => b.classList.toggle('is-active', idx === activeIdx));
  });
}

/* --------------------------------------------------------------------------
   4. VERO-INSPIRED SPLIT-SCREEN CHOREOGRAPHY (ANTES / DURANTE / DESPUÉS)
   -------------------------------------------------------------------------- */
function initSplitShowcase() {
  const actCards = Array.from(document.querySelectorAll('.act-card'));
  const tabs = Array.from(document.querySelectorAll('.diamond-btn'));
  const ribbonBtns = Array.from(document.querySelectorAll('.split-ribbon__phrase'));
  const panels = Array.from(document.querySelectorAll('[data-phase-panel]'));

  if (!panels.length) return;

  const activatePhase = (phaseIndex) => {
    const idx = String(phaseIndex);
    actCards.forEach((card) => {
      const active = card.dataset.phase === idx;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-selected', String(active));
    });
    tabs.forEach((tab) => {
      const active = tab.dataset.phase === idx;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    ribbonBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.phase === idx);
    });
    panels.forEach((panel) => {
      const active = panel.dataset.phasePanel === idx;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  };

  actCards.forEach((card) => {
    card.addEventListener('click', () => activatePhase(card.dataset.phase));
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activatePhase(tab.dataset.phase));
  });

  ribbonBtns.forEach((btn) => {
    btn.addEventListener('click', () => activatePhase(btn.dataset.phase));
  });
}

/* --------------------------------------------------------------------------
   5. REAL iAWARDS LIVE SCREENSHOT EXPLORER + PRO SCREEN 4-DESIGN SWITCHER
   -------------------------------------------------------------------------- */
function initPlatformAndProScreen() {
  // Real iAwards Live screenshots switcher
  const realTabs = Array.from(document.querySelectorAll('.real-tab'));
  const realWebp = document.getElementById('real-screen-webp');
  const realImg = document.getElementById('real-screen-img');
  const realCaption = document.getElementById('real-screen-caption');
  const realUrl = document.getElementById('real-screen-url');

  realTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.screen;
      const item = key ? REAL_SCREENS[key] : null;
      if (!item) return;

      realTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (realUrl) realUrl.textContent = item.url;
      if (realWebp) realWebp.srcset = item.webp;
      if (realImg) {
        realImg.src = item.jpg;
        realImg.alt = item.alt;
      }
      if (realCaption) realCaption.innerHTML = item.caption;
    });
  });

  // Pro Screen 4-Architecture Switcher (Circular 2.1" + 3D Printing)
  const psThumbs = Array.from(document.querySelectorAll('.proscreen-thumb'));
  const psWebp = document.getElementById('proscreen-webp');
  const psImg = document.getElementById('proscreen-img');
  const psCaption = document.getElementById('proscreen-caption');

  psThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const key = thumb.dataset.proscreen;
      const item = key ? PRO_SCREEN_ARCHITECTURES[key] : null;
      if (!item) return;

      psThumbs.forEach((t) => {
        const active = t === thumb;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (psWebp) psWebp.srcset = item.webpSrcset;
      if (psImg) {
        psImg.src = item.jpg;
        psImg.alt = item.alt;
      }
      if (psCaption) psCaption.textContent = item.caption;
    });
  });
}

/* --------------------------------------------------------------------------
   6. GALLERY FILTERS, LIGHTBOX & LEVEL QUICK-SELECTOR
   -------------------------------------------------------------------------- */
function initGalleryAndLevels() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.work-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.hidden = !match;
      });
    });
  });

  const lightbox = document.getElementById('lightbox-dialog');
  const lbImg = document.getElementById('lightbox-img');
  const lbLevel = document.getElementById('lightbox-level');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbSpecs = document.getElementById('lightbox-specs');
  const lbCta = document.getElementById('lightbox-cta');

  let currentLightboxLevel = 'Light';

  document.querySelectorAll('.work-card__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const img = trigger.dataset.workImg || '';
      const title = trigger.dataset.workTitle || '';
      const level = trigger.dataset.workLevel || '';
      const desc = trigger.dataset.workDesc || '';
      const specs = trigger.dataset.workSpecs || '';

      if (lbImg) {
        lbImg.src = img;
        lbImg.alt = title;
      }
      if (lbLevel) lbLevel.textContent = level;
      if (lbTitle) lbTitle.textContent = title;
      if (lbDesc) lbDesc.textContent = desc;
      if (lbSpecs) lbSpecs.textContent = specs;

      if (level.includes('LIGHT')) currentLightboxLevel = 'Light';
      else if (level.includes('CONNECT')) currentLightboxLevel = 'Connect';
      else currentLightboxLevel = 'Estándar';

      lightbox?.showModal();
    });
  });

  const selectLevelAndScroll = (levelName) => {
    const radio = document.querySelector(`input[name="nivel"][value="${levelName}"]`);
    if (radio) radio.checked = true;
    const demoSection = document.getElementById('demo');
    demoSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.getElementById('f-name')?.focus({ preventScroll: true });
    }, 550);
  };

  lbCta?.addEventListener('click', () => {
    lightbox?.close();
    selectLevelAndScroll(currentLightboxLevel);
  });

  document.querySelectorAll('[data-select-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lvl = btn.getAttribute('data-select-level');
      if (lvl) selectLevelAndScroll(lvl);
    });
  });
}

/* --------------------------------------------------------------------------
   7. WCAG 2.2.2 PAUSE/PLAY CONTROLS & SCROLL REVEAL FALLBACK
   -------------------------------------------------------------------------- */
function initMotionControls() {
  const tickerBtn = document.getElementById('ticker-toggle-btn');
  const tickerTrack = document.getElementById('hero-ticker-track');

  tickerBtn?.addEventListener('click', () => {
    const paused = tickerTrack?.classList.toggle('is-paused');
    tickerBtn.textContent = paused ? 'Reanudar cinta' : 'Pausar cinta';
  });

  const coinBtn = document.getElementById('coin-toggle-btn');
  const coinWrap = document.getElementById('monument-core');

  coinBtn?.addEventListener('click', () => {
    const paused = coinWrap?.classList.toggle('is-paused');
    coinBtn.textContent = paused ? 'Reanudar rotación' : 'Pausar rotación';
  });

  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsViewTimeline && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.documentElement.classList.add('js-io-fallback');
    const reveals = document.querySelectorAll('.reveal-up');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  }
}

/* --------------------------------------------------------------------------
   8. ACCESSIBLE FORM VALIDATION & CLIPBOARD COPY
   -------------------------------------------------------------------------- */
function initDemoForm() {
  const form = document.getElementById('demo-form');
  const statusEl = document.getElementById('demo-form-status');
  const copyBtn = document.getElementById('copy-email-btn');

  copyBtn?.addEventListener('click', async () => {
    const text = copyBtn.getAttribute('data-copy') || 'creamos@iawards.es';
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Copiado ✓';
      setTimeout(() => {
        copyBtn.textContent = 'Copiar';
      }, 2200);
    } catch {
      copyBtn.textContent = text;
    }
  });

  if (!form) return;

  const fields = [
    {
      input: document.getElementById('f-name'),
      err: document.getElementById('err-name'),
      msg: 'Introduce tu nombre o empresa para dirigirnos a ti.',
    },
    {
      input: document.getElementById('f-email'),
      err: document.getElementById('err-email'),
      msg: 'Introduce un correo profesional válido (ej: nombre@empresa.es).',
    },
    {
      input: document.getElementById('f-event'),
      err: document.getElementById('err-event'),
      msg: 'Cuéntanos qué tipo de evento o gala estás organizando.',
    },
  ];

  const validateField = ({ input, err, msg }) => {
    if (!input || !err) return true;
    const valid = input.checkValidity();
    if (!valid) {
      input.setAttribute('aria-invalid', 'true');
      err.textContent = msg;
    } else {
      input.removeAttribute('aria-invalid');
      err.textContent = '';
    }
    return valid;
  };

  fields.forEach((f) => {
    let touched = false;
    f.input?.addEventListener('input', () => {
      touched = true;
      if (f.input.getAttribute('aria-invalid') === 'true') {
        validateField(f);
      }
    });
    f.input?.addEventListener('blur', () => {
      if (touched || f.input.value.trim().length > 0) {
        validateField(f);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const hp = document.getElementById('website-hp');
    if (hp && hp.checked) return;

    let firstInvalid = null;
    fields.forEach((f) => {
      const ok = validateField(f);
      if (!ok && !firstInvalid) firstInvalid = f.input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const submitBtn = document.getElementById('demo-submit-btn');
    const data = new FormData(form);
    const nivel = String(data.get('nivel') || 'Light');
    const nombre = String(data.get('nombre') || '').trim();
    const email = String(data.get('email') || '').trim();
    const evento = String(data.get('evento') || '').trim();
    const unidades = String(data.get('unidades') || 'Por definir').trim() || 'Por definir';
    const detalles = String(data.get('detalles') || '').trim();

    const summary = [
      `Hola equipo de iAwards,`,
      ``,
      `Quiero solicitar una demo en vivo de trofeos conectados:`,
      `• Nivel de interés: ${nivel}`,
      `• Nombre / Empresa: ${nombre}`,
      `• Email: ${email}`,
      `• Evento: ${evento}`,
      `• Unidades aproximadas: ${unidades}`,
      detalles ? `• Detalles: ${detalles}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waHref = `https://wa.me/34690639712?text=${encodeURIComponent(summary)}`;
    const mailtoHref = `mailto:creamos@iawards.es?subject=${encodeURIComponent(
      `Solicitud Demo iAwards (${nivel}) — ${evento}`
    )}&body=${encodeURIComponent(summary)}`;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'ENVIANDO SOLICITUD…';
    }

    try {
      const payload = {
        access_key: String(data.get('access_key') || 'aab3a2c6-a012-4fd9-89f5-47b054fa286d'),
        from_name: 'Web iAwards',
        subject: `[Lead iAwards] ${nivel} — ${evento}`,
        replyto: email,
        Nombre_y_Empresa: nombre,
        Email: email,
        Nivel_Trofeo: nivel,
        Evento: evento,
        Unidades: unidades,
        Detalles: detalles || 'Sin comentarios adicionales',
      };

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || 'No se pudo enviar el formulario');
      }

      // Optional ad conversion tracking hooks (Google Tag Manager / Meta Pixel)
      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event: 'iawards_lead_submit', nivel });
      }
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead', { content_name: nivel });
      }

      form.reset();

      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.innerHTML = '';

        const p = document.createElement('p');
        p.style.margin = '0';
        p.textContent = `¡Solicitud recibida, ${nombre}! Ya nos ha llegado a creamos@iawards.es y te responderemos muy pronto a ${email}. Si lo prefieres, también puedes escribirnos al instante por WhatsApp:`;

        const links = document.createElement('div');
        links.className = 'form-status__links';

        const waLink = document.createElement('a');
        waLink.href = waHref;
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.className = 'btn btn--outline btn--sm';
        waLink.textContent = 'Hablar ahora por WhatsApp ↗';

        links.append(waLink);
        statusEl.append(p, links);
      }
    } catch {
      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.innerHTML = '';

        const p = document.createElement('p');
        p.style.margin = '0';
        p.textContent = `No pudimos conectar con el servidor de correo en este momento. Puedes enviarnos tu solicitud al instante por WhatsApp o desde tu correo:`;

        const links = document.createElement('div');
        links.className = 'form-status__links';

        const waLink = document.createElement('a');
        waLink.href = waHref;
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.className = 'btn btn--primary btn--sm';
        waLink.textContent = 'Enviar por WhatsApp Directo ↗';

        const mailLink = document.createElement('a');
        mailLink.href = mailtoHref;
        mailLink.className = 'btn btn--outline btn--sm';
        mailLink.textContent = 'Abrir en mi correo (creamos@iawards.es)';

        links.append(waLink, mailLink);
        statusEl.append(p, links);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>SOLICITAR DEMO EN VIVO</span><span aria-hidden="true">→</span>';
      }
    }
  });
}

/* --------------------------------------------------------------------------
   BOOT
   -------------------------------------------------------------------------- */
initDialogSupport();
initHeaderAndNavigation();
initCinemaPlayer();
initSplitShowcase();
initPlatformAndProScreen();
initGalleryAndLevels();
initMotionControls();
initDemoForm();
