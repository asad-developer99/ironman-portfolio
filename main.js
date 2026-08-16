/* ========================================================
   IRON MAN — Vanilla JS conversion
   ======================================================== */

// ---- DATA ----
const HERO_FRAME_COUNT = 169;
const CINE_FRAME_COUNT = 169;
const HERO_TEXT_FADE_END = 0.08;

const heroFramePath = (n) => `frames/frame_${String(n).padStart(4, '0')}.jpg`;
const cineFramePath = (n) => `frames2/frame_${String(n).padStart(4, '0')}.jpg`;

const DIALOGUES = [
  { id: 'd1', show: 0.1, hide: 0.3 },
  { id: 'd2', show: 0.35, hide: 0.55 },
  { id: 'd3', show: 0.6, hide: 0.8 },
];

const BEATS = [
  { id: 'b1', show: 0.1, hide: 0.3 },
  { id: 'b2', show: 0.35, hide: 0.55 },
  { id: 'b3', show: 0.6, hide: 0.8 },
];

// ---- LENIS SMOOTH SCROLL ----
const lenis = new Lenis({
  lerp: 0.1,
  duration: 1.2,
  smoothWheel: true,
  syncTouch: false,
  touchMultiplier: 1.1,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ---- CANVAS SCROLLER FACTORY ----
function createCanvasScroller({
  sectionId,
  canvasId,
  frameCount,
  framePath,
  loaderId,
  loaderFillId,
  loaderTextId,
  loaderPrefix,
  onProgress,
}) {
  const section = document.getElementById(sectionId);
  const canvas = document.getElementById(canvasId);
  const loader = document.getElementById(loaderId);
  const loaderFill = document.getElementById(loaderFillId);
  const loaderText = document.getElementById(loaderTextId);
  const ctx = canvas.getContext('2d');

  const frames = [];
  let loadedCount = 0;
  let loaded = false;
  let lastFrameIndex = -1;
  let ticking = false;

  // Resize canvas to DPR
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    if (lastFrameIndex >= 0) drawFrame(lastFrameIndex);
  }

  function drawFrame(index) {
    const img = frames[index];
    if (!img || !img.complete || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW, drawH;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }

    if (window.innerWidth <= 768) {
      drawW *= 1.3;
      drawH *= 1.3;
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  function handleScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (!loaded) return;

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress = scrollable <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / scrollable));

      const frameIndex = Math.min(frameCount - 1, Math.floor(progress * frameCount));
      if (frameIndex !== lastFrameIndex) {
        lastFrameIndex = frameIndex;
        drawFrame(frameIndex);
      }

      onProgress(progress, frameIndex);
    });
  }

  // Preload frames
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = framePath(i);
    const onLoad = () => {
      loadedCount++;
      const pct = Math.round((loadedCount / frameCount) * 100);
      loaderFill.style.width = pct + '%';
      loaderText.textContent = loaderPrefix + ' · ' + pct + '%';
      if (loadedCount === frameCount) {
        loaded = true;
        loader.classList.add('hidden');
        lastFrameIndex = 0;
        drawFrame(0);
        handleScroll();
      }
    };
    img.onload = onLoad;
    img.onerror = onLoad;
    frames.push(img);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
}

// ---- HERO SCROLLER ----
const heroText = document.getElementById('hero-text');
const heroBigLeft = document.getElementById('hero-big-left');
const heroProgressFill = document.getElementById('hero-progress');
const powerReadout = document.getElementById('power-readout');

const heroPrevVisible = { val: '' };

