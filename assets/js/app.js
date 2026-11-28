/**
 * Atelier Portfolio Interactivity Engine
 * Muhammad Syam Ahza Tarigan
 * Integrates Lenis Smooth Scroll, GSAP + ScrollTrigger (Word Reveal, Parallax, Pinned Horizontal Scroll),
 * Skeleton Shimmer Hydration, Spotlight Card Hover, Mobile Drawer & Project Modal.
 */

let lenisInstance = null;
let horizontalScrollTrigger = null;

const PROJECT_DOSSIERS = {
  eraport: {
    category: 'WEB APPLICATION // FULLSTACK',
    title: 'Sistem Informasi E-Raport Sekolah',
    summary:
      'Aplikasi web manajemen nilai akademik berbasis peran (Admin, Guru Mata Pelajaran, Wali Kelas, dan Siswa) yang dirancang dengan isolasi data ketat per kelas serta penjadwalan rilis nilai otomatis.',
    highlights: [
      { label: 'Arsitektur Akses', value: 'RBAC 4 Peran Terpisah' },
      { label: 'Keamanan Data', value: 'Isolasi Data Per Kelas' },
      { label: 'Otomatisasi', value: 'Penjadwalan Rilis Nilai' },
      { label: 'Status Sistem', value: 'Siap Pakai (Produksi)' }
    ],
    tags: ['HTML5 & CSS3', 'JavaScript ES6+', 'Role-Based Access', 'Data Isolation']
  },
  pos: {
    category: 'POINT OF SALE // MULTI-DEVICE',
    title: 'Aplikasi Kasir / POS Multi-Perangkat',
    summary:
      'Sistem kasir kafe dan retail yang tetap berjalan saat koneksi internet terputus (offline-capable) dengan pembagian peran Kasir/Admin, Pramusaji, dan Pimpinan di jaringan lokal maupun Android.',
    highlights: [
      { label: 'Mode Operasi', value: 'Offline-Capable & LAN' },
      { label: 'Perangkat Target', value: 'Web Desktop & Android' },
      { label: 'Kontrol Peran', value: 'Admin, Pramusaji, Pimpinan' },
      { label: 'Target Pengguna', value: 'Kafe & UMKM Retail' }
    ],
    tags: ['Multi-Device', 'Jaringan Lokal', 'Android Ready', 'Point of Sale']
  },
  absensi: {
    category: 'GEOFENCING & GPS // REAL-TIME',
    title: 'Aplikasi Absensi PKL Jarak Jauh',
    summary:
      'Sistem pemantauan kehadiran siswa magang dengan verifikasi titik koordinat GPS akurat, pembatasan radius lokasi PKL, dan antarmuka responsif untuk mencegah manipulasi presensi.',
    highlights: [
      { label: 'Verifikasi Lokasi', value: 'Koordinat GPS & Radius' },
      { label: 'Integritas Data', value: 'Anti-Kecurangan Presensi' },
      { label: 'Responsivitas', value: 'Mobile-First UI' },
      { label: 'Pemantauan', value: 'Real-Time Attendance' }
    ],
    tags: ['Geofencing GPS', 'Location-Based', 'Real-Time', 'Responsive Web']
  },
  flutter: {
    category: 'FLUTTER & DART // CROSS-PLATFORM',
    title: 'Peminjaman Barang & Catatan Offline',
    summary:
      'Aplikasi lintas platform berbasis satu codebase untuk Android, iOS, dan Windows yang memanfaatkan database relasional SQLite serta Hive berkecepatan tinggi tanpa ketergantungan internet.',
    highlights: [
      { label: 'Platform', value: 'Android, iOS, Windows' },
      { label: 'Database Lokal', value: 'SQLite + Hive Storage' },
      { label: 'Performa', value: 'Instan Tanpa Internet' },
      { label: 'Framework', value: 'Flutter & Dart' }
    ],
    tags: ['Flutter', 'Dart', 'SQLite DB', 'Hive Fast Storage', 'Offline-First']
  },
  umkm: {
    category: 'BRANDING & VISUAL // UMKM MEDAN',
    title: 'Branding & Desain Grafis UMKM Medan',
    summary:
      'Perancangan identitas visual, logo, dan aset branding komersial untuk pelaku usaha lokal di Kota Medan, termasuk Isori Coffee dan Gingsul Telur Gulung.',
    highlights: [
      { label: 'Klien Kopi', value: 'Isori Coffee' },
      { label: 'Klien Kuliner', value: 'Gingsul Telur Gulung' },
      { label: 'Cakupan Karya', value: 'Logo & Visual Identity' },
      { label: 'Lokasi', value: 'Kota Medan, Sumut' }
    ],
    tags: ['Brand Identity', 'Logo Design', 'Isori Coffee', 'Gingsul Telur Gulung']
  },
  petanque: {
    category: 'OLAHRAGA PRESTASI // KOTA MEDAN',
    title: 'Atlet Petanque Muda Asal Kota Medan',
    summary:
      'Aktif berlatih dan bertanding sebagai atlet cabang olahraga Petanque Kota Medan dengan konsistensi yang diliput oleh media lokal pada Juli 2026. Fokus presisi lemparan bosi logam membentuk disiplin kerja di dunia rekayasa perangkat lunak.',
    highlights: [
      { label: 'Liputan Media', value: 'Media Lokal Juli 2026' },
      { label: 'Disiplin Teknik', value: 'Akurasi Lemparan Bosi' },
      { label: 'Mentalitas', value: 'Tenang di Bawah Tekanan' },
      { label: 'Domisili', value: 'Kota Medan, Sumatera Utara' }
    ],
    tags: ['Atlet Petanque Medan', 'Liputan 2026', 'Fokus Mental', 'Presisi Target']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initImageShimmer();
  initMobileMenu();
  initCopyHandles();
  initCardSpotlight();
  init3DPortraitTilt();
  initLenisAndGsap();
  initStatsCounter();
  initProjectFilters();
  initLivePreviewShimmer();
  initProjectModal();
});

