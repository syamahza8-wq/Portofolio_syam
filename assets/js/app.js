/**
 * Application Interactivity & 3D UI Engine
 * Muhammad Syam Ahza Tarigan Portfolio
 * Ultra-Clean Frosted Glass & Responsive 3D Micro-Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initProjectFilters();
  initStatsCounter();
  init3DPortraitTilt();
});

// 1. Toast Notification Utility (Frosted Glass)
function showToast(title, message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  let iconSvg = '';
  let iconBg = 'bg-blue-50 text-blue-600 border border-blue-200';

  if (type === 'success') {
    iconBg = 'bg-emerald-50 text-emerald-700 border border-emerald-200';
    iconSvg = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>`;
  } else if (type === 'fire') {
    iconBg = 'bg-red-50 text-red-700 border border-red-200';
    iconSvg = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>`;
  } else {
    iconSvg = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
  }

  toast.innerHTML = `
    <div class="w-7 h-7 rounded-lg ${iconBg} flex items-center justify-center shrink-0">
      ${iconSvg}
    </div>
    <div class="flex-1 text-sm">
      <div class="font-bold text-slate-900">${title}</div>
      <div class="text-xs text-slate-600 mt-0.5">${message}</div>
    </div>
    <button class="text-slate-400 hover:text-slate-700 p-1" onclick="this.parentElement.remove()" aria-label="Tutup">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </button>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 20);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// 2. Mobile Drawer Sidebar System (Smooth Slide-In & Backdrop)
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
  };

  const closeDrawer = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openDrawer();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeDrawer();
    });
  }

  backdrop.addEventListener('click', closeDrawer);

  const links = sidebar.querySelectorAll('a, .mobile-nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Touch Swipe gestures (Swipe right from left edge to open, swipe left to close)
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 60) {
      if (diffX > 0 && touchStartX < 40 && !sidebar.classList.contains('open')) {
        openDrawer();
      } else if (diffX < 0 && sidebar.classList.contains('open')) {
        closeDrawer();
      }
    }
  }, { passive: true });
}

// 3. Project Filter Tabs (Glassy Pill Switcher)
function initProjectFilters() {
  const buttons = document.querySelectorAll('.glass-tab-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button style
      buttons.forEach(b => {
        b.classList.remove('bg-white', 'text-slate-900', 'shadow-sm', 'border', 'border-slate-200/60');
        b.classList.add('text-slate-600', 'hover:text-slate-900', 'hover:bg-white/50');
      });
      btn.classList.add('bg-white', 'text-slate-900', 'shadow-sm', 'border', 'border-slate-200/60');
      btn.classList.remove('text-slate-600', 'hover:text-slate-900', 'hover:bg-white/50');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const category = card.dataset.category || '';
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.97)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 180);
        }
      });
    });
  });
}

// 4. Stats Counter Animation
function initStatsCounter() {
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  const runCounter = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const speed = target > 50 ? 25 : 80;
      const step = Math.ceil(target / 30) || 1;

      const updateCount = () => {
        count += step;
        if (count >= target) {
          counter.innerText = target;
        } else {
          counter.innerText = count;
        }
        if (count < target) {
          setTimeout(updateCount, speed);
        }
      };
      updateCount();
    });
  };

  window.addEventListener('scroll', () => {
    if (animated) return;
    const statsSection = document.getElementById('stats-section');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.9) {
      animated = true;
      runCounter();
    }
  });
}

// 5. Bug-Free, High-Performance 3D Glass Bubble Tilt Engine
function init3DPortraitTilt() {
  const card = document.getElementById('hero-portrait-card');
  if (!card) return;

  // Don't apply mouse tilt on pure touch devices to guarantee 100% smooth touch scrolling
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) return;

  let bounds = card.getBoundingClientRect();
  let rafId = null;

  const onMouseMove = (e) => {
    if (rafId) cancelAnimationFrame(rafId);

    rafId = requestAnimationFrame(() => {
      bounds = card.getBoundingClientRect();
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;

      const xPct = (mouseX / bounds.width) - 0.5; // -0.5 to 0.5
      const yPct = (mouseY / bounds.height) - 0.5; // -0.5 to 0.5

      // Subtle, luxurious 3D rotation (max 7 degrees)
      const rotateX = -yPct * 12;
      const rotateY = xPct * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;

      // Dynamic lighting sheen reflection
      const sheen = card.querySelector('.glass-portrait-sheen');
      if (sheen) {
        const angle = Math.atan2(yPct, xPct) * (180 / Math.PI) + 180;
        sheen.style.background = `linear-gradient(${angle.toFixed(0)}deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.06) 50%, transparent 100%)`;
      }
    });
  };

  const onMouseEnter = () => {
    bounds = card.getBoundingClientRect();
    card.style.transition = 'transform 0.15s ease-out, box-shadow 0.25s ease';
  };

  const onMouseLeave = () => {
    if (rafId) cancelAnimationFrame(rafId);
    card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    
    const sheen = card.querySelector('.glass-portrait-sheen');
    if (sheen) {
      sheen.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 45%, transparent 100%)';
    }
  };

  card.addEventListener('mouseenter', onMouseEnter);
  card.addEventListener('mousemove', onMouseMove);
  card.addEventListener('mouseleave', onMouseLeave);
}