createCanvasScroller({
  sectionId: 'hero-section',
  canvasId: 'hero-canvas',
  frameCount: HERO_FRAME_COUNT,
  framePath: heroFramePath,
  loaderId: 'hero-loader',
  loaderFillId: 'hero-loader-fill',
  loaderTextId: 'hero-loader-text',
  loaderPrefix: 'Loading Mark LXXXV',
  onProgress(progress) {
    // Hero text fade
    if (heroText) {
      const opacity = Math.max(0, 1 - progress / HERO_TEXT_FADE_END);
      heroText.style.opacity = opacity;
      heroText.style.transform = `translateY(${(1 - opacity) * 12}px)`;
    }

    // Big left text fade in
    if (heroBigLeft) {
      const op = Math.min(1, Math.max(0, (progress - 0.1) / 0.08));
      heroBigLeft.style.opacity = op;
      heroBigLeft.style.transform = `translateY(${(1 - op) * 14}px)`;
    }

    // Progress bar
    if (heroProgressFill) {
      heroProgressFill.style.transform = `scaleX(${progress})`;
    }

    // Power readout
    if (powerReadout) {
      const pwr = 87.3 + Math.sin(progress * Math.PI * 2) * 6.7;
      powerReadout.textContent = pwr.toFixed(1) + '%';
    }

    // Dialogue card visibility
    const newVisible = new Set();
    for (const d of DIALOGUES) {
      if (progress >= d.show && progress <= d.hide) newVisible.add(d.id);
    }
    const newIds = [...newVisible].sort().join(',');
    if (newIds !== heroPrevVisible.val) {
      heroPrevVisible.val = newIds;
      // desktop cards
      for (const d of DIALOGUES) {
        const el = document.getElementById('hero-' + d.id);
        if (el) el.classList.toggle('is-visible', newVisible.has(d.id));
        // mobile cards (m1, m2, m3 map to d1,d2,d3)
        const mel = document.getElementById('hero-m' + d.id.slice(1));
        if (mel) mel.classList.toggle('is-visible', newVisible.has(d.id));
      }
    }
  },
});

// ---- CINEMATIC SCROLLER ----
const cineInevitable = document.getElementById('cine-inevitable');
const cineIronMan = document.getElementById('cine-ironman');
const cineOutro = document.getElementById('cine-outro');
const cineProgressFill = document.getElementById('cine-progress');
const cineSeq = document.getElementById('cine-seq');

const cinePrevVisible = { val: '' };

createCanvasScroller({
  sectionId: 'cine-section',
  canvasId: 'cine-canvas',
  frameCount: CINE_FRAME_COUNT,
  framePath: cineFramePath,
  loaderId: 'cine-loader',
  loaderFillId: 'cine-loader-fill',
  loaderTextId: 'cine-loader-text',
  loaderPrefix: 'Rendering Mark III',
  onProgress(progress, frameIndex) {
    // Heading cross-fade
    if (cineInevitable) {
      const op = Math.min(1, Math.max(0, (0.52 - progress) / 0.1));
      cineInevitable.style.opacity = op;
    }
    if (cineIronMan) {
      const op = Math.min(1, Math.max(0, (progress - 0.48) / 0.1));
      cineIronMan.style.opacity = op;
    }

    // Outro fade in
    if (cineOutro) {
      const op = Math.min(1, Math.max(0, (progress - 0.86) / 0.06));
      cineOutro.style.opacity = op;
      cineOutro.style.transform = `translateY(${(1 - op) * 14}px)`;
    }

    // Progress bar
    if (cineProgressFill) {
      cineProgressFill.style.transform = `scaleX(${progress})`;
    }

    // Seq readout
    if (cineSeq) {
      const n = Math.min(CINE_FRAME_COUNT, frameIndex + 1);
      cineSeq.textContent = `SEQ ${String(n).padStart(3, '0')} / ${CINE_FRAME_COUNT}`;
    }

    // Beat card visibility
    const newVisible = new Set();
    for (const b of BEATS) {
      if (progress >= b.show && progress <= b.hide) newVisible.add(b.id);
    }
    const newIds = [...newVisible].sort().join(',');
    if (newIds !== cinePrevVisible.val) {
      cinePrevVisible.val = newIds;
      for (const b of BEATS) {
        const el = document.getElementById('cine-' + b.id);
        if (el) el.classList.toggle('is-visible', newVisible.has(b.id));
        const mel = document.getElementById('cine-m' + b.id.slice(1));
        if (mel) mel.classList.toggle('is-visible', newVisible.has(b.id));
      }
    }
  },
});

// ---- INTERSECTION OBSERVER — Systems section animations ----
const animateSections = document.querySelectorAll('.animate-section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { rootMargin: '-100px' });

animateSections.forEach(el => observer.observe(el));