/* --------------------------------------------------------------------------
   1. Media Skeleton Shimmer Resolution (All .media-shimmer-box images)
   -------------------------------------------------------------------------- */
function initImageShimmer() {
  document.querySelectorAll('.media-shimmer-box img').forEach((img) => {
    const box = img.closest('.media-shimmer-box');
    if (!box) return;

    const reveal = () => {
      img.classList.remove('opacity-0');
      box.classList.add('is-loaded');
    };

    if (img.complete && img.naturalWidth > 0) {
      reveal();
    } else {
      img.addEventListener('load', reveal, { once: true });
      img.addEventListener('error', reveal, { once: true });
    }
  });
}

/* --------------------------------------------------------------------------
   2. Toast Notification Utility
   -------------------------------------------------------------------------- */
function showToast(title, message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  let iconClass = 'bg-[var(--accent-cobalt-soft)] text-[var(--accent-cobalt)] border-[var(--accent-cobalt-border)]';
  let iconSvg = '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';

  if (type === 'success') {
    iconClass = 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] border-[var(--accent-emerald-border)]';
    iconSvg = '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
  }

  toast.innerHTML = `
    <div class="w-7 h-7 rounded-lg border ${iconClass} flex items-center justify-center shrink-0">
      ${iconSvg}
    </div>
    <div class="flex-1 text-xs sm:text-sm min-w-0">
      <div class="font-bold text-[var(--ink-primary)] truncate">${title}</div>
      <div class="text-xs text-[var(--ink-muted)] mt-0.5">${message}</div>
    </div>
    <button type="button" class="text-[var(--ink-muted)] hover:text-[var(--ink-primary)] p-1 rounded" aria-label="Tutup notifikasi">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  `;

  toast.querySelector('button')?.addEventListener('click', () => toast.remove());
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 260);
  }, 3600);
}

/* --------------------------------------------------------------------------
   3. Copy Social Handle Micro-Interaction
   -------------------------------------------------------------------------- */
function initCopyHandles() {
  document.querySelectorAll('.copy-handle-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      const originalText = btn.textContent;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        }
        btn.textContent = 'Tersalin!';
        showToast('Handle Tersalin', `${value} siap ditempelkan untuk pesan langsung.`, 'success');
      } catch {
        showToast('Info Handle', `Gunakan username ${value}`, 'info');
      } finally {
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1600);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Mobile Drawer Menu (with Lenis Pause/Resume)
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('mobile-sidebar');
  const backdrop = document.getElementById('mobile-sidebar-backdrop');
  const closeBtn = document.getElementById('mobile-sidebar-close');
  if (!btn || !sidebar || !backdrop) return;

  const openDrawer = () => {
    sidebar.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
  };

  const closeDrawer = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openDrawer();
  });
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  sidebar.querySelectorAll('a, .mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   5. Lenis Smooth Scroll + GSAP + ScrollTrigger Core Choreography
   -------------------------------------------------------------------------- */
function initLenisAndGsap() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  // Initialize Lenis Smooth Scroll
  if (hasLenis && !reducedMotion) {
    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    const progressBar = document.getElementById('scroll-progress-bar');

    lenisInstance.on('scroll', (e) => {
      if (hasGsap) window.ScrollTrigger.update();
      if (progressBar && typeof e.progress === 'number') {
        progressBar.style.transform = `scaleX(${Math.min(Math.max(e.progress, 0), 1)})`;
      }
    });

    if (hasGsap) {
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  } else {
    // Native scroll progress bar fallback when reduced-motion is enabled
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      window.addEventListener('scroll', () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
        progressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
      }, { passive: true });
    }
  }

  // Page Transition Curtain + Lenis Anchor Navigation
  initPageTransitionNavigation(hasGsap, reducedMotion);

  if (!hasGsap || reducedMotion) return;

  initHeroMaskReveal();
  initWordScrubManifesto();
  initWordByWordScrollReveal();
  initParallaxLayers();
  initImageParallax();
  initPinnedHorizontalScroll();

  // Refresh ScrollTrigger once web fonts settle so wrapped word positions are exact
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      window.ScrollTrigger.refresh();
    });
  }
}

/* --------------------------------------------------------------------------
   5b. Editorial Page Transition Curtain & View Transition Helper
   -------------------------------------------------------------------------- */
const SECTION_TRANSITION_META = {
  '#top': { index: '00 // BERANDA', label: 'Beranda Utama' },
  '#tentang': { index: '01 // PROFIL & ETOS', label: 'Tentang Syam Tarigan' },
  '#keahlian': { index: '02 // KETERAMPILAN', label: 'Keahlian & Tech Stack' },
  '#proyek': { index: '03 // ARSIP KARYA', label: 'Proyek & Prestasi' },
  '#live-showcase': { index: '04 // DEPLOYMENT', label: 'Portal PORPROVSU Live' },
  '#kontak': { index: '05 // KOLABORASI', label: 'Kontak & Sosial Media' }
};

let isPageTransitioning = false;

function initPageTransitionNavigation(hasGsap, reducedMotion) {
  const curtain = document.getElementById('page-transition-curtain');
  const inner = document.getElementById('page-transition-inner');
  const indexEl = document.getElementById('page-transition-index');
  const labelEl = document.getElementById('page-transition-label');

  const jumpToTarget = (href, target) => {
    const pinnedSt = href === '#proyek' && window.ScrollTrigger ? window.ScrollTrigger.getById('pinned-projects') : null;
    const offset = href === '#proyek' || href === '#top' ? 0 : -64;
    const numericY = pinnedSt
      ? pinnedSt.start
      : href === '#top'
        ? 0
        : Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY + offset));

    if (lenisInstance) {
      lenisInstance.start();
      lenisInstance.scrollTo(numericY, { immediate: true, force: true });
    }
    window.scrollTo({ top: numericY, behavior: 'auto' });

    if (hasGsap && window.ScrollTrigger) {
      window.ScrollTrigger.update();
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      if (isPageTransitioning) return;

      if (!hasGsap || reducedMotion || !curtain || !inner) {
        jumpToTarget(href, target);
        return;
      }

      isPageTransitioning = true;
      const meta = SECTION_TRANSITION_META[href] || { index: 'ATELIER', label: target.id || 'Bagian' };
      if (indexEl) indexEl.textContent = meta.index;
      if (labelEl) labelEl.textContent = meta.label;

      curtain.classList.add('is-active');

      const tl = window.gsap.timeline({
        onComplete: () => {
          curtain.classList.remove('is-active');
          isPageTransitioning = false;
          if (lenisInstance) lenisInstance.start();
          window.ScrollTrigger.refresh();
        }
      });

      tl.set(curtain, { transformOrigin: 'bottom center', scaleY: 0 })
        .to(curtain, { scaleY: 1, duration: 0.3, ease: 'power3.inOut' })
        .fromTo(inner, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' }, '-=0.12')
        .add(() => jumpToTarget(href, target))
        .to(inner, { opacity: 0, y: -12, duration: 0.16, ease: 'power2.in' }, '+=0.05')
        .set(curtain, { transformOrigin: 'top center' })
        .to(curtain, { scaleY: 0, duration: 0.36, ease: 'power3.inOut' }, '-=0.04');
    });
  });
}

/* --------------------------------------------------------------------------
   5c. Hero Line-Mask Text Animation (Immediate Non-Blocking Entry)
   -------------------------------------------------------------------------- */
function initHeroMaskReveal() {
  const lines = document.querySelectorAll('[data-hero-mask]');
  if (!lines.length) return;

  window.gsap.fromTo(
    lines,
    {
      yPercent: 105,
      clipPath: 'inset(0 0 100% 0)'
    },
    {
      yPercent: 0,
      clipPath: 'inset(0 0 0% 0)',
      duration: 0.78,
      stagger: 0.1,
      ease: 'power4.out',
      clearProps: 'clipPath,transform'
    }
  );
}

/* --------------------------------------------------------------------------
   6. Word-by-Word Scrubbed Editorial Manifesto (GSAP + ScrollTrigger)
   -------------------------------------------------------------------------- */
function wrapTextNodesIntoWords(rootEl, wrapperBuilder) {
  const originalText = rootEl.textContent.replace(/\s+/g, ' ').trim();
  rootEl.setAttribute('aria-label', originalText);

  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue && node.nodeValue.trim().length > 0) {
      textNodes.push(node);
    }
  }

  textNodes.forEach((textNode) => {
    const tokens = textNode.nodeValue.split(/(\s+)/);
    const fragment = document.createDocumentFragment();
    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        fragment.appendChild(document.createTextNode(' '));
      } else {
        fragment.appendChild(wrapperBuilder(token));
      }
    });
    textNode.parentNode.replaceChild(fragment, textNode);
  });
}

function initWordScrubManifesto() {
  const manifestoEls = document.querySelectorAll('[data-word-scrub]');
  manifestoEls.forEach((el) => {
    wrapTextNodesIntoWords(el, (word) => {
      const span = document.createElement('span');
      span.className = 'scrub-word';
      span.setAttribute('aria-hidden', 'true');
      span.style.color = 'rgba(22, 21, 19, 0.2)';
      span.textContent = word;
      return span;
    });

    const words = el.querySelectorAll('.scrub-word');
    if (!words.length) return;

    window.gsap.to(words, {
      color: '#161513',
      stagger: 0.08,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top 82%',
        end: 'bottom 46%',
        scrub: 0.55
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Word-by-Word ScrollTrigger Reveal on Section Headings & Copy
   -------------------------------------------------------------------------- */
function initWordByWordScrollReveal() {
  const targets = document.querySelectorAll('[data-word-reveal]');
  targets.forEach((el) => {
    wrapTextNodesIntoWords(el, (word) => {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;

      mask.appendChild(inner);
      return mask;
    });

    const words = el.querySelectorAll('.word-inner');
    if (!words.length) return;

    window.gsap.fromTo(
      words,
      { yPercent: 112, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
      {
        yPercent: 0,
        opacity: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.028,
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

/* --------------------------------------------------------------------------
   8. Multi-Layer Scroll Parallax & Masked Image Parallax
   -------------------------------------------------------------------------- */
function initParallaxLayers() {
  const parallaxEls = document.querySelectorAll('[data-parallax-y]');
  parallaxEls.forEach((el) => {
    const distance = parseFloat(el.dataset.parallaxY) || 24;
    const triggerSection = el.closest('section') || el;

    window.gsap.fromTo(
      el,
      { y: -distance },
      {
        y: distance,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9
        }
      }
    );
  });
}

function initImageParallax() {
  const images = document.querySelectorAll('[data-image-parallax]');
  images.forEach((img) => {
    const shift = parseFloat(img.dataset.imageParallax) || 9;
    const isInsideHorizontal = Boolean(img.closest('#horizontal-track'));
    const triggerEl = img.closest('section') || img.parentElement;

    if (isInsideHorizontal) {
      window.gsap.fromTo(
        img,
        { scale: 1.2, xPercent: -shift },
        {
          scale: 1.2,
          xPercent: shift,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    } else {
      const isHeroImage = img.id === 'hero-portrait-img';
      window.gsap.fromTo(
        img,
        { scale: 1.18, yPercent: isHeroImage ? -4 : -shift },
        {
          scale: 1.18,
          yPercent: shift,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: isHeroImage ? 'top top' : 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }
  });
}

/* --------------------------------------------------------------------------
   9. Pinned Section Horizontal Scroll (#proyek) + Step Controls
   -------------------------------------------------------------------------- */
function updateHorizontalProgress(progress) {
  const fill = document.getElementById('horizontal-progress-fill');
  const counter = document.getElementById('horizontal-counter');
  const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(
    (card) => card.style.display !== 'none'
  );
  const total = visibleCards.length || 1;
  const clamped = Math.min(Math.max(progress, 0), 1);

  if (fill) {
    fill.style.transform = `scaleX(${Math.max(clamped, 1 / total)})`;
  }
  if (counter) {
    const activeIndex = Math.min(total, Math.max(1, Math.round(clamped * (total - 1)) + 1));
    counter.textContent = `${String(activeIndex).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }
}

function initPinnedHorizontalScroll() {
  const section = document.getElementById('proyek');
  const viewport = document.getElementById('horizontal-viewport');
  const track = document.getElementById('horizontal-track');
  const prevBtn = document.getElementById('track-prev-btn');
  const nextBtn = document.getElementById('track-next-btn');

  if (!section || !viewport || !track) return;

  const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
  const mm = window.gsap.matchMedia();

  mm.add('(min-width: 768px)', () => {
    const tween = window.gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        id: 'pinned-projects',
        trigger: section,
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        start: 'top top',
        end: () => `+=${Math.max(getDistance(), 420)}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateHorizontalProgress(self.progress)
      }
    });

    horizontalScrollTrigger = tween.scrollTrigger;
    updateHorizontalProgress(0);

    return () => {
      horizontalScrollTrigger = null;
      window.gsap.set(track, { clearProps: 'transform' });
    };
  });

  // Mobile native horizontal snap progress sync
  viewport.addEventListener(
    'scroll',
    () => {
      if (window.innerWidth >= 768) return;
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      updateHorizontalProgress(viewport.scrollLeft / maxScroll);
    },
    { passive: true }
  );

  // Desktop Prev / Next step buttons scrub along the pinned ScrollTrigger span
  const stepPinnedTrack = (direction) => {
    const st = horizontalScrollTrigger;
    if (!st) return;

    const visibleCount = Array.from(document.querySelectorAll('.project-card')).filter(
      (c) => c.style.display !== 'none'
    ).length;
    const stepRatio = 1 / Math.max(1, visibleCount - 1);
    const targetProgress = Math.min(1, Math.max(0, st.progress + direction * stepRatio));
    const targetScrollY = st.start + (st.end - st.start) * targetProgress;

    if (lenisInstance) {
      lenisInstance.scrollTo(targetScrollY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  prevBtn?.addEventListener('click', () => stepPinnedTrack(-1));
  nextBtn?.addEventListener('click', () => stepPinnedTrack(1));
}

/* --------------------------------------------------------------------------
   10. Project Filter Tabs with Glider + Skeleton Shimmer Hydration
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBar = document.getElementById('project-filter-bar');
  const glider = document.getElementById('filter-glider');
  const buttons = document.querySelectorAll('.glass-tab-btn');
  const cards = document.querySelectorAll('.project-card');
  const viewport = document.getElementById('horizontal-viewport');
  const track = document.getElementById('horizontal-track');

  if (!buttons.length) return;

  const moveGlider = (activeBtn) => {
    if (!glider || !filterBar || !activeBtn) return;
    glider.style.width = `${activeBtn.offsetWidth}px`;
    glider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    glider.style.transition = 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), width 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
  };

  const initialActive = filterBar?.querySelector('.glass-tab-btn.is-active');
  if (initialActive) {
    requestAnimationFrame(() => moveGlider(initialActive));
  }
  window.addEventListener('resize', () => {
    const current = filterBar?.querySelector('.glass-tab-btn.is-active');
    if (current) moveGlider(current);
  });

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      moveGlider(btn);

      const filter = btn.dataset.filter || 'all';

      cards.forEach((card) => {
        const category = card.dataset.category || '';
        const matches = filter === 'all' || category.includes(filter);
        if (matches) {
          card.style.display = 'flex';
          card.classList.add('is-hydrating');
          setTimeout(() => {
            card.classList.remove('is-hydrating');
          }, 210);
        } else {
          card.classList.remove('is-hydrating');
          card.style.display = 'none';
        }
      });

      if (viewport) viewport.scrollLeft = 0;
      if (track && typeof window.gsap !== 'undefined') {
        window.gsap.set(track, { x: 0 });
      }
      updateHorizontalProgress(0);

      if (typeof window.ScrollTrigger !== 'undefined') {
        requestAnimationFrame(() => window.ScrollTrigger.refresh());
      }
    });
  });
}

/* --------------------------------------------------------------------------
   11. Stats Counter Animation
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const counters = document.querySelectorAll('.stat-number');
  const statsSection = document.getElementById('stats-section');
  if (!counters.length || !statsSection) return;

  let animated = false;
  const runCounter = () => {
    if (animated) return;
    animated = true;

    counters.forEach((counter) => {
      const target = Number(counter.getAttribute('data-target')) || 0;
      const startTime = performance.now();
      const duration = target > 100 ? 850 : 600;

      const tick = (now) => {
        const elapsed = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        counter.textContent = Math.round(eased * target);
        if (elapsed < 1) {
          requestAnimationFrame(tick);
        } else {
          counter.textContent = target;
        }
      };
      requestAnimationFrame(tick);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        runCounter();
        observer.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   12. Live PORPROVSU Preview Skeleton Shimmer Hydration
   -------------------------------------------------------------------------- */
function initLivePreviewShimmer() {
  const section = document.getElementById('live-showcase');
  const skeleton = document.getElementById('live-preview-skeleton');
  const content = document.getElementById('live-preview-content');
  const refreshBtn = document.getElementById('refresh-live-preview-btn');
  if (!section || !skeleton || !content) return;

  let hydratingTimer = null;
  const triggerShimmerHydration = (duration = 480) => {
    if (hydratingTimer) clearTimeout(hydratingTimer);
    skeleton.classList.remove('hidden');
    content.classList.add('hidden');

    hydratingTimer = setTimeout(() => {
      skeleton.classList.add('hidden');
      content.classList.remove('hidden');
    }, duration);
  };

  let playedOnEnter = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!playedOnEnter && entries.some((entry) => entry.isIntersecting)) {
        playedOnEnter = true;
        triggerShimmerHydration(420);
        observer.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  observer.observe(section);

  refreshBtn?.addEventListener('click', () => {
    triggerShimmerHydration(650);
    showToast('Skeleton Shimmer', 'Memuat ulang preview status PORPROVSU.', 'info');
  });
}

/* --------------------------------------------------------------------------
   13. Interactive Project Dossier Modal (with Skeleton Shimmer)
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const skeletonEl = document.getElementById('modal-skeleton');
  const bodyEl = document.getElementById('modal-body');
  const categoryEl = document.getElementById('modal-category');
  const titleEl = document.getElementById('modal-title');
  const summaryEl = document.getElementById('modal-summary');
  const highlightsEl = document.getElementById('modal-highlights');
  const tagsEl = document.getElementById('modal-tags');

  if (!modal) return;

  let modalTimer = null;

  const openModal = (projectId) => {
    const data = PROJECT_DOSSIERS[projectId];
    if (!data) return;

    if (modalTimer) clearTimeout(modalTimer);
    categoryEl.textContent = data.category;
    skeletonEl?.classList.remove('hidden');
    bodyEl?.classList.add('hidden');

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();

    modalTimer = setTimeout(() => {
      titleEl.textContent = data.title;
      summaryEl.textContent = data.summary;

      highlightsEl.innerHTML = data.highlights
        .map(
          (item) => `
          <div class="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <div class="text-[10px] font-mono text-[var(--ink-muted)] uppercase">${item.label}</div>
            <div class="text-xs sm:text-sm font-bold text-[var(--ink-primary)] mt-0.5">${item.value}</div>
          </div>
        `
        )
        .join('');

      tagsEl.innerHTML = data.tags
        .map((tag) => `<span class="atelier-tag">${tag}</span>`)
        .join('');

      skeletonEl?.classList.add('hidden');
      bodyEl?.classList.remove('hidden');
    }, 220);
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  };

  document.querySelectorAll('[data-project-id]').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.projectId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.projectId);
      }
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   14. Cursor Spotlight Card Hover & 3D Portrait Tilt
   -------------------------------------------------------------------------- */
function initCardSpotlight() {
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!hasFinePointer) return;

  document.querySelectorAll('[data-spotlight-card]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

function init3DPortraitTilt() {
  const card = document.getElementById('hero-portrait-card');
  if (!card) return;

  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!hasFinePointer) return;

  let rafId = null;
  card.addEventListener('mousemove', (e) => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      const bounds = card.getBoundingClientRect();
      const xPct = (e.clientX - bounds.left) / bounds.width - 0.5;
      const yPct = (e.clientY - bounds.top) / bounds.height - 0.5;
      const rotateX = (-yPct * 10).toFixed(2);
      const rotateY = (xPct * 10).toFixed(2);

      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });
  });

  card.addEventListener('mouseleave', () => {
    if (rafId) cancelAnimationFrame(rafId);
    card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
}
